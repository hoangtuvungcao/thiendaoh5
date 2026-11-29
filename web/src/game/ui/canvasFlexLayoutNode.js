// Thiên Kiếp Lục — src/game/ui/canvasFlexLayoutNode.js
import { r as e } from "../core/rolldownRuntime.js";
import { V as t, at as n } from "../core/client.js";
import { _ as r, v as i } from "../network/track.js";
import { n as a, o } from "../data/artIndex.js";
import { v as s } from "../core/i18nTranslator.js";
import { _ as c, c as l, d as u, n as d, t as f } from "../core/responsiveUiScaler.js";
import { l as p, u as m } from "../engine/tex.js";
import { u as h } from "../core/assets.js";
import { t as g } from "../engine/phaser.js";
import { n as _, r as v } from "./font.js";
import { flushDeferredPaint } from "./deferredPaintQueue.js";
import { touchRoleFont } from "./touchUiMetrics.js";
var y = e(g(), 1), b = { navy950: `#0f1626`, navy900: `#1d2a48`, navy800: `#2c4474`, navy700: `#3a5c9a`, navy600: `#4b74bd`, navy500: `#5d86cf`, navy300: `#93b4e9`, navy200: `#b6d0f6`, ink900: `#1f2a44`, ink800: `#2f3b59`, ink700: `#3f4d6e`, ink600: `#4a5876`, ink500: `#55627f`, ink400: `#6c7894`, sky50: `#fbfcff`, sky100: `#f4f7fd`, sky200: `#e4ebf7`, sky300: `#d4def0`, sky400: `#b5c3df`, sky500: `#9aaccf`, sky600: `#6f88b8`, blue500: `#2f6fd6`, gold100: `#fff6d8`, gold200: `#ffe39a`, gold300: `#f9c95f`, gold400: `#f2b134`, gold500: `#e09a18`, gold600: `#c48512`, gold700: `#a8700a`, gold800: `#8a5a00`, jade300: `#7ee3ad`, jade400: `#4ccb8a`, jade500: `#2fa866`, jade600: `#268b55`, rose200: `#ffd0d0`, rose500: `#e04040`, rose600: `#d63a3a`, rose700: `#9a2424`, purple600: `#9a3a86`, up: `#1f9a52`, navy400: `#6f98dc`, sky150: `#eef2fa`, sky700: `#5a74a6`, gold900: `#3a2400`, jade100: `#e6fff2`, jade200: `#b4f5d2`, jade700: `#1d6e44`, jade900: `#0d2a1a`, rose100: `#fff1f1`, pink500: `#e86d9b`, pink600: `#d4568a`, success: `#1f8a5a`, warn: `#a86a00`, danger: `#c8352a`, shade: `rgb(20 30 60`, powerRim: `#ffd36b`, powerInk: `#6b2a06`, powerLabel: `#ffe27a`, powerLabelInk: `#8a2b05`, tvSys: `#2b3a8f`, tvSysCore: `#eef2ff` }, x = (e4) => `rgba(20, 30, 60, ${e4})`, ee = `rgba(44,68,116,0.8)`, S = { title: b.ink900, body: b.ink700, sub: b.ink500, off: T(b.ink400, 36, b.ink500), up: b.jade700, down: T(b.danger, 94, b.ink900), warn: T(b.warn, 69, b.rose700), value: b.gold800, link: T(b.blue500, 78, b.navy800) }, te = (e4, t2, n2 = true) => e4 >= t2 ? S.up : n2 ? S.down : S.title, ne = (e4, t2, n2 = false) => t2 === e4 ? S.title : t2 > e4 === n2 ? S.down : S.up, C = { sm: 4, md: 6, lg: 9, xl: 12, x2: 16, pill: 999 }, w = { wide: { micro: 10.5, microSm: 10, xs: 11.5, sm: 13, md: 13, lg: 15, xl: 17, x2: 20, x3: 26 }, tablet: { micro: 9.5, microSm: 9, xs: 10.5, sm: 12, md: 12, lg: 14, xl: 16, x2: 18, x3: 24 }, narrow: { micro: 9.5, microSm: 9, xs: 9.5, sm: 10.5, md: 10.5, lg: 11.5, xl: 13, x2: 15.5, x3: 20.5 } }, re = [[12.5, `xs`], [19, `md`], [23, `lg`], [29, `xl`], [40, `x2`]], ie = (e4, t2 = false) => re.find(([n2]) => e4 < (t2 ? n2 / 1.25 : n2))?.[1] ?? `x3`, ae = `"M PLUS Rounded 1c", system-ui, sans-serif`, oe = { hp: [`#ffaaaa`, b.rose500, b.rose700], mp: [`#b0d4ff`, `#3a7be0`, `#23509e`], tv: [`#fff4a8`, `#f0c030`, `#b8880a`], cast: [`#d2e8ff`, `#5fa8f0`, `#3a7be0`], ma: [`#ffd27a`, `#e0602a`, `#8e1f22`], boss: [`#ff9a8a`, b.rose600, `#8a1c14`] }, se = (e4, t2) => {
  let n2 = parseInt(e4.slice(1, 7), 16);
  return `rgba(${n2 >> 16 & 255}, ${n2 >> 8 & 255}, ${n2 & 255}, ${t2})`;
};
function T(e4, t2, n2) {
  let r2 = parseInt(e4.slice(1, 7), 16), i2 = parseInt(n2.slice(1, 7), 16), a2 = t2 / 100, o2 = (e5) => Math.round((r2 >> e5 & 255) * a2 + (i2 >> e5 & 255) * (1 - a2));
  return `#${(o2(16) << 16 | o2(8) << 8 | o2(0)).toString(16).padStart(6, `0`)}`;
}
var ce = (e4) => e4 && e4.startsWith(`#`) ? T(e4, 55, b.ink900) : b.ink900;
function le(e4, t2) {
  let n2 = (e5) => {
    let t3 = parseInt(e5.slice(1, 7), 16), n3 = (e6) => {
      let n4 = (t3 >> e6 & 255) / 255;
      return n4 <= 0.03928 ? n4 / 12.92 : ((n4 + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * n3(16) + 0.7152 * n3(8) + 0.0722 * n3(0);
  }, [r2, i2] = [n2(e4), n2(t2)].sort((e5, t3) => t3 - e5);
  return (r2 + 0.05) / (i2 + 0.05);
}
function ue(e4, t2, n2, r2 = `#ffffff`, i2 = 4.5) {
  for (let a2 = t2; a2 > 0; a2 -= 2) {
    let t3 = T(e4, a2, n2);
    if (le(t3, r2) >= i2) return t3;
  }
  return n2;
}
var de = /* @__PURE__ */ new Map(), E;
function D(e4, t2, n2, r2, i2, a2) {
  a2 = Math.max(0, Math.min(a2, r2 / 2, i2 / 2));
  let o2 = E === `top` ? 0 : a2, s2 = E === `bottom` ? 0 : a2;
  e4.beginPath(), e4.moveTo(t2 + o2, n2), e4.arcTo(t2 + r2, n2, t2 + r2, n2 + i2, o2), e4.arcTo(t2 + r2, n2 + i2, t2, n2 + i2, s2), e4.arcTo(t2, n2 + i2, t2, n2, s2), e4.arcTo(t2, n2, t2 + r2, n2, o2), e4.closePath();
}
function O(e4, t2, n2, r2, i2, a2, o2) {
  if (typeof a2 == `string`) {
    e4.fillStyle = a2;
    return;
  }
  let s2 = o2 ? e4.createLinearGradient(t2, 0, t2 + r2, 0) : e4.createLinearGradient(0, n2, 0, n2 + i2);
  for (let [e5, t3] of a2) s2.addColorStop(e5, t3);
  e4.fillStyle = s2;
}
function fe(e4, t2, n2, r2) {
  let i2 = `ui:${t2}${n2.wide ? `:wide${n2.wide}` : ``}${n2.feather ? `:soft${n2.feather}` : ``}@${r2.toFixed(3)}`, a2 = de.get(i2);
  if (a2 && e4.textures.exists(i2)) return a2;
  let o2 = Math.ceil(Math.max(0, ...(n2.drop ?? []).map(([e5, t3]) => Math.abs(e5) + t3)) * r2) + 1, s2 = n2.h ? Math.round(n2.h * r2) : n2.tall ? Math.round(n2.tall * r2) : Math.ceil(Math.min(n2.r === C.pill ? 24 : n2.r, 40) * r2 * 2 + 8);
  E = n2.flat;
  let c2 = Math.min(n2.r * r2, s2 / 2), l2 = Math.max(Math.ceil(c2 * 2 + 8), Math.round((n2.wide ?? 0) * r2)), u2 = l2 + o2 * 2, d2 = s2 + o2 * 2;
  m(e4, i2, u2, d2, (e5) => {
    for (let [t4, i4, a4] of n2.drop ?? []) e5.save(), e5.shadowColor = a4, e5.shadowBlur = i4 * r2, e5.shadowOffsetY = t4 * r2, e5.shadowOffsetX = 0, e5.fillStyle = `#000`, D(e5, o2, o2, l2, s2, c2), e5.fill(), e5.restore();
    n2.drop?.length && (e5.save(), e5.globalCompositeOperation = `destination-out`, D(e5, o2, o2, l2, s2, c2), e5.fill(), e5.restore());
    let t3 = o2, i3 = o2, a3 = l2, f3 = s2, p3 = c2;
    if (n2.border) {
      let [o3, s3] = n2.border;
      e5.fillStyle = s3, D(e5, t3, i3, a3, f3, p3), e5.fill();
      let c3 = o3 * r2;
      t3 += c3, i3 += c3, a3 -= 2 * c3, f3 -= 2 * c3, p3 = Math.max(0, p3 - c3);
    }
    for (let [o3, s3] of n2.inset ?? []) {
      e5.fillStyle = s3, D(e5, t3, i3, a3, f3, p3), e5.fill();
      let n3 = o3 * r2;
      t3 += n3, i3 += n3, a3 -= 2 * n3, f3 -= 2 * n3, p3 = Math.max(0, p3 - n3);
    }
    if (!n2.fill && !n2.radial && (n2.border || n2.inset) && (e5.save(), e5.globalCompositeOperation = `destination-out`, D(e5, t3, i3, a3, f3, p3), e5.fill(), e5.restore()), n2.fill || n2.radial) {
      if (e5.save(), e5.globalCompositeOperation = `destination-out`, D(e5, t3, i3, a3, f3, p3), e5.fill(), e5.restore(), n2.radial) {
        let { cx: r3, cy: o3, stops: s3 } = n2.radial, c3 = t3 + a3 * r3, l3 = i3 + f3 * o3, u3 = e5.createRadialGradient(c3, l3, 0, c3, l3, Math.max(a3, f3) / 2);
        for (let [e6, t4] of s3) u3.addColorStop(e6, t4);
        e5.fillStyle = u3;
      } else O(e5, t3, i3, a3, f3, n2.fill, !!n2.wide);
      D(e5, t3, i3, a3, f3, p3), e5.fill();
    }
    if (n2.lip && n2.lipCurve && n2.fill) {
      let [o3, s3] = n2.lip, c3 = f3 - o3 * r2;
      e5.save(), D(e5, t3, i3, a3, f3, p3), e5.clip(), O(e5, t3, i3 + c3, a3, o3 * r2, s3, false), e5.fillRect(t3, i3, a3, f3), e5.restore(), O(e5, t3, i3, a3, c3, n2.fill, !!n2.wide), D(e5, t3, i3, a3, c3, Math.min(p3, c3 / 2)), e5.fill();
    } else if (n2.lip) {
      let [o3, s3] = n2.lip;
      e5.save(), D(e5, t3, i3, a3, f3, p3), e5.clip(), O(e5, t3, i3 + f3 - o3 * r2, a3, o3 * r2, s3, false), e5.fillRect(t3, i3 + f3 - o3 * r2, a3, o3 * r2), e5.restore();
    }
    if (n2.shade) {
      let [r3, o3] = n2.shade, s3 = f3 * r3;
      e5.save(), D(e5, t3, i3, a3, f3, p3), e5.clip();
      let c3 = e5.createLinearGradient(0, i3 + f3 - s3, 0, i3 + f3);
      c3.addColorStop(0, `rgba(0,0,0,0)`), c3.addColorStop(1, o3), e5.fillStyle = c3, e5.fillRect(t3, i3 + f3 - s3, a3, s3), e5.restore();
    }
    if (n2.dash) {
      let [t4, i4, a4, u3] = n2.dash, d3 = t4 * r2;
      e5.save(), e5.strokeStyle = i4, e5.lineWidth = d3, e5.setLineDash([a4 * r2, u3 * r2]), D(e5, o2 + d3 / 2, o2 + d3 / 2, l2 - d3, s2 - d3, Math.max(0, c2 - d3 / 2)), e5.stroke(), e5.restore();
    }
    if (n2.gloss) {
      let [r3, o3, s3] = n2.gloss, c3 = f3 * r3;
      e5.save(), D(e5, t3, i3, a3, f3, p3), e5.clip();
      let l3 = e5.createLinearGradient(0, i3, 0, i3 + c3);
      l3.addColorStop(0, o3), l3.addColorStop(1, s3), e5.fillStyle = l3, e5.fillRect(t3, i3, a3, c3), e5.restore();
    }
    if (n2.rim) {
      let [o3, s3] = n2.rim, c3 = o3 * r2;
      e5.save(), D(e5, t3, i3, a3, f3, p3), e5.clip();
      let l3 = e5.createLinearGradient(0, i3, 0, i3 + f3 / 2);
      l3.addColorStop(0, s3), l3.addColorStop(1, `rgba(255,255,255,0)`), e5.strokeStyle = l3, e5.lineWidth = c3, D(e5, t3 + c3 / 2, i3 + c3 / 2, a3 - c3, f3 - c3, Math.max(0, p3 - c3 / 2)), e5.stroke(), e5.restore();
    }
    if (n2.feather) {
      let o3 = n2.feather * r2, s3 = (n3) => {
        let r3 = Math.min(0.49, o3 / (n3 ? f3 : a3)), s4 = n3 ? e5.createLinearGradient(0, i3, 0, i3 + f3) : e5.createLinearGradient(t3, 0, t3 + a3, 0);
        for (let e6 = 0; e6 <= 4; e6++) {
          let t4 = e6 / 4, n4 = t4 * t4 * (3 - 2 * t4);
          s4.addColorStop(r3 * t4, `rgba(0,0,0,${n4})`), s4.addColorStop(1 - r3 * t4, `rgba(0,0,0,${n4})`);
        }
        e5.fillStyle = s4, e5.fillRect(0, 0, u2, d2);
      };
      e5.save(), e5.globalCompositeOperation = `destination-in`, s3(true), s3(false), e5.restore();
    }
  });
  let f2 = Math.ceil(c2) + o2 + 1, p2 = { key: i2, pad: o2, l: f2, r: f2, t: n2.h ? 0 : f2, b: n2.h ? 0 : f2, w: u2, h: d2 };
  return de.set(i2, p2), p2;
}
var pe = { face: [`#ffffff`, b.sky100], lip: b.sky300 }, me = { face: [b.gold100, b.gold200], lip: b.gold300 }, he = { gold: { r: 8, border: [1.25, `#b8863a`], rim: [1.5, `rgba(255,253,228,0.95)`], lipCurve: true, lip: [2.5, [[0, `#eca325`], [1, `#d8830e`]]], fill: [[0, `#fff2c4`], [0.12, `#feeaa8`], [0.28, `#fde38e`], [0.42, `#fdda72`], [0.52, `#fdcf58`], [0.65, `#fdc84a`], [0.8, `#fdc33f`], [1, `#fdbb33`]], drop: [[1.5, 3, `rgba(110,70,20,0.24)`]] }, goldSoft: { r: 8, border: [1.25, `#e2bd78`], rim: [1, `rgba(255,252,232,0.95)`], lipCurve: true, lip: [2, [[0, `#efc46c`], [1, `#dcaa55`]]], fill: [[0, `#fdf6c6`], [0.2, `#ffeca6`], [0.5, `#fee38e`], [0.8, `#fedd81`], [1, `#ffd877`]], drop: [[1.5, 3, `rgba(120,85,30,0.18)`]] }, white: { r: 8, border: [1.25, `#c9cfda`], rim: [1, `#ffffff`], lipCurve: true, lip: [2, [[0, `#d3dae8`], [1, `#bcc2d2`]]], fill: [[0, `#ffffff`], [0.2, `#fcfcfe`], [0.45, `#f4f6f9`], [0.7, `#edf0f6`], [1, `#e4e9f3`]], drop: [[1.5, 3, `rgba(60,75,110,0.18)`]] }, grey: { r: 8, border: [1.25, `#a9adb5`], rim: [1, `rgba(255,255,255,0.7)`], lipCurve: true, lip: [2, [[0, `#b1b7be`], [1, `#a3a9b1`]]], fill: [[0, `#d6d8df`], [0.1, `#cfd1d9`], [0.4, `#c7cad4`], [0.7, `#c1c6ce`], [1, `#babfc9`]], drop: [[1.5, 3, `rgba(60,65,80,0.16)`]] }, red: { r: 8, border: [1.25, `#b23a2e`], rim: [1.5, `rgba(255,214,204,0.9)`], lipCurve: true, lip: [2.5, [[0, `#c4402f`], [1, `#a93226`]]], fill: [[0, `#ff9f8c`], [0.4, `#f87462`], [1, `#e44b3c`]], drop: [[1.5, 3, `rgba(120,30,20,0.22)`]] }, green: { r: 8, border: [1.25, `#6aa651`], rim: [1.5, `rgba(236,255,214,0.95)`], lipCurve: true, lip: [2.5, [[0, `#6ec445`], [1, `#5aa83c`]]], fill: [[0, `#c8fa96`], [0.08, `#b2ee76`], [0.3, `#a4e96c`], [0.5, `#97e262`], [0.75, `#87d852`], [1, `#7cd14b`]], drop: [[1.5, 3, `rgba(40,100,30,0.2)`]] } }, ge = (e4, t2, n2, r2) => ({ ...e4, r: n2 ? C.pill : Math.round(t2 * 0.3), ...e4.lip && { lip: [Math.max(2, t2 * (r2 ? 0.075 : 0.055)), e4.lip[1]] }, ...!n2 && { tall: Math.round(t2) } }), k = (e4, t2 = pe) => ({ r: e4, fill: [[0, t2.face[0]], [1, t2.face[1]]], lip: [2.5, t2.lip], drop: [[2, 0, x(0.16)], [2, 3, x(0.14)]] }), _e = { card: { r: C.md, fill: `#ffffff`, drop: [[1, 0, x(0.1)], [2, 8, x(0.08)]] }, hud: { r: C.lg, fill: [[0, `#fbfdfe`], [1, `#f5f9fe`]], drop: [[2, 0, x(0.22)], [4, 10, x(0.16)]] }, paperGold: (e4) => ({ r: e4, fill: `#ffffff`, drop: [[2, 0, x(0.22)], [4, 10, x(0.16)]] }), track: (e4) => ({ r: C.pill, h: e4, border: [2, b.navy900], fill: [[0, b.navy900], [1, `#2f3d62`]], drop: [[2, 0, x(0.25)]] }), trackLight: (e4) => ({ r: C.pill, h: e4, fill: [[0, `#e0dee4`], [1, `#f2f0f2`]], inset: [[1, `rgba(60,40,70,0.18)`]] }), fill: (e4, t2) => ({ r: C.pill, h: t2, fill: oe[e4].map((e5, t3) => [t3 === 0 ? 0 : t3 === 1 ? 0.55 : 1, e5]), gloss: [0.45, `rgba(255,255,255,0.45)`, `rgba(255,255,255,0.12)`] }), tabOn: { r: C.md, fill: [[0, b.gold100], [1, b.gold200]], inset: [[1, ee]], drop: [[2, 0, x(0.2)]] }, tabOff: { r: C.md, fill: [[0, `#ffffff`], [1, b.sky200]], inset: [[2, b.sky400]], drop: [[2, 0, x(0.2)]] }, gem: k(C.pill, pe), gemOn: k(C.pill, me), actTile: { r: C.md, fill: [[0, `#ffffff`], [1, b.sky200]], drop: [[3, 0, `rgba(111,136,184,0.5)`]] }, badge: { r: C.pill, border: [2, `#ffffff`], fill: b.rose500 }, shade: { r: C.md, fill: `rgba(16,24,48,0.62)` } }, ve = n(l), ye = n(() => l(1)), be = n(c), xe = () => t(ve), A = () => t(ye), Se = () => t(be), Ce = (e4 = false) => h * xe() * (e4 && s.narrow ? f : 1), we = (e4) => (s.narrow ? w.narrow : s.dev === `tablet` ? w.tablet : w.wide)[e4] * Se() * h, Te = { micro: 9.5, microSm: 9.5, xs: 10.5, sm: 11.5, md: 12, lg: 13, xl: 14.5, x2: 16.5, x3: 20.5 }, Ee = { micro: 11, microSm: 11, xs: 12.5, sm: 14, md: 14.5, lg: 16, xl: 18, x2: 20, x3: 24 }, De = { micro: 10.5, microSm: 10.5, xs: 12, sm: 13, md: 13.5, lg: 15, xl: 17, x2: 19, x3: 23 }, Oe = { micro: 9, microSm: 9, xs: 10, sm: 11, md: 11.5, lg: 12.5, xl: 14, x2: 16, x3: 19 }, ke = (e4) => (s.short ? Oe : s.narrow ? Te : s.dev === `tablet` ? De : Ee)[e4] * h, Ae = (e4, t2 = 1) => Math.max(we(e4) * t2, ke(e4), s.touch && s.narrow ? touchRoleFont(e4, h) : 0), je = (e4, t2) => Ae(ie(e4, s.narrow && !s.short), t2 ? t2.tz : 1), Me = (e4, t2) => {
  let n2 = t2 * j() / e4.k * Fe();
  return M() ? n2 : s.narrow ? n2 * (s.short ? 0.75 : d) / u() : null;
}, Ne = (e4) => s.dev === `tablet` ? e4 / A() : e4, j = () => Se() * h, M = () => !s.narrow && !s.short, Pe = 0.85, Fe = () => M() ? A() : 1, Ie = 13, Le = (e4) => Math.max(Pe, Math.min(1, Ie / e4)), Re = (e4 = 1 / 0) => M() ? Le(e4) * A() : 1, ze = (e4 = 1 / 0) => M() ? Le(e4) : 1, Be = () => h, Ve = /* @__PURE__ */ new Map();
function He(e4, t2) {
  t2 ? Ve.set(e4, t2) : Ve.delete(e4);
}
function N(e4, t2) {
  for (let [n2, r2] of Ve) {
    if (!n2.c.active || !n2.c.visible || !n2.c.parentContainer?.visible) continue;
    let i2 = n2.c.getWorldTransformMatrix();
    if (e4 >= i2.tx && t2 >= i2.ty && e4 <= i2.tx + n2.w * n2.k && t2 <= i2.ty + n2.h * n2.k) return [n2, r2];
  }
  return null;
}
function Ue(e4) {
  let t2 = e4.k, n2 = e4.w * t2, r2 = e4.h * t2, i2 = Math.min(8 * t2, r2 / 2), a2 = e4.scene.add.graphics();
  a2.fillStyle(16771496, 0.45).fillRoundedRect(0, 0, n2, r2, i2), a2.lineStyle(2 * t2, 14722337, 1);
  let o2 = 5 * t2, s2 = 4 * t2, c2 = (e5, t3, n3, r3) => {
    let i3 = Math.hypot(n3 - e5, r3 - t3), c3 = (n3 - e5) / i3, l2 = (r3 - t3) / i3;
    for (let n4 = 0; n4 < i3; n4 += o2 + s2) a2.lineBetween(e5 + c3 * n4, t3 + l2 * n4, e5 + c3 * Math.min(i3, n4 + o2), t3 + l2 * Math.min(i3, n4 + o2));
  };
  return c2(i2, 0, n2 - i2, 0), c2(n2, i2, n2, r2 - i2), c2(n2 - i2, r2, i2, r2), c2(0, r2 - i2, 0, i2), e4.c.add(a2), a2;
}
var P = null;
function We(e4, t2, n2, r2, i2) {
  if (!n2 || r2.wasTouch) return;
  P = { src: t2, data: n2, ghost: null, x0: r2.x, y0: r2.y, on: false };
  let a2 = (n3) => {
    if (!P || !P.on && Math.hypot(n3.x - P.x0, n3.y - P.y0) < 8) return;
    if (!P.on && (P.on = true, i2 && e4.textures.exists(i2))) {
      let r4 = t2.w * t2.k * 1.1, a4 = t2.h * t2.k * 1.1;
      P.shadow = e4.add.image(n3.x, n3.y, i2).setDepth(9499).setTint(1318460).setTintMode(y.TintModes.FILL).setAlpha(0.22).setDisplaySize(r4, a4), P.ghost = e4.add.image(n3.x, n3.y, i2).setDepth(9500).setAlpha(0.8).setDisplaySize(r4, a4);
    }
    P.ghost?.setPosition(n3.x, n3.y), P.shadow?.setPosition(n3.x + 2 * t2.k, n3.y + 5 * t2.k);
    let r3 = N(n3.x, n3.y), a3 = r3 && r3[0] !== P.src ? r3[0] : null;
    a3 !== (P.over?.[0] ?? null) && (P.over?.[1].destroy(), P.over = a3 ? [a3, Ue(a3)] : null);
  }, o2 = (t3) => {
    e4.input.off(`pointermove`, a2), e4.input.off(`pointerup`, s2), e4.input.off(y.Input.Events.POINTER_UP_OUTSIDE, c2);
    let n3 = P;
    if (P = null, n3?.ghost?.destroy(), n3?.shadow?.destroy(), n3?.over?.[1].destroy(), !n3?.on || !t3) return;
    let r3 = N(t3.x, t3.y);
    r3 && r3[0] !== n3.src && r3[1](n3.data);
  }, s2 = (e5) => o2(e5), c2 = () => o2(null);
  e4.input.on(`pointermove`, a2), e4.input.on(`pointerup`, s2), e4.input.on(y.Input.Events.POINTER_UP_OUTSIDE, c2);
}
var F = () => !!P?.on;
function Ge(e4) {
  let t2 = e4.canvas, n2 = (e5) => {
    let n3 = t2.getBoundingClientRect();
    return [(e5.clientX - n3.left) * t2.width / n3.width, (e5.clientY - n3.top) * t2.height / n3.height];
  }, r2 = (e5) => {
    N(...n2(e5)) && e5.preventDefault();
  }, i2 = (e5) => {
    let t3 = N(...n2(e5));
    t3 && (e5.preventDefault(), t3[1](e5.dataTransfer?.getData(`text/plain`) ?? ``));
  };
  return t2.addEventListener(`dragover`, r2), t2.addEventListener(`drop`, i2), () => {
    t2.removeEventListener(`dragover`, r2), t2.removeEventListener(`drop`, i2);
  };
}
function Ke(e4, t2, n2, r2) {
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
      n3.renderWebGLStep(e4, n3, u2, s2, void 0, a2, t3);
      continue;
    }
    let r3 = n3.alphaTopLeft, o3 = r3 !== void 0, g2 = o3 ? r3 : n3.alpha, _2 = o3 ? n3.alphaTopRight : g2, v2 = o3 ? n3.alphaBottomLeft : g2, y2 = o3 ? n3.alphaBottomRight : g2, b2 = n3.scrollFactorX, x2 = n3.scrollFactorY;
    h2 && n3.setScrollFactor && n3.setScrollFactor(b2 * f2, x2 * p2), m2 && n3.setAlpha && n3.setAlpha(g2 * d2, _2 * d2, v2 * d2, y2 * d2), n3.renderWebGLStep(e4, n3, u2, s2, void 0, a2, t3), m2 && n3.setAlpha && n3.setAlpha(g2, _2, v2, y2), h2 && n3.setScrollFactor && n3.setScrollFactor(b2, x2);
  }
  u2 !== n2 && u2.release();
}
y.GameObjects.Container.prototype.renderWebGL = Ke;
var I = /* @__PURE__ */ new Set();
function L(e4) {
  let t2 = e4 instanceof Error ? `${e4.message}|${e4.stack?.split(`
`)[1] ?? ``}` : String(e4);
  I.has(t2) || I.size > 50 || (I.add(t2), typeof reportError == `function` ? reportError(e4) : setTimeout(() => {
    throw e4;
  }));
}
var qe = class extends Error {
  name = `FrameStuck`;
}, Je = 120, Ye = (e4) => (...t2) => {
  try {
    e4(...t2);
  } catch (e5) {
    L(e5);
  }
};
function Xe(e4, t2, n2 = () => {
}) {
  let nextAt = NaN, lastAt = NaN, target = NaN, i2 = 0, a2 = 0;
  return (o2, s2) => {
    i2 += s2;
    let requested = Number(t2()), c2 = Number.isFinite(requested) && requested > 0 ? requested : 0;
    // Keep the deadline's remainder across RAFs: resetting it to the last RAF
    // makes a 60 FPS target run at 45/72/90 FPS on other refresh rates.
    if (c2 !== target || !Number.isFinite(nextAt) || o2 < lastAt) nextAt = o2, target = c2;
    lastAt = o2;
    if (c2 > 0) {
      if (o2 + 0.001 < nextAt) return;
      let period = 1e3 / c2;
      nextAt += period;
      // A late/background frame drops missed deadlines; it must not trigger a
      // run of catch-up renders. The simulation still receives all saved delta.
      if (nextAt <= o2) nextAt = o2 + period;
    }
    try {
      e4(o2, i2), a2 = 0;
    } catch (e5) {
      L(e5), ++a2 === Je && L(new qe(e5 instanceof Error ? e5.message : String(e5), { cause: e5 }));
    }
    i2 = 0, n2();
  };
}
var Ze = (e4) => e4 < 250 ? 60 : 30;
function Qe(e4) {
  if (e4.hot) return 30;
  if (e4.moving || e4.combat || Ze(e4.uiPressAge) === 60 || e4.viewing && e4.idle <= 2e4) return 60;
  // A phone's viewport is not evidence of slow hardware. Keep active play at
  // 60 FPS and leave time after a gesture before entering the idle power limit.
  return e4.narrow ? e4.idle < 5e3 ? 60 : 30 : (e4.auto ? e4.idle > 2e4 : e4.idle > 12e4) ? 30 : 60;
}
function $e(e4, t2, n2, r2) {
  let i2 = [...e4], a2 = i2.map((e5, t3) => t3).filter((e5) => t2[e5] > 0);
  for (let e5 = r2; e5 > 0.01 && a2.length; ) {
    let r3 = a2.reduce((e6, n3) => e6 + t2[n3], 0), o2 = (e6) => i2[e6] - Math.min(n2[e6], i2[e6]), s2 = a2.filter((n3) => e5 * t2[n3] / r3 >= o2(n3));
    if (!s2.length) {
      for (let n3 of a2) i2[n3] = i2[n3] - e5 * t2[n3] / r3;
      break;
    }
    for (let t3 of s2) e5 -= o2(t3), i2[t3] = i2[t3] - o2(t3), a2.splice(a2.indexOf(t3), 1);
  }
  return i2;
}
var R = /* @__PURE__ */ new WeakMap();
function et(e4, t2) {
  let n2 = R.get(e4);
  n2 || R.set(e4, n2 = /* @__PURE__ */ new Map()), n2.set(t2, (n2.get(t2) ?? 0) + 1);
}
function tt(e4, t2) {
  let n2 = R.get(e4), r2 = n2?.get(t2);
  r2 !== void 0 && (r2 > 1 ? n2.set(t2, r2 - 1) : (n2.delete(t2), e4.exists(t2) && (() => {
    let canvas = e4.get(t2).source[0]?.image;
    canvas instanceof HTMLCanvasElement && (canvas.width = canvas.height = 0);
    e4.remove(t2);
  })()));
}
function nt(e4) {
  e4?.game?.renderer?.drawingContextPool?.clear();
}
var rt = y.Textures.TextureManager.prototype.createCanvas;
y.Textures.TextureManager.prototype.createCanvas = function(e4, t2 = 256, n2 = 256) {
  return rt.call(this, e4, Math.max(1, Math.ceil(t2) || 1), Math.max(1, Math.ceil(n2) || 1));
};
var it = y.Renderer.WebGL.DrawingContextPool.prototype.add;
y.Renderer.WebGL.DrawingContextPool.prototype.add = function(e4) {
  if (it.call(this, e4), this.agePool.length >= this.maxPoolSize) {
    let e5 = this.maxPoolSize;
    this.maxPoolSize = e5 - 1, this.prune(), this.maxPoolSize = e5;
  }
};
var z = 0, at = () => {
  z++;
}, ot = null, st = (e4) => {
  ot = e4;
}, B = null, ct = () => B, lt = /* @__PURE__ */ new WeakMap(), ut = (e4) => lt.get(e4) ?? -1 / 0, V = (e4) => {
  lt.set(e4, performance.now());
}, dt = new y.GameObjects.Components.TransformMatrix(), ft = new y.GameObjects.Components.TransformMatrix(), pt = (e4) => e4 === void 0 ? [0, 0, 0, 0] : typeof e4 == `number` ? [e4, e4, e4, e4] : e4.length === 2 ? [e4[0], e4[1], e4[0], e4[1]] : e4, H = class {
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
  constructor(e4, t2 = {}) {
    this.root = e4, this.lay = t2, this.c = e4.scene.add.container(0, 0);
  }
  get scene() {
    return this.root.scene;
  }
  get k() {
    return this.root.k;
  }
  add(e4) {
    return e4.parent = this, this.kids.push(e4), this.c.add(e4.c), this.root.dirty(), e4;
  }
  remove(e4) {
    let t2 = this.kids.indexOf(e4);
    t2 < 0 || (this.kids.splice(t2, 1), e4.parent = null, e4.destroy(), this.root.dirty());
  }
  detach(e4) {
    let t2 = this.kids.indexOf(e4);
    return t2 < 0 ? e4 : (this.kids.splice(t2, 1), this.c.remove(e4.c, false), e4.parent = null, this.root.dirty(), e4);
  }
  clear() {
    this.kids.length && Ot(this);
    for (let e4 of [...this.kids]) this.remove(e4);
  }
  get shown() {
    return this.shownV;
  }
  set shown(e4) {
    e4 !== this.shownV && (this.shownV = e4, this.culled = false, this.c.setVisible(e4), this.root.dirty());
  }
  intrinsic() {
    let e4 = this.kids.filter((e5) => e5.shownV && !e5.lay.abs);
    for (let e5 of this.kids) e5.shownV && e5.measure();
    let [t2, n2, r2, i2] = pt(this.lay.pad), a2 = this.lay.gap ?? 0, o2 = this.lay.dir === `row`, s2 = 0, c2 = 0;
    return e4.forEach((e5, t3) => {
      s2 += (o2 ? e5.mw : e5.mh) + (t3 ? a2 : 0), c2 = Math.max(c2, o2 ? e5.mh : e5.mw);
    }), o2 ? [s2 + i2 + n2, c2 + t2 + r2] : [c2 + i2 + n2, s2 + t2 + r2];
  }
  measure() {
    let [e4, t2] = this.intrinsic(), n2 = this.lay.w ?? e4, r2 = this.lay.h ?? t2;
    this.lay.minW !== void 0 && (n2 = Math.max(n2, this.lay.minW)), this.lay.maxW !== void 0 && (n2 = Math.min(n2, this.lay.maxW)), this.lay.minH !== void 0 && (r2 = Math.max(r2, this.lay.minH)), this.mw = n2, this.mh = r2;
  }
  arrange(e4, t2, n2, r2) {
    this.x = e4, this.y = t2, this.w = n2, this.h = r2;
    let i2 = this.k;
    if (this.c.x = Math.round((e4 + (this.lay.dx ?? 0)) * i2), this.placeY(t2 + (this.lay.dy ?? 0)), !this.kids.length) {
      this.paint();
      return;
    }
    let [a2, o2, s2, c2] = pt(this.lay.pad), l2 = this.lay.gap ?? 0, u2 = this.lay.dir === `row`, d2 = this.kids.filter((e5) => e5.shownV && !e5.lay.abs), f2 = n2 - c2 - o2, p2 = r2 - a2 - s2, m2 = u2 ? f2 : p2, h2 = d2.reduce((e5, t3) => e5 + (t3.lay.grow ?? 0), 0), g2 = d2.map((e5) => {
      let t3 = u2 ? e5.mw : e5.mh;
      return u2 && e5.lay.maxWPct ? Math.min(t3, e5.lay.maxWPct * f2) : t3;
    });
    if (h2 > 0 && d2.some((e5) => e5.lay.basis0)) {
      let e5 = d2.map((e6, t4) => e6.lay.basis0 ? 0 : g2[t4]), t3 = m2 - e5.reduce((e6, t4) => e6 + t4, 0) - l2 * Math.max(0, d2.length - 1);
      d2.every((e6, n3) => !e6.lay.basis0 || t3 * (e6.lay.grow ?? 0) / h2 >= g2[n3]) && (g2 = e5);
    }
    let _2 = m2 - g2.reduce((e5, t3, n3) => e5 + t3 + (n3 ? l2 : 0), 0);
    _2 < 0 && (g2 = $e(g2, d2.map((e5) => (e5.lay.shrink ?? +(e5 instanceof Ht || e5.lay.grow !== void 0)) * (u2 ? e5.mw : e5.mh)), d2.map((e5) => u2 ? e5.lay.minW ?? 0 : e5.lay.minH ?? 0), -_2));
    let v2 = u2 ? c2 : a2, y2 = l2, b2 = this.lay.justify ?? `start`;
    h2 === 0 && _2 > 0 && (b2 === `center` ? v2 += _2 / 2 : b2 === `end` ? v2 += _2 : b2 === `between` && d2.length > 1 && (y2 = l2 + _2 / (d2.length - 1))), d2.forEach((e5, t3) => {
      let n3 = g2[t3];
      h2 > 0 && _2 > 0 && (n3 += _2 * ((e5.lay.grow ?? 0) / h2));
      let r3 = u2 ? p2 : f2, i3 = this.lay.align ?? `start`, o3 = u2 ? e5.mh : e5.mw, s3 = 0;
      i3 === `stretch` ? o3 = r3 : i3 === `center` ? s3 = (r3 - o3) / 2 : i3 === `end` && (s3 = r3 - o3), u2 ? e5.arrange(v2, a2 + s3, n3, o3) : e5.arrange(c2 + s3, v2, o3, n3), v2 += n3 + y2;
    });
    for (let e5 of this.kids) {
      if (!e5.shownV || !e5.lay.abs) continue;
      let t3 = e5.lay.abs, i3 = t3.x === void 0 ? t3.r === void 0 ? 0 : n2 - t3.r - e5.mw : t3.x, a3 = t3.y === void 0 ? t3.b === void 0 ? 0 : r2 - t3.b - e5.mh : t3.y;
      e5.arrange(i3, a3, e5.mw, e5.mh);
    }
    this.paint();
  }
  paint() {
    this.syncHit();
  }
  placeY(e4) {
    this.restY = e4, this.c.y = Math.round((e4 + (this.pressAt ? 2 : 0)) * this.k), this.syncHit();
  }
  onTap(e4, t2) {
    if (this.tapFn = e4, this.holdFn = t2 ?? null, !this.c.scene) return this;
    if (!this.c.input) {
      this.c.setInteractive(new y.Geom.Rectangle(0, 0, 1, 1), (e6, t4, n3) => this.tapRound ? ((t4 - e6.centerX) / (e6.width / 2)) ** 2 + ((n3 - e6.centerY) / (e6.height / 2)) ** 2 <= 1 : y.Geom.Rectangle.Contains(e6, t4, n3));
      let e5 = null, t3 = null, n2 = 0, r2 = false, a2 = this.scene.game.events, o2 = y.Core.Events.POST_RENDER, s2 = () => {
        this.pressAt = 0, this.placeY(this.restY);
      }, c2 = () => {
        r2 = true, t3 === null && s2();
      }, l2 = () => {
        e5?.destroy(), e5 = null;
      };
      this.c.on(`pointerover`, (t4) => {
        this.holdFn && !t4.wasTouch && !this.pressAt && !F() && (l2(), e5 = ot?.(this, this.holdFn) ?? null);
      }), this.c.once(y.GameObjects.Events.DESTROY, () => {
        l2(), a2.off(o2, c2);
      }), this.c.on(`pointerdown`, (e6, i2, s3, u3) => {
        if (this.root.onPointerDown?.(), u3.stopPropagation(), t3 === null) {
          if (l2(), e6.rightButtonDown()) {
            this.rightFn?.();
            return;
          }
          V(this.scene.game), t3 = e6.id, this.dragData && We(this.scene, this, this.dragData(), e6, this.dragGhost()), this.pressAt || (this.restY = this.c.y / this.k), this.pressAt = performance.now(), this.held = false, n2 = z, this.placeY(this.restY), r2 = false, a2.off(o2, c2).once(o2, c2), this.holdTimer?.remove(), this.holdFn && (this.holdTimer = this.scene.time.delayedCall(450, () => {
            n2 === z && (V(this.scene.game), this.held = true, this.holdFn?.());
          }));
        }
      });
      let u2 = (e6, l3) => {
        if (!this.pressAt || e6.id !== t3) return;
        t3 = null, this.holdTimer?.remove(), this.holdTimer = null;
        let u3 = l3 && !e6.wasCanceled && !this.held && !F() && n2 === z;
        (!u3 || r2) && (a2.off(o2, c2), s2()), u3 && (V(this.scene.game), this.sound && i.sfx(`click`), B = { n: this, at: Date.now() }, this.tapFn?.());
      };
      this.c.on(`pointerup`, (e6) => u2(e6, true)), this.c.on(`pointerout`, (e6) => {
        (t3 === null || e6.id === t3) && (l2(), u2(e6, false));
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
  afterPressFrame(e4) {
    if (!this.pressAt) {
      e4();
      return;
    }
    let t2 = this.scene.game.events, n2 = y.Core.Events.POST_RENDER, r2 = () => {
      this.c.off(y.GameObjects.Events.DESTROY, i2), setTimeout(() => {
        this.c.scene?.sys.isActive() && e4();
      }, 0);
    }, i2 = () => t2.off(n2, r2);
    this.c.once(y.GameObjects.Events.DESTROY, i2), t2.once(n2, r2);
  }
  onRight(e4) {
    return this.rightFn = e4, this;
  }
  syncHit() {
    let e4 = this.c.input?.hitArea;
    if (!e4) return;
    let t2 = Math.max(1, this.w * this.k), n2 = Math.max(1, this.h * this.k), r2 = t2, i2 = n2, a2 = Math.max(this.tapMin, this.tapFloor ? s.touch ? Math.max(44, this.tapRound) : 26 : 0) * Be();
    if (a2 > 0) {
      let e5 = this.c.getWorldTransformMatrix(dt, ft);
      r2 = Math.max(t2, a2 / Math.max(0.01, Math.hypot(e5.a, e5.b))), i2 = Math.max(n2, a2 / Math.max(0.01, Math.hypot(e5.c, e5.d)));
    }
    let o2 = this.pressAt ? this.c.y - Math.round(this.restY * this.k) : 0;
    if (!o2) {
      e4.setTo((t2 - r2) / 2, (n2 - i2) / 2, r2, i2);
      return;
    }
    let c2 = this.c.getLocalTransformMatrix(dt), l2 = c2.a * c2.d - c2.b * c2.c, u2 = l2 ? -c2.c * o2 / l2 : 0, d2 = l2 ? c2.a * o2 / l2 : 0;
    e4.setTo((t2 - r2) / 2 - u2, (n2 - i2) / 2 - d2, r2, i2);
  }
  destroy() {
    for (let e4 of this.kids) try {
      e4.destroy();
    } catch (e5) {
      L(e5);
    }
    this.holdTimer?.remove(), this.c.destroy(true);
  }
}, U = /(^|-)(veil|scrim)(-|$)/, mt = (e4) => {
  let t2 = /^#([0-9a-f]{6})$/i.exec(e4);
  return t2 ? [0, 2, 4].map((e5) => parseInt(t2[1].slice(e5, e5 + 2), 16)) : /^rgba?\((\d+),\s*(\d+),\s*(\d+)/i.exec(e4)?.slice(1, 4).map(Number);
}, ht = (e4) => 0.299 * e4[0] + 0.587 * e4[1] + 0.114 * e4[2], gt = (e4) => {
  let t2 = mt(e4);
  return !!t2 && ht(t2) > 170;
}, _t = (e4) => {
  let t2 = mt(e4);
  return !!t2 && ht(t2) < 80 && t2[2] >= t2[0] && !/,\s*0(\.0*)?\s*\)$/.test(e4);
}, W = (e4) => {
  let t2 = e4 ?? 700;
  return t2 >= 800 ? 700 : t2 >= 600 ? 500 : t2;
}, G = (e4) => Math.max(e4, 9 * Be()), vt = (e4) => e4.px >= G(e4.px) ? e4 : { ...e4, px: G(e4.px) }, K = (e4, t2) => {
  let n2 = e4.halo ? Math.max(1, (e4.stroke ?? 3.5) * t2) : 0, r2 = e4.halo ? (e4.shadowY ?? 2) * t2 : 0, i2 = !!e4.halo && gt(e4.color) && _t(e4.halo), a2 = i2 ? Math.max(n2, 3.5 * t2, 0.16 * e4.px) : n2, o2 = i2 ? 0.3 * e4.px : 0, s2 = Math.ceil(o2);
  return { sw: a2, ex: a2 - n2, sy: r2, blur: o2, glow: s2, pad: Math.ceil(n2 / 2 + r2 + t2) + s2 };
};
function q(e4) {
  for (let t2 of e4.kids) {
    if (t2 instanceof Ht) {
      let e5 = t2.textStyle;
      gt(e5.color) && (!e5.halo || (e5.stroke ?? 3.5) < 3) && t2.style({ halo: b.navy900, stroke: 3.5, shadowY: 0 });
    }
    q(t2);
  }
}
var yt = class e2 extends H {
  ns = null;
  sk = null;
  name;
  spec;
  cloud = null;
  cloudW;
  cloudIf = null;
  get veil() {
    return U.test(this.name);
  }
  constructor(e4, t2, n2, r2) {
    super(e4, t2), this.name = n2, this.spec = r2, this.cloudW = r2?.cloud ?? 0;
  }
  cloudInset() {
    let e4 = this.spec?.border?.[0] ?? 0;
    return [4 + e4, (this.cloudW < 130 ? 14 : 4) + e4];
  }
  cloudLeft() {
    return this.w - this.cloudInset()[0] - this.cloudW;
  }
  paintCloud() {
    let e4 = this.cloudW;
    if (!e4 || !o(bt)) return;
    let [t2, n2] = this.cloudInset(), r2 = e4 * 0.62, i2 = this.kids.filter((e5) => e5.shown && !e5.lay.abs).at(-1);
    if (this.w < e4 * 2.2 || this.h < e4 * 1.3 || this.cloudIf && !this.cloudIf() || i2 && this.coversCloud(i2, i2.y, this.h - n2 - r2, this.h - n2)) {
      this.cloud?.c.setVisible(false);
      return;
    }
    this.cloud || (this.cloud = new Ut(this.root, {}).src(`ui:${bt}`, a(bt)), this.c.addAt(this.cloud.c, this.ns ? this.c.getIndex(this.ns) + 1 : 0)), this.cloud.c.setVisible(true), this.cloud.arrange(this.w - t2 - e4, this.h - n2 - r2, e4, r2);
  }
  coversCloud(t2, n2, r2, i2, a2 = 0) {
    return (t2 instanceof e2 ? t2.spec : t2.kids.some((e4) => e4.shown && !!e4.lay.abs && !e4.x && !e4.y && e4.w >= t2.w - 1 && e4.h >= t2.h - 1)) && t2.w >= this.w * 0.8 ? Math.min(i2, n2 + t2.h) - Math.max(r2, n2) >= (i2 - r2) * 0.5 : a2 < 3 && t2.kids.some((e4) => e4.shown && this.coversCloud(e4, n2 + e4.y, r2, i2, a2 + 1));
  }
  destroy() {
    this.cloud?.destroy(), this.cloud = null, super.destroy();
  }
  setSkin(e4, t2) {
    (e4 !== this.name || !this.spec && t2) && (this.name = e4, this.spec = t2, this.paint());
  }
  paint() {
    if (super.paint(), !this.facePending) {
      if (!this.ns && this.spec && this.w > 0 && this.h > 0 && this.root.deferBodyPaint && !U.test(this.name)) {
        for (let e4 = this.c; e4; e4 = e4.parentContainer) if (Y.has(e4)) {
          this.facePending = true, Tt(this);
          return;
        }
      }
      this.paintFace();
    }
  }
  facePending = false;
  flushPend(e4) {
    return !this.c.active || !this.facePending ? true : Z(this.c, e4) ? (this.facePending = false, this.paintFace(), true) : false;
  }
  paintFace() {
    if (U.test(this.name)) {
      q(this), this.ns?.setVisible(false), this.paintCloud();
      return;
    }
    if (this.w <= 0 || this.h <= 0) {
      this.ns?.setVisible(false), this.cloud?.c.setVisible(false);
      return;
    }
    if (!this.spec) {
      this.ns?.setVisible(false), this.paintCloud();
      return;
    }
    let e4 = this.spec.r * 2 >= this.h && !this.spec.h, t2 = e4 ? { ...this.spec, h: this.h } : this.spec, n2 = fe(this.scene, e4 ? `${this.name}@h${this.h.toFixed(2)}` : this.name, t2, this.k), r2 = this.k, i2 = Math.round(this.w * r2) + n2.pad * 2, a2 = Math.round(this.h * r2) + n2.pad * 2, o2 = Math.max(i2, n2.l + n2.r), s2 = Math.max(a2, n2.t + n2.b);
    !this.ns || this.sk?.key !== n2.key ? (this.ns?.destroy(), this.ns = this.scene.add.nineslice(-n2.pad, -n2.pad, n2.key, void 0, o2, s2, n2.l, n2.r, n2.t, n2.b).setOrigin(0, 0), this.c.addAt(this.ns, 0), this.sk = n2) : (this.ns.width !== o2 || this.ns.height !== s2) && this.ns.setSize(o2, s2), this.ns.setScale(i2 / o2, a2 / s2), this.ns.setVisible(i2 > 0 && a2 > 0), this.paintCloud();
  }
}, bt = `ui/paper-cloud`;
{
  let e4 = y.GameObjects.Text.prototype, t2 = e4.updateText;
  e4.updateText = function() {
    t2.call(this);
    let e5 = this.canvas, n2 = e5.height / this.style.resolution;
    return this.height !== n2 && (this.height = n2, this.frame.setSize(e5.width, e5.height), this.frame.source.updateSize(e5.width, e5.height), this.frame.updateUVs(), this.updateDisplayOrigin()), this;
  };
}
var J = /* @__PURE__ */ new WeakMap(), xt = (e4, t2, n2) => Math.floor(Math.max(1, (e4 + t2) * n2)) / n2 - t2;
function St(e4) {
  let t2 = e4.context, n2 = [], r2 = t2, i2 = () => {
    delete r2.strokeText, delete r2.fillText, delete r2.restore;
  };
  i2(), e4.once(y.GameObjects.Events.DESTROY, i2);
  let a2 = t2.strokeText.bind(t2), o2 = t2.fillText.bind(t2), s2 = t2.restore.bind(t2), c2 = (e5) => (r3, i3, a3) => {
    let o3 = t2.shadowBlur > 0 || t2.shadowOffsetX !== 0 || t2.shadowOffsetY !== 0;
    n2.push({ stroke: e5, s: r3, x: i3, y: a3, sh: o3 ? [t2.shadowColor, t2.shadowBlur, t2.shadowOffsetX, t2.shadowOffsetY] : null });
  };
  t2.strokeText = c2(true), t2.fillText = c2(false), t2.restore = () => {
    if (n2.length) {
      for (let e5 of n2) e5.sh && ([t2.shadowColor, t2.shadowBlur, t2.shadowOffsetX, t2.shadowOffsetY] = e5.sh, (e5.stroke ? a2 : o2)(e5.s, e5.x, e5.y));
      t2.shadowColor = `transparent`, t2.shadowBlur = t2.shadowOffsetX = t2.shadowOffsetY = 0;
      for (let e5 of n2) e5.stroke && a2(e5.s, e5.x, e5.y);
      for (let e5 of n2) e5.stroke || o2(e5.s, e5.x, e5.y);
      n2.length = 0;
    }
    s2();
  };
}
var Ct = /* @__PURE__ */ new WeakMap(), wt = /* @__PURE__ */ new WeakMap();
function Tt(e4) {
  let t2 = e4.scene;
  kt(t2);
  let n2 = wt.get(t2);
  n2 || wt.set(t2, n2 = /* @__PURE__ */ new Set()), n2.add(e4);
}
var Et = /* @__PURE__ */ new WeakMap(), Y = /* @__PURE__ */ new WeakMap();
function Dt(e4, t2) {
  for (let n2 = e4.c; n2; n2 = n2.parentContainer ?? Y.get(n2)) if (t2.has(n2)) return true;
  return false;
}
function Ot(e4) {
  kt(e4.scene);
  let t2 = Et.get(e4.scene);
  t2 || Et.set(e4.scene, t2 = /* @__PURE__ */ new Set()), t2.add(e4.c);
}
function kt(e4) {
  let t2 = Ct.get(e4);
  if (t2) return t2;
  let n2 = /* @__PURE__ */ new Set();
  return Ct.set(e4, t2 = n2), e4.events.on(y.Scenes.Events.PRE_RENDER, () => {
    let t3 = Et.get(e4), r2 = wt.get(e4);
    if (!n2.size && !r2?.size) {
      t3?.clear();
      return;
    }
    flushDeferredPaint({ pending: n2, faces: r2, changedRoots: t3, contains: Dt });
  }), t2;
}
function X(e4) {
  kt(e4.scene).add(e4);
}
function Z(e4, t2) {
  if (!e4) return true;
  let n2 = t2.get(e4);
  return n2 === void 0 && t2.set(e4, n2 = e4.visible && Z(e4.parentContainer ?? Y.get(e4) ?? null, t2)), n2;
}
var jt = new Intl.Segmenter(void 0, { granularity: `word` }), Mt = new Intl.Segmenter(void 0, { granularity: `grapheme` }), Nt = /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Mark}ー]+$/u, Pt = (e4) => /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Thai}]/u.test(e4), Ft = `​`;
function It(e4, t2, n2, r2) {
  let i2 = (e5) => /[-–—]/.test(e5) && r2(`${e5} `) > n2 + 0.5;
  if (!e4.split(/\s+/).some(i2)) return t2.advancedWordWrap(e4, t2.context, n2);
  let a2 = e4.split(/(\s+)/).map((e5) => i2(e5) ? e5.replace(/([-–—])(?=[^\s\-–—])/g, `$1${Ft} `) : e5).join(``);
  return t2.advancedWordWrap(a2, t2.context, n2).replace(RegExp(`([-–—])${Ft} `, `g`), `$1`).replaceAll(Ft, ``);
}
var Lt = /^[,.;:!?)\]}、。，．！？：；）］｝〉》」』】〕〗〙〛…〜～–ー・ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ]+$/u, Rt = /^[([{（［｛〈《「『【〔〖〘〚]+$/u;
function zt(e4, t2, n2) {
  let r2 = e4.length, i2 = e4[r2 - 1], a2 = e4[r2 - 2];
  if (!a2 || [...Mt.segment(i2)].length !== 1) return;
  let o2 = a2.lastIndexOf(` `), s2 = o2 > 0 ? a2.slice(o2 + 1) : ``;
  if (s2 && a2.slice(0, o2).trim() && n2(s2 + i2) <= t2 + 0.5) {
    e4[r2 - 2] = a2.slice(0, o2).trimEnd(), e4[r2 - 1] = s2 + i2;
    return;
  }
  let c2 = [...Mt.segment(a2)].map((e5) => e5.segment), l2 = c2.length - 1;
  for (; l2 > 0 && (Lt.test(c2[l2]) || Rt.test(c2[l2 - 1]) || /^\d/u.test(c2[l2]) && /[〜～~–\d]/u.test(c2[l2 - 1])); ) l2--;
  let u2 = c2.slice(0, l2).join(``).length, d2 = [...jt.segment(a2)].find((e5) => e5.isWordLike && !Nt.test(e5.segment) && e5.index < u2 && u2 < e5.index + e5.segment.length);
  if (d2) for (let e5 = u2; l2 > 0 && e5 > d2.index; ) e5 -= c2[--l2].length;
  let f2 = c2.slice(l2).join(``);
  l2 > 0 && n2(f2 + i2) <= t2 + 0.5 && (e4[r2 - 2] = c2.slice(0, l2).join(``).trimEnd(), e4[r2 - 1] = f2 + i2);
}
function Bt(e4, t2) {
  let n2 = t2.style.wordWrapWidth;
  if (!n2) return e4;
  let r2 = () => t2.advancedWordWrap(e4, t2.context, n2), i2 = (e5) => t2.context.measureText(e5).width + Math.max(0, e5.length - 1) * t2.letterSpacing;
  if (!Pt(e4)) return It(e4, t2, n2, i2);
  let a2 = [];
  for (let t3 of e4.split(/\r\n|\r|\n/)) {
    let e5 = [], o2 = ``;
    for (let n3 of jt.segment(t3)) for (let t4 of Nt.test(n3.segment) ? [...Mt.segment(n3.segment)].map((e6) => e6.segment) : [n3.segment]) {
      if (Rt.test(t4)) {
        o2 += t4;
        continue;
      }
      (Lt.test(t4) || /^\d/u.test(t4) && /\d[〜～~–]$/u.test(e5.at(-1) ?? ``)) && e5.length && !o2 ? e5[e5.length - 1] += t4 : (e5.push(o2 + t4), o2 = ``);
    }
    if (o2 && e5.push(o2), e5.some((e6) => i2(e6.trim()) > n2 + 0.5)) return r2();
    let s2 = ``, c2 = [];
    for (let t4 of e5) {
      let e6 = s2 + t4;
      s2.trim() && i2(e6.trimEnd()) > n2 + 0.5 ? (c2.push(s2.trimEnd()), s2 = t4.trimStart()) : s2 = e6;
    }
    c2.push(s2.trimEnd()), zt(c2, n2, i2), a2.push(...c2);
  }
  return a2.join(`
`);
}
function Vt(e4, t2) {
  let n2 = [], r2 = 0;
  for (let t3 of jt.segment(e4)) {
    let e5 = t3.segment.replace(/\s/gu, ``);
    t3.isWordLike && !Nt.test(e5) && n2.push({ from: r2, to: r2 + e5.length, text: e5 }), r2 += e5.length;
  }
  let i2 = 0;
  for (let e5 of t2.slice(0, -1)) {
    i2 += e5.replace(/\s/gu, ``).length;
    let t3 = n2.find((e6) => e6.from < i2 && i2 < e6.to);
    if (t3) return t3.text;
  }
  return null;
}
var Ht = class e3 extends H {
  full = ``;
  st;
  tt = null;
  stale = false;
  staleStyle = false;
  dropSh = false;
  mLines = [];
  waiting = false;
  constructor(e4, t2, n2, r2 = ``) {
    super(e4, t2), this.st = vt(n2), this.full = r2;
  }
  get t() {
    let e4 = this.tt;
    if (!e4) {
      let e5 = this.css(this.st), t2 = e5.padding, n2 = y.GameObjects.Text.prototype, r2 = n2.updateText, i2 = this.scene.sys.renderer, a2 = i2.createCanvasTexture, o2;
      n2.updateText = function() {
        return this;
      }, a2 && (i2.createCanvasTexture = () => null);
      try {
        o2 = this.tt = this.scene.add.text(0, 0, this.full, { ...e5, padding: void 0 }).setOrigin(0, 0);
      } finally {
        n2.updateText = r2, a2 && (i2.createCanvasTexture = a2);
      }
      return Object.assign(o2.padding, { left: t2.x, right: t2.x, top: t2.y, bottom: t2.y }), St(o2), o2.lineSpacing = this.gap(this.st), o2.letterSpacing = this.lsPx(this.st), this.configureText(o2), o2.updateText(), this.c.add(o2), this.stale = this.staleStyle = false, o2;
    }
    if (this.stale) {
      if (this.stale = false, this.staleStyle) {
        this.staleStyle = false;
        let t2 = this.css(this.st);
        this.dropSh && (this.dropSh = false, t2.shadow ??= { offsetX: 0, offsetY: 0, blur: 0, stroke: false, fill: false }), t2.metrics ? e4.style.setStyle(t2, false) : e4.setStyle(t2);
        let n2 = t2.padding.x;
        (e4.padding.left ?? 0) < n2 && Object.assign(e4.padding, { left: n2, right: n2, top: n2, bottom: n2 }), e4.lineSpacing = this.gap(this.st), e4.letterSpacing = this.lsPx(this.st);
      }
      this.configureText(e4), e4.text === this.full ? e4.updateText() : e4.setText(this.full);
    }
    return e4;
  }
  configureText(e4) {
  }
  css(e4) {
    let t2 = K(e4, j() * this.root.tz), n2 = e4.halo ? { stroke: e4.halo, strokeThickness: t2.sw } : { strokeThickness: 0 }, r2 = e4.halo && /^#[0-9a-f]{6}$/i.test(e4.halo) ? se(e4.halo, 0.6) : e4.halo, i2 = t2.blur ? { shadow: { offsetX: 0, offsetY: t2.sy, color: r2, blur: t2.blur, stroke: true, fill: true } } : t2.sy > 0 ? { shadow: { offsetX: 0, offsetY: t2.sy, color: e4.halo, blur: 0, stroke: true, fill: true } } : {}, a2 = t2.pad, o2 = e4.wrap ? { wordWrap: { width: Math.max(e4.wrap * this.root.k, e4.px * 1.5), useAdvancedWrap: true, callback: Bt } } : { wordWrap: { width: 0, useAdvancedWrap: false, callback: null } }, s2 = `${Math.round(e4.px * 10) / 10}px`, c2 = `${e4.italic ? `italic ` : ``}${W(e4.weight)}`;
    return { fontFamily: ae, fontSize: s2, fontStyle: c2, color: e4.color, align: e4.align ?? `left`, ...n2, ...i2, ...o2, padding: { x: a2, y: a2 }, maxLines: e4.maxLines ?? 0, metrics: v(`${c2} ${s2} ${ae}`) };
  }
  fontSizePx() {
    let e4 = this.st;
    return v(`${e4.italic ? `italic ` : ``}${W(e4.weight)} ${Math.round(e4.px * 10) / 10}px "M PLUS Rounded 1c", system-ui, sans-serif`)?.fontSize ?? this.tt?.style?.metrics?.fontSize;
  }
  get text() {
    return this.full;
  }
  get fontPx() {
    return this.st.px;
  }
  set text(e4) {
    if (e4 !== this.full && (this.full = e4, this.tt && (this.stale = true, this.tt.letterSpacing = this.lsPx(this.st)), this.c.active)) {
      if (this.w > 0 && this.shownV) {
        let e5 = this.mw, t2 = this.mh;
        if (this.measure(), Math.abs(this.mw - e5) < 0.01 && Math.abs(this.mh - t2) < 0.01) {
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
  style(e4) {
    let t2 = vt({ ...this.st, ...e4 });
    if (JSON.stringify(t2) === JSON.stringify(this.st)) return;
    let n2 = (e5) => {
      let t3 = K(e5, 1);
      return t3.sy > 0 || t3.blur > 0;
    };
    this.tt && n2(this.st) && !n2(t2) && (this.dropSh = true), this.st = t2, this.tt && (this.stale = this.staleStyle = true), this.root.dirty();
  }
  setLetterSpacing(e4) {
    return this.style({ ls: e4 / (j() * this.root.tz) }), this;
  }
  lsPx(e4) {
    return _(this.full, e4.ls ?? 0) * j() * this.root.tz;
  }
  gap(e4) {
    let t2 = j() * this.root.tz;
    return (e4.wrap || e4.lineSpacing ? (e4.lineSpacing ?? 0) * t2 : 0) - K(e4, t2).ex;
  }
  get ex() {
    return K(this.st, j() * this.root.tz).ex;
  }
  get boxW() {
    let e4 = j() * this.root.tz, t2 = K(this.st, e4);
    if (!this.tt || this.stale) {
      let n2 = this.k, r2 = this.tt && !this.staleStyle ? this.measure0() : this.measureNatural(e4, n2);
      if (r2) return r2[0] * n2 + 2 * (t2.pad - t2.glow);
    }
    return this.t.width - 2 * t2.glow - t2.ex;
  }
  get padPx() {
    let e4 = this.t.padding;
    return { x: e4.left ?? 0, y: e4.top ?? 0 };
  }
  m0 = null;
  wl = null;
  measureNatural(e4, t2) {
    let n2 = this.m0;
    if (n2 && n2.full === this.full && n2.st === this.st && n2.z === e4 && n2.k === t2) return this.mLines = n2.lines, n2.r;
    let r2 = this.measure0();
    return r2 && (this.m0 = { full: this.full, st: this.st, z: e4, k: t2, r: r2, lines: this.mLines }), r2;
  }
  intrinsic() {
    if (!this.tt || this.stale) {
      let e5 = this.measureNatural(j() * this.root.tz, this.k);
      if (e5) return e5;
    }
    let e4 = this.t;
    if (e4.text !== this.full && e4.setText(this.full), this.st.wrap) {
      let t3 = e4.style, n3 = `${t3._font}|${t3.wordWrapWidth}|${t3.wordWrapUseAdvanced}|${e4.letterSpacing}|${this.full}`;
      this.wl?.key !== n3 && (this.wl = { key: n3, lines: e4.getWrappedText(this.full) }), this.mLines = this.wl.lines;
    } else this.mLines = this.full.split(`
`);
    let t2 = this.padPx, n2 = this.ex;
    return [(e4.width - t2.x * 2 - n2) / this.k, (e4.height - t2.y * 2 - n2) / this.k];
  }
  measure0() {
    if (this.tt && !this.staleStyle) {
      let e4 = this.tt;
      this.configureText(e4), this.mLines = e4.getWrappedText(this.full);
      let t3 = y.GameObjects.GetTextSize(e4, e4.style.metrics, this.mLines), n3 = this.ex, r3 = xt(t3.height, (e4.padding.top ?? 0) + (e4.padding.bottom ?? 0), e4.style.resolution);
      return [(t3.width - n3) / this.k, (r3 - n3) / this.k];
    }
    let t2 = this.css(this.st);
    if (!t2.metrics) return null;
    let n2 = this.scene.game, r2 = J.get(n2);
    r2 || (r2 = new y.GameObjects.Text(this.scene, 0, 0, ``, t2), J.set(n2, r2));
    let i2 = this.lsPx(this.st);
    if (!this.st.wrap && !i2 && !/[\r\n]/.test(this.full) && this.configureText === e3.prototype.configureText) {
      let e4 = r2.context, n3 = t2.strokeThickness ?? 0, i3 = this.ex;
      e4.font = `${t2.fontStyle} ${t2.fontSize} ${t2.fontFamily}`, this.mLines = [this.full];
      let a3 = Math.ceil(n3 + e4.measureText(this.full).width), o3 = xt(t2.metrics.fontSize + n3, 2 * t2.padding.y, r2.style.resolution);
      return [(a3 - i3) / this.k, (o3 - i3) / this.k];
    }
    r2.style.setStyle(t2, false), r2.lineSpacing = this.gap(this.st), r2.letterSpacing = i2, this.configureText(r2), r2.style.syncFont(r2.canvas, r2.context);
    let a2 = (r2.style.wordWrapWidth ? r2.runWordWrap(this.full) : this.full).split(/(?:\r\n|\r|\n)/);
    this.mLines = a2;
    let o2 = y.GameObjects.GetTextSize(r2, r2.style.metrics, a2), s2 = this.ex, c2 = xt(o2.height, 2 * t2.padding.y, r2.style.resolution);
    return [(o2.width - s2) / this.k, (c2 - s2) / this.k];
  }
  fontCtx(style = this.st) {
    let e4 = this.css(style), t2 = e4.metrics ? J.get(this.scene.game) : this.t;
    e4.metrics && (t2 || (t2 = new y.GameObjects.Text(this.scene, 0, 0, ``, e4), J.set(this.scene.game, t2)), t2.style.setStyle(e4, false)), t2 ??= this.t, t2.style.syncFont(t2.canvas, t2.context);
    if (style !== this.st) t2.context.font = `${e4.fontStyle} ${e4.fontSize} ${e4.fontFamily}`;
    return t2.context;
  }
  flushPend(e4) {
    return this.waiting ? this.c.active ? !this.c.visible || !Z(this.c.parentContainer, e4) ? false : (this.waiting = false, this.place(), true) : (this.waiting = false, true) : true;
  }
  paint() {
    super.paint(), this.waiting || (this.waiting = true, X(this));
  }
  place() {
    let e4 = this.t, t2 = this.padPx, n2 = this.ex, r2 = this.w * this.k + t2.x * 2 + n2;
    if (!this.st.wrap && e4.width > r2 + 0.5 && this.full.length > 1) {
      let n3 = e4.context, i3 = e4.style.strokeThickness + t2.x * 2, a3 = e4.letterSpacing;
      e4.style.syncFont(e4.canvas, n3);
      let o2 = (e5) => Math.ceil(n3.measureText(e5).width + (a3 ? a3 * (e5.length - 1) : 0) + i3) <= r2, s2 = 0, c2 = this.full.length;
      for (; s2 < c2; ) {
        let e5 = s2 + c2 + 1 >> 1;
        o2(this.full.slice(0, e5) + `…`) ? s2 = e5 : c2 = e5 - 1;
      }
      e4.setText(this.full.slice(0, s2) + `…`);
    }
    let i2 = this.st.align ?? `left`, a2 = e4.width - t2.x * 2 - n2;
    e4.setX(Math.round((i2 === `center` ? (this.w * this.k - a2) / 2 : i2 === `right` ? this.w * this.k - a2 : 0) - t2.x - n2 / 2)), e4.setY(Math.round((this.h * this.k - (e4.height - t2.y * 2 - n2)) / 2 - t2.y - n2 / 2));
  }
  cut(e4) {
    return Vt(this.full, e4);
  }
}, Q = (e4, t2) => Math.round(e4 - t2 / 2) + t2 / 2, Ut = class extends H {
  img;
  key = ``;
  scaledKey = ``;
  sticker = 0;
  stickerInk = `#ffffff`;
  constructor(e4, t2, n2 = ``) {
    super(e4, t2), this.img = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0.5).setVisible(false), this.c.add(this.img), this.src(n2);
  }
  im = null;
  src(e4, t2) {
    if (e4 === this.key) return this;
    if (this.key = e4, this.im = null, !e4) return this.img.setVisible(false), this.useScaled(``), this;
    if (this.img.setVisible(false), this.scene.textures.exists(e4)) return this.paint(), this;
    if (!t2) return this;
    let n2 = r(t2);
    return n2 ? (this.im = n2, this.paint(), this) : (p(t2).then((t3) => {
      t3 && this.key === e4 && this.img.active && (this.im = t3, this.paint());
    }), this);
  }
  intrinsic() {
    return [this.lay.w ?? 0, this.lay.h ?? 0];
  }
  paint() {
    super.paint(), this.paintImage();
  }
  flushPend(e4) {
    return !this.c.active || !this.key ? true : Z(this.c, e4) ? this.paintImage(true) : false;
  }
  paintImage(e4 = false) {
    if (!this.key) return true;
    let t2 = this.scene.textures, n2 = t2.exists(this.key), r2 = this.im;
    if (!n2 && (!r2 || this.w <= 0 || this.h <= 0)) return true;
    let i2 = this.k, a2 = n2 ? t2.getFrame(this.key) : null, o2 = a2?.realWidth || (r2?.naturalWidth ?? r2?.width) || 1, s2 = a2?.realHeight || (r2?.naturalHeight ?? r2?.height) || 1, c2 = Math.min(this.w * i2 / o2, this.h * i2 / s2);
    if (this.sticker > 0 && this.w > 0 && this.h > 0) {
      let n3 = Math.max(1, Math.ceil(o2 * c2)), l3 = Math.max(1, Math.ceil(s2 * c2)), u3 = this.sticker * i2, d3 = `${this.key}#${n3}x${l3}~st${u3.toFixed(1)}${this.stickerInk}`;
      if (!t2.exists(d3)) {
        if (!e4) {
          X(this);
          return true;
        }
        a2 ? qt(this.scene, d3, a2.source.image, a2.cutX, a2.cutY, a2.cutWidth, a2.cutHeight, n3, l3, u3, this.stickerInk) : qt(this.scene, d3, r2, 0, 0, o2, s2, n3, l3, u3, this.stickerInk);
        if (!t2.exists(d3)) return false;
      }
      this.img.setTexture(d3), this.useScaled(d3), this.img.setScale(1).setPosition(Q(this.w * i2 / 2, this.img.frame.realWidth), Q(this.h * i2 / 2, this.img.frame.realHeight)).setVisible(true);
      return true;
    }
    let l2 = c2 < 0.5 && this.w > 0 && this.h > 0, u2 = o2 * c2, d2 = s2 * c2;
    if (!e4 && (l2 ? !t2.exists(Gt(this.key, u2, d2)) : !n2)) {
      X(this);
      return true;
    }
    if (!n2 && !l2 && !t2.addImage(this.key, r2)) return false;
    let f2 = l2 ? n2 ? Wt(this.scene, this.key, u2, d2) : Kt(this.scene, this.key, r2, 0, 0, o2, s2, u2, d2) : this.key;
    if (l2 && !t2.exists(f2)) return false;
    this.img.setTexture(f2), this.useScaled(l2 ? f2 : ``);
    let p2 = this.img.frame;
    l2 ? this.img.setScale(1).setPosition(Q(this.w * i2 / 2, p2.realWidth), Q(this.h * i2 / 2, p2.realHeight)).setVisible(true) : this.img.setScale(o2 * c2 / (p2.realWidth || 1), s2 * c2 / (p2.realHeight || 1)).setPosition(this.w * i2 / 2, this.h * i2 / 2).setVisible(true);
    return true;
  }
  useScaled(e4) {
    if (e4 === this.scaledKey) return;
    let t2 = this.scaledKey;
    this.scaledKey = e4, e4 && et(this.scene.textures, e4), t2 && tt(this.scene.textures, t2);
  }
  destroy() {
    super.destroy(), this.useScaled(``);
  }
};
function Wt(e4, t2, n2, r2) {
  let i2 = e4.textures.getFrame(t2);
  return Kt(e4, t2, i2.source.image, i2.cutX, i2.cutY, i2.cutWidth, i2.cutHeight, n2, r2);
}
var Gt = (e4, t2, n2) => `${e4}#${Math.max(1, Math.ceil(t2))}x${Math.max(1, Math.ceil(n2))}`;
function Kt(e4, t2, n2, r2, i2, a2, o2, s2, c2) {
  const width = Math.max(1, Math.ceil(s2)), height = Math.max(1, Math.ceil(c2)), key = Gt(t2, width, height);
  if (e4.textures.exists(key)) return key;
  const [image, x2, y2, w2, h2] = $(n2, r2, i2, a2, o2, width, height);
  try {
    m(e4, key, width, height, (context) => {
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.drawImage(image, x2, y2, w2, h2, 0, 0, width, height);
    });
    return key;
  } finally {
    if (image !== n2) image.width = image.height = 0;
  }
}
function $(source, x2, y2, width, height, targetWidth, targetHeight) {
  let current = source;
  try {
    while (width > targetWidth * 2 && height > targetHeight * 2) {
      const w2 = Math.ceil(width / 2), h2 = Math.ceil(height / 2), canvas = document.createElement("canvas");
      canvas.width = w2;
      canvas.height = h2;
      const context = canvas.getContext("2d");
      if (!context) {
        canvas.width = canvas.height = 0;
        break;
      }
      try {
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = "high";
        context.drawImage(current, x2, y2, width, height, 0, 0, w2, h2);
      } catch (error) {
        canvas.width = canvas.height = 0;
        throw error;
      }
      if (current !== source) current.width = current.height = 0;
      current = canvas;
      x2 = y2 = 0;
      width = w2;
      height = h2;
    }
    return [current, x2, y2, width, height];
  } catch (error) {
    if (current !== source) current.width = current.height = 0;
    throw error;
  }
}
function qt(e4, t2, n2, r2, i2, a2, o2, s2, c2, l2, u2) {
  const pad = Math.ceil(l2 * 3), make = (w2, h2) => {
    const canvas = document.createElement("canvas");
    canvas.width = w2;
    canvas.height = h2;
    return canvas;
  }, face = make(s2, c2), mask = make(s2, c2), outline = make(s2 + 2 * pad, c2 + 2 * pad);
  let scaled;
  try {
    const h2 = face.getContext("2d"), g2 = mask.getContext("2d"), v2 = outline.getContext("2d");
    if (!h2 || !g2 || !v2) return;
    const [image, x2, y2, w2, hh] = $(n2, r2, i2, a2, o2, s2, c2);
    scaled = image !== n2 ? image : null;
    h2.imageSmoothingEnabled = true;
    h2.imageSmoothingQuality = "high";
    h2.drawImage(image, x2, y2, w2, hh, 0, 0, s2, c2);
    g2.drawImage(face, 0, 0);
    g2.globalCompositeOperation = "source-in";
    g2.fillStyle = u2;
    g2.fillRect(0, 0, s2, c2);
    for (let k2 = 0; k2 < 16; k2++) {
      const angle = k2 / 16 * Math.PI * 2;
      v2.drawImage(mask, pad + Math.cos(angle) * l2, pad + Math.sin(angle) * l2);
    }
    m(e4, t2, s2 + 2 * pad, c2 + 2 * pad, (context) => {
      context.shadowColor = "rgba(20,32,64,0.45)";
      context.shadowBlur = l2 * 1.6;
      context.shadowOffsetY = l2 * 0.6;
      context.drawImage(outline, 0, 0);
      context.shadowColor = "transparent";
      context.drawImage(face, pad, pad);
    });
  } finally {
    for (const canvas of [face, mask, outline, scaled]) if (canvas) canvas.width = canvas.height = 0;
  }
}
export { ae as $, He as A, Ae as B, Qe as C, Ze as D, Ye as E, ze as F, _e as G, we as H, ke as I, ge as J, pe as K, Me as L, Ce as M, Fe as N, Ge as O, Re as P, b as Q, je as R, et as S, L as T, j as U, Ne as V, he as W, k as X, fe as Y, oe as Z, Z as _, Ut as a, ne as at, nt as b, G as c, T as ct, K as d, x as dt, w as et, ct as f, ce as ft, st as g, X as h, yt as i, le as it, Pe as j, F as k, q as l, ue as lt, Ot as m, Ht as n, ee as nt, ut as o, te as ot, V as p, me as q, H as r, C as rt, W as s, ie as st, Y as t, S as tt, $ as u, se as ut, at as v, Xe as w, tt as x, Pt as y, Be as z };
