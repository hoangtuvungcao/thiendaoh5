// Thiên Kiếp Lục — src/game/ui/window.js
import { soulWindow } from "../plugins/soulPkWindow.js";
import { sepayWindow } from "../plugins/sepayWindow.js";
import { adminWindow as localAdminWindow } from "../plugins/gameAdminLatest.js";
const __vite__mapDeps = () => [];
import { r as e } from "../core/rolldownRuntime.js";
import { U as t } from "../core/client.js";
import { wt as n } from "../data/nguyenThan.js";
import { El as r, Qs as i, Zl as a, _f as o, ao as s, dg as c, hf as l, lg as u, tf as d, wc as f } from "../data/maps.js";
import { Lc as p } from "../data/tinhVuc.js";
import { _ as m, v as h } from "../network/track.js";
import { c as g, i as _, l as v, n as y, o as b } from "../data/artIndex.js";
import { f as x, p as S } from "../core/settings.js";
import { t as C } from "../core/preloadHelper.v3.js";
import { S as w, _ as T, d as E, s as ee, v as D } from "../core/i18nTranslator.js";
import { r as O, t as k } from "../core/gameSessionStore.js";
import { t as A } from "../core/phaserSceneBridge.js";
import { _ as j, c as te, d as ne, n as re, v as ie } from "../core/responsiveUiScaler.js";
import { h as ae, l as oe, n as se, t as ce } from "../engine/tex.js";
import { t as le } from "../core/art.v2.js";
import { d as ue, f as de, i as fe, n as pe } from "../core/windowManagerStore.js";
import { t as me } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { $n as he, ar as ge, ir as _e, qo as ve } from "../network/net.js";
import { n as ye, t as be } from "../engine/motion.js";
import { l as xe } from "./copy.js";
import { D as Se, G as Ce, R as we, S as Te, b as Ee, c as De, f as Oe, i as ke, n as Ae, s as M, tt as je } from "../core/assets.js";
import { t as Me } from "../engine/phaser.js";
import { n as Ne, r as Pe, t as Fe } from "../engine/headAxis.js";
import { $ as Ie, B as Le, K as Re, L as ze, M as Be, N as Ve, Q as N, S as He, U as Ue, V as We, W as Ge, X as Ke, _ as qe, a as Je, ct as Ye, dt as P, h as Xe, i as F, m as Ze, n as I, ot as Qe, r as L, rt as R, st as $e, tt as z, ut as et, x as tt, z as nt } from "./canvasFlexLayoutNode.js";
import { r as B } from "./parts.js";
import { o as rt } from "../engine/canvasFilter.js";
import { D as it, F as at, I as V, N as ot, P as st, _ as ct, l as lt, t as ut, v as dt } from "./layout.js";
import { C as ft, E as pt, F as mt, I as ht, M as H, N as gt, O as _t, P as vt, S as U, _ as yt, b as bt, c as xt, f as St, k as Ct, m as wt, o as Tt, s as Et } from "./pop.js";
import { a as W, c as Dt, d as Ot, l as kt, n as At, o as jt, r as Mt } from "./scroll.js";
import { t as Nt } from "./portrait.js";
import { D as Pt, E as Ft, M as It, O as Lt, S as Rt, T as zt, b as Bt, c as Vt, d as Ht, f as Ut, j as Wt, l as Gt, n as Kt, o as qt, p as Jt, s as Yt, t as G, v as Xt, y as Zt } from "./canvasButtonsAndInputs.js";
import { Dt as Qt, M as $t, X as en, Y as tn, Z as nn, gi as rn, hi as an, i as on, kt as sn, li as cn, pt as ln, q as un, ri as dn, t as fn, ui as pn, yi as mn } from "../data/itemsAndEquipmentCatalog.js";
import { r as hn } from "../core/art.js";
import { b as gn } from "./itemAndSkillTooltipBuilder.js";
import { touchUnits } from "./touchUiMetrics.js";
import { a as _n, n as vn, o as yn, r as bn, t as K } from "../data/money.js";
import { a as xn, s as Sn } from "../data/reward.js";
var q = e(Me(), 1);
function Cn(e2) {
  let t2 = [], n2 = (e3) => {
    for (let r2 of e3 instanceof Mt ? [...e3.kids, e3.content] : e3.kids) r2.shown && r2.c.visible && (r2.tappable && t2.push(r2), n2(r2));
  };
  return n2(e2), t2;
}
function wn(e2, t2, n2) {
  if (!e2.length) return null;
  let r2 = t2 === null ? -1 : e2.indexOf(t2);
  return r2 < 0 ? e2[n2 > 0 ? 0 : e2.length - 1] : e2[(r2 + n2 + e2.length) % e2.length];
}
var J = null, Tn = null, En = false, Dn = () => {
  En = true;
}, On = () => {
  Tn?.destroy(), Tn = null, J = null;
}, kn = (e2) => !!e2 && !!e2.c.scene && e2.shown && e2.c.visible;
function An(e2) {
  Tn?.destroy();
  let t2 = e2.k, n2 = e2.w * t2, r2 = e2.h * t2, i2 = e2.tapRound ? Math.min(n2, r2) / 2 : Math.min(8 * t2, r2 / 2), a2 = 2 * t2;
  Tn = e2.scene.add.graphics();
  for (let [e3, o2] of [[11, 0.12], [8, 0.2], [5, 0.32]]) Tn.lineStyle(e3 * t2, 16761405, o2).strokeRoundedRect(-a2, -a2, n2 + 2 * a2, r2 + 2 * a2, i2 + a2);
  Tn.lineStyle(2.5 * t2, 16777215, 1).strokeRoundedRect(-a2, -a2, n2 + 2 * a2, r2 + 2 * a2, i2 + a2), e2.c.add(Tn);
}
function jn(e2) {
  let t2 = () => wt()?.top ?? (En ? e2() : null), n2 = (e3) => {
    if (e3.ctrlKey || e3.metaKey || e3.altKey || e3.isComposing) return;
    let n3 = document.activeElement;
    if (n3 instanceof HTMLInputElement || n3 instanceof HTMLTextAreaElement || n3 instanceof HTMLSelectElement) return;
    let r3 = t2();
    if (!r3) {
      J && On();
      return;
    }
    if (e3.key === `Tab`) {
      let t3 = Cn(r3), n4 = wn(t3, kn(J) && t3.includes(J) ? J : null, e3.shiftKey ? -1 : 1);
      if (e3.preventDefault(), e3.stopPropagation(), !n4) return On();
      J = n4, An(n4), Dt(n4);
    } else if ((e3.key === `Enter` || e3.key === ` `) && J) {
      if (!kn(J) || !Cn(r3).includes(J)) return On();
      e3.preventDefault(), e3.stopPropagation();
      let t3 = J;
      t3.sound && h.sfx(`click`), t3.tapNow(), kn(t3) || On();
    }
  }, r2 = () => {
    En = false, J && On();
  };
  return addEventListener(`keydown`, n2, { capture: true }), addEventListener(`pointerdown`, r2, { capture: true }), () => {
    removeEventListener(`keydown`, n2, { capture: true }), removeEventListener(`pointerdown`, r2, { capture: true }), On();
  };
}
var Mn = {}, Nn = {}, Pn = (e2, t2) => e2 === `npc` ? Nn[t2 ?? ``] : Mn[e2], Fn = (e2) => `ui/window-${e2 === `topup` ? `treasure` : e2}`, In = (e2, t2) => e2 && !t2 ? e2 === `notice` ? 84 : 48 : 38, Ln = { notice: { src: `studio/docs/art/design/shell-hd/notice.webp`, roof: { x: 488, y: 192, w: 2376, h: 194 }, capL: 740, P: 88, capR: 2518, plaque: { x: 1276, y: 208, w: 808, h: 144 }, body: { x: 556, y: 368, w: 2238, h: 1330 }, slice: { l: 90, r: 92, t: 44, b: 74 }, deco: { rect: { x: 630, y: 1462, w: 262, h: 200 }, mirror: 0.6 }, panel: { x0: 571, x1: 2775, y0: 184, paper: 384, inner: [630, 2716], bottom: 1683 }, innerR: 10, closeX: 2638, cut: { text: { x0: 1492, x1: 1860, y0: 240, y1: 326 }, close: { cx: 2638, cy: 304, r: 0, dx: 0 }, paper: { x0: 630, x1: 2716, y0: 412, y1: 1660, edge: 0, edgeRow: 1400, shadeCol: 1600, shadeRows: 0, sample: { x: 940, y: 1430, w: 280, h: 150 } }, seeds: [`blue`, `gold`, `wood`, `tileLight`], caps: [{ x: 556, y: 368, w: 114, h: 84 }, { x: 2676, y: 368, w: 118, h: 84 }, { x: 556, y: 1620, w: 114, h: 78 }, { x: 2676, y: 1620, w: 118, h: 78 }] } }, common: { src: `studio/docs/art/design/shell-hd/common-v2.webp`, roof: { x: 455, y: 146, w: 2930, h: 268 }, capL: 1270, P: 10, capR: 2559, plaque: { x: 1285, y: 32, w: 1270, h: 382 }, body: { x: 490, y: 388, w: 2861, h: 1677 }, slice: { l: 278, r: 277, t: 94, b: 204 }, panel: { x0: 524, x1: 3317, y0: 190, paper: 414, inner: [611, 3230], bottom: 2056 }, innerR: 58, titleW: 654, closeX: 3227, cut: { text: { x0: 1770, x1: 2070, y0: 257, y1: 346 }, close: { cx: 3227, cy: 304, r: 0, dx: 0 }, paper: { x0: 614, x1: 3227, y0: 418, y1: 1970, edge: 0, edgeRow: 1048, shadeCol: 1920, shadeRows: 0, sample: { x: 1420, y: 1941, w: 1e3, h: 26 } }, caps: [{ x: 611, y: 418, w: 161, h: 68 }, { x: 3071, y: 418, w: 160, h: 68 }, { x: 611, y: 1858, w: 161, h: 116 }, { x: 3071, y: 1858, w: 160, h: 116 }], seeds: [`gold`, `warm`, `navy`], wall: 0 } }, welfare: { src: `studio/docs/art/design/shell-hd/welfare-v2.webp`, roof: { x: 506, y: 181, w: 2827, h: 236 }, capL: 1122, P: 10, capR: 2708, plaque: { x: 1136, y: 17, w: 1568, h: 400 }, body: { x: 503, y: 391, w: 2833, h: 1648 }, slice: { l: 350, r: 348, t: 185, b: 186 }, panel: { x0: 550, x1: 3290, y0: 271, paper: 417, inner: [611, 3229], bottom: 2030 }, innerR: 78, titleW: 624, closeX: 3200, cut: { text: { x0: 1770, x1: 2070, y0: 296, y1: 391 }, close: { cx: 3200, cy: 346, r: 0, dx: 0 }, paper: { x0: 614, x1: 3226, y0: 421, y1: 1960, edge: 0, edgeRow: 1028, shadeCol: 1920, shadeRows: 0, sample: { x: 1420, y: 1931, w: 1e3, h: 26 } }, caps: [{ x: 611, y: 421, w: 246, h: 159 }, { x: 2985, y: 421, w: 245, h: 159 }, { x: 611, y: 1850, w: 246, h: 114 }, { x: 2985, y: 1850, w: 245, h: 114 }], seeds: [`red`, `gold`, `warm`, `pink`, `ivory`], wall: 0 } }, activity: { src: `studio/docs/art/design/shell-hd/activity-v2.webp`, roof: { x: 436, y: 181, w: 2967, h: 238 }, capL: 1368, P: 10, capR: 2461, plaque: { x: 1383, y: 45, w: 1074, h: 374 }, body: { x: 433, y: 393, w: 2973, h: 1626 }, slice: { l: 290, r: 290, t: 360, b: 216 }, panel: { x0: 529, x1: 3311, y0: 157, paper: 419, inner: [601, 3241], bottom: 2004 }, innerR: 58, titleW: 594, closeX: 3221, cut: { text: { x0: 1770, x1: 2070, y0: 272, y1: 303 }, close: { cx: 3221, cy: 290, r: 0, dx: 0 }, paper: { x0: 604, x1: 3238, y0: 423, y1: 1929, edge: 0, edgeRow: 1032, shadeCol: 1920, shadeRows: 0, sample: { x: 1420, y: 1900, w: 1e3, h: 26 } }, caps: [{ x: 601, y: 423, w: 176, h: 400 }, { x: 2834, y: 423, w: 408, h: 400 }, { x: 601, y: 1800, w: 176, h: 133 }, { x: 2834, y: 1800, w: 408, h: 133 }], seeds: [`wood`, `jade`, `gold`, `red`, `warm`], wall: 0 } }, treasure: { src: `studio/docs/art/design/shell-hd/treasure-v2.webp`, roof: { x: 491, y: 203, w: 2858, h: 248 }, capL: 1192, P: 10, capR: 2638, plaque: { x: 1206, y: 4, w: 1428, h: 447 }, body: { x: 492, y: 425, w: 2854, h: 1623 }, slice: { l: 277, r: 273, t: 297, b: 235 }, panel: { x0: 552, x1: 3288, y0: 245, paper: 451, inner: [626, 3213], bottom: 2038 }, innerR: 58, titleW: 656, closeX: 3198, cut: { text: { x0: 1770, x1: 2070, y0: 311, y1: 385 }, close: { cx: 3198, cy: 350, r: 0, dx: 0 }, paper: { x0: 629, x1: 3210, y0: 455, y1: 1967, edge: 0, edgeRow: 1026, shadeCol: 1920, shadeRows: 0, sample: { x: 1420, y: 1938, w: 1e3, h: 26 } }, caps: [{ x: 626, y: 455, w: 147, h: 271 }, { x: 3070, y: 455, w: 144, h: 271 }, { x: 626, y: 1810, w: 147, h: 161 }, { x: 3070, y: 1810, w: 144, h: 161 }], seeds: [`red`, `gold`], wall: 0 } }, cultivation: { src: `studio/docs/art/design/shell-hd/cultivation-v2.webp`, roof: { x: 245, y: 211, w: 3351, h: 195 }, capL: 1346, P: 10, capR: 2486, plaque: { x: 1360, y: 27, w: 1122, h: 379 }, body: { x: 243, y: 380, w: 3353, h: 1696 }, slice: { l: 349, r: 364, t: 111, b: 245 }, panel: { x0: 295, x1: 3545, y0: 238, paper: 406, inner: [362, 3478], bottom: 2062 }, innerR: 75, titleW: 581, closeX: 3455, cut: { text: { x0: 1771, x1: 2071, y0: 288, y1: 355 }, close: { cx: 3455, cy: 324, r: 0, dx: 0 }, paper: { x0: 365, x1: 3475, y0: 410, y1: 1984, edge: 0, edgeRow: 1051, shadeCol: 1921, shadeRows: 0, sample: { x: 1421, y: 1955, w: 1e3, h: 26 } }, caps: [{ x: 362, y: 410, w: 234, h: 85 }, { x: 3229, y: 410, w: 250, h: 85 }, { x: 362, y: 1828, w: 234, h: 160 }, { x: 3229, y: 1828, w: 250, h: 160 }], seeds: [`jade`, `gold`, `ivory`, `warm`], wall: 0 } }, workshop: { src: `studio/docs/art/design/shell-hd/workshop-v2.webp`, roof: { x: 512, y: 297, w: 2816, h: 204 }, capL: 1372, P: 10, capR: 2457, plaque: { x: 1387, y: 0, w: 1066, h: 501 }, body: { x: 518, y: 475, w: 2804, h: 1617 }, slice: { l: 276, r: 283, t: 251, b: 270 }, panel: { x0: 571, x1: 3269, y0: 295, paper: 501, inner: [657, 3183], bottom: 2081 }, innerR: 60, titleW: 688, closeX: 3179, cut: { text: { x0: 1770, x1: 2070, y0: 357, y1: 439 }, close: { cx: 3179, cy: 400, r: 0, dx: 0 }, paper: { x0: 660, x1: 3180, y0: 505, y1: 1987, edge: 0, edgeRow: 1046, shadeCol: 1920, shadeRows: 0, sample: { x: 1420, y: 1958, w: 1e3, h: 26 } }, caps: [{ x: 657, y: 505, w: 141, h: 225 }, { x: 3036, y: 505, w: 148, h: 225 }, { x: 657, y: 1819, w: 141, h: 172 }, { x: 3036, y: 1819, w: 148, h: 172 }], seeds: [`wood`, `bronze`, `gold`, `warm`], wipe: [{ cx: 1172, cy: 2036, r: 40, dx: 90 }, { cx: 1681, cy: 2036, r: 40, dx: 90 }, { cx: 2179, cy: 2036, r: 40, dx: 90 }, { cx: 2668, cy: 2036, r: 40, dx: -90 }], wall: 0 } }, battle: { src: `studio/docs/art/design/shell-hd/battle.webp`, roof: { x: 728, y: 280, w: 2388, h: 210 }, capL: 1038, P: 116, capR: 2662, plaque: { x: 1200, y: 280, w: 1454, h: 212 }, body: { x: 752, y: 472, w: 2364, h: 1482 }, slice: { l: 236, r: 256, t: 384, b: 234 }, panel: { x0: 822, x1: 3021, y0: 242, paper: 488, inner: [872, 2971], bottom: 1946 }, innerR: 65, closeX: 2884, cut: { text: { x0: 1382, x1: 2472, y0: 328, y1: 408 }, close: { cx: 2884, cy: 420, r: 0, dx: 0 }, paper: { x0: 872, x1: 2971, y0: 490, y1: 1900, edge: 0, edgeRow: 1400, shadeCol: 2200, shadeRows: 0, sample: { x: 2150, y: 1810, w: 200, h: 80 } }, seeds: [`navy`, `gold`, `red`], caps: [{ x: 752, y: 472, w: 480, h: 378 }, { x: 2611, y: 472, w: 505, h: 378 }, { x: 752, y: 1540, w: 480, h: 414 }, { x: 2611, y: 1540, w: 505, h: 414 }], wall: 0 } }, topup: { src: `studio/docs/art/design/shell-hd/topup.webp`, roof: { x: 780, y: 184, w: 2260, h: 172 }, capL: 1240, P: 60, capR: 2680, plaque: { x: 1344, y: 172, w: 1152, h: 198 }, body: { x: 770, y: 338, w: 2320, h: 1754 }, slice: { l: 310, r: 330, t: 270, b: 368 }, panel: { x0: 867, x1: 2970, y0: 234, paper: 354, inner: [912, 2925], bottom: 2067 }, innerR: 61, closeX: 2946, cut: { text: { x0: 1700, x1: 2144, y0: 248, y1: 344 }, close: { cx: 2946, cy: 288, r: 0, dx: 0 }, paper: { x0: 912, x1: 2925, y0: 370, y1: 2032, edge: 0, edgeRow: 1200, shadeCol: 1920, shadeRows: 0, sample: { x: 1120, y: 372, w: 1600, h: 24 } }, seeds: [`wood`, `warm`, `jade`], caps: [{ x: 770, y: 338, w: 502, h: 392 }, { x: 2565, y: 338, w: 525, h: 392 }, { x: 770, y: 1672, w: 502, h: 420 }, { x: 2565, y: 1672, w: 525, h: 420 }] } }, mystic: { src: `studio/docs/art/design/shell-hd/mystic.webp`, roof: { x: 620, y: 232, w: 2612, h: 158 }, capL: 1120, P: 60, capR: 2740, plaque: { x: 1392, y: 258, w: 1056, h: 124 }, body: { x: 620, y: 378, w: 2600, h: 1624 }, slice: { l: 356, r: 330, t: 180, b: 190 }, panel: { x0: 686, x1: 3156, y0: 262, paper: 388, inner: [730, 3113], bottom: 1978 }, innerR: 61, closeX: 3124, cut: { text: { x0: 1610, x1: 2230, y0: 276, y1: 382 }, close: { cx: 3124, cy: 322, r: 0, dx: 0 }, paper: { x0: 730, x1: 3113, y0: 408, y1: 1910, edge: 0, edgeRow: 460, shadeCol: 2600, shadeRows: 0, sample: { x: 1240, y: 408, w: 1e3, h: 16 } }, seeds: [`lavender`, `warm`, `ivory`, `bronze`], capSeeds: [`lavender`, `warm`, `ivory`], caps: [{ x: 620, y: 378, w: 470, h: 390 }, { x: 2753, y: 378, w: 467, h: 390 }, { x: 620, y: 1550, w: 470, h: 452 }, { x: 2753, y: 1550, w: 467, h: 452 }] } }, showcase: { src: `studio/docs/art/design/shell-hd/showcase.webp`, roof: { x: 568, y: 202, w: 2714, h: 208 }, capL: 1240, P: 10, capR: 2600, plaque: { x: 1250, y: 202, w: 1340, h: 194 }, body: { x: 600, y: 384, w: 2640, h: 1674 }, slice: { l: 200, r: 200, t: 464, b: 264 }, panel: { x0: 660, x1: 3182, y0: 222, paper: 396, inner: [702, 3138], bottom: 2038 }, innerR: 41, closeX: 3150, cut: { text: { x0: 1660, x1: 2180, y0: 260, y1: 366 }, close: { cx: 3150, cy: 320, r: 0, dx: 0 }, paper: { x0: 702, x1: 3138, y0: 412, y1: 1992, edge: 0, edgeRow: 1e3, shadeCol: 1920, shadeRows: 0, sample: { x: 1240, y: 1720, w: 500, h: 32 } }, seeds: [`teal`, `jade`, `ivory`, `gold`], caps: [{ x: 600, y: 384, w: 462, h: 388 }, { x: 2778, y: 384, w: 462, h: 388 }, { x: 600, y: 1632, w: 462, h: 426 }, { x: 2778, y: 1632, w: 462, h: 426 }], wall: 0 } }, character: { src: `studio/docs/art/design/shell-hd/character-v2.webp`, roof: { x: 356, y: 224, w: 3129, h: 187 }, capL: 1300, P: 10, capR: 2531, plaque: { x: 1315, y: 36, w: 1212, h: 375 }, body: { x: 360, y: 385, w: 3121, h: 1706 }, slice: { l: 304, r: 278, t: 554, b: 174 }, panel: { x0: 403, x1: 3438, y0: 249, paper: 411, inner: [493, 3349], bottom: 2075 }, innerR: 85, titleW: 486, closeX: 3348, cut: { text: { x0: 1771, x1: 2071, y0: 296, y1: 364 }, close: { cx: 3348, cy: 332, r: 0, dx: 0 }, paper: { x0: 496, x1: 3346, y0: 415, y1: 2e3, edge: 0, edgeRow: 1063, shadeCol: 1921, shadeRows: 0, sample: { x: 1421, y: 1971, w: 1e3, h: 26 } }, caps: [{ x: 493, y: 415, w: 175, h: 528 }, { x: 3200, y: 415, w: 150, h: 528 }, { x: 493, y: 1914, w: 175, h: 90 }, { x: 3200, y: 1914, w: 150, h: 90 }], seeds: [`blue`, `teal`, `gold`, `ivory`, `jade`], wall: 0 } }, inventory: { src: `studio/docs/art/design/shell-hd/inventory-v2.webp`, roof: { x: 517, y: 251, w: 2805, h: 208 }, capL: 1008, P: 10, capR: 2821, plaque: { x: 1023, y: 18, w: 1794, h: 441 }, body: { x: 557, y: 433, w: 2726, h: 1628 }, slice: { l: 243, r: 245, t: 271, b: 166 }, panel: { x0: 587, x1: 3252, y0: 279, paper: 459, inner: [651, 3188], bottom: 2057 }, innerR: 92, titleW: 650, closeX: 3162, cut: { text: { x0: 1770, x1: 2070, y0: 332, y1: 405 }, close: { cx: 3162, cy: 371, r: 0, dx: 0 }, paper: { x0: 654, x1: 3185, y0: 463, y1: 1990, edge: 0, edgeRow: 1039, shadeCol: 1920, shadeRows: 0, sample: { x: 1420, y: 1961, w: 1e3, h: 26 } }, caps: [{ x: 651, y: 463, w: 153, h: 245 }, { x: 3035, y: 463, w: 154, h: 245 }, { x: 651, y: 1892, w: 153, h: 102 }, { x: 3035, y: 1892, w: 154, h: 102 }], seeds: [`blue`, `navy`, `gold`, `red`, `warm`], wall: 0 } }, skills: { src: `studio/docs/art/design/shell-hd/skills-v2.webp`, roof: { x: 425, y: 95, w: 2989, h: 343 }, capL: 1338, P: 10, capR: 2491, plaque: { x: 1353, y: 20, w: 1134, h: 418 }, body: { x: 422, y: 412, w: 2995, h: 1657 }, slice: { l: 267, r: 267, t: 268, b: 171 }, panel: { x0: 475, x1: 3364, y0: 268, paper: 438, inner: [544, 3295], bottom: 2056 }, innerR: 85, titleW: 597, closeX: 3274, cut: { text: { x0: 1770, x1: 2070, y0: 318, y1: 387 }, close: { cx: 3274, cy: 355, r: 0, dx: 0 }, paper: { x0: 547, x1: 3292, y0: 442, y1: 1983, edge: 0, edgeRow: 1044, shadeCol: 1920, shadeRows: 0, sample: { x: 1420, y: 1954, w: 1e3, h: 26 } }, caps: [{ x: 544, y: 442, w: 149, h: 242 }, { x: 3147, y: 442, w: 149, h: 242 }, { x: 544, y: 1895, w: 149, h: 92 }, { x: 3147, y: 1895, w: 149, h: 92 }], seeds: [`teal`, `bronze`, `gold`, `red`, `warm`], wall: 0 } }, map: { src: `studio/docs/art/design/shell-hd/map-v2.webp`, roof: { x: 509, y: 262, w: 2819, h: 194 }, capL: 1282, P: 10, capR: 2546, plaque: { x: 1296, y: -1, w: 1246, h: 457 }, body: { x: 530, y: 430, w: 2777, h: 1604 }, slice: { l: 219, r: 218, t: 305, b: 162 }, panel: { x0: 588, x1: 3251, y0: 248, paper: 456, inner: [674, 3166], bottom: 2028 }, innerR: 38, titleW: 563, closeX: 3161, cut: { text: { x0: 1769, x1: 2069, y0: 317, y1: 387 }, close: { cx: 3161, cy: 354, r: 0, dx: 0 }, paper: { x0: 677, x1: 3163, y0: 460, y1: 1950, edge: 0, edgeRow: 1016, shadeCol: 1919, shadeRows: 0, sample: { x: 1419, y: 1921, w: 1e3, h: 26 } }, caps: [{ x: 674, y: 460, w: 79, h: 279 }, { x: 3086, y: 460, w: 81, h: 279 }, { x: 674, y: 1869, w: 79, h: 85 }, { x: 3086, y: 1869, w: 81, h: 85 }], seeds: [`teal`, `jade`, `gold`, `warm`, `red`, `bronze`], wall: 0 } }, market: { src: `studio/docs/art/design/shell-hd/market-v2.webp`, roof: { x: 496, y: 117, w: 2849, h: 210 }, capL: 1043, P: 258, capR: 2671, plaque: { x: 1396, y: 50, w: 1048, h: 292 }, body: { x: 517, y: 301, w: 2807, h: 1771 }, slice: { l: 240, r: 240, t: 293, b: 184 }, panel: { x0: 569, x1: 3272, y0: 85, paper: 327, inner: [656, 3185], bottom: 2059 }, innerR: 14, titleW: 543, closeX: 3182, cut: { text: { x0: 1771, x1: 2071, y0: 187, y1: 225 }, close: { cx: 3182, cy: 208, r: 0, dx: 0 }, paper: { x0: 659, x1: 3182, y0: 331, y1: 1975, edge: 0, edgeRow: 1061, shadeCol: 1921, shadeRows: 0, sample: { x: 1421, y: 1946, w: 1e3, h: 26 } }, caps: [{ x: 656, y: 331, w: 77, h: 267 }, { x: 3109, y: 331, w: 77, h: 267 }, { x: 656, y: 1885, w: 77, h: 94 }, { x: 3109, y: 1885, w: 77, h: 94 }], seeds: [`wood`, `red`, `gold`, `warm`, `bronze`], drop: [{ x: 1396, y: 190, w: 116, h: 152 }, { x: 2330, y: 190, w: 114, h: 152 }, { x: 1512, y: 327, w: 373, h: 15 }, { x: 1962, y: 327, w: 368, h: 15 }], wall: 0 } }, quests: { src: `studio/docs/art/design/shell-hd/quests-v2.webp`, roof: { x: 263, y: 77, w: 3315, h: 257 }, capL: 920, P: 10, capR: 2911, plaque: { x: 935, y: 42, w: 1972, h: 292 }, body: { x: 290, y: 308, w: 3260, h: 1752 }, slice: { l: 300, r: 299, t: 327, b: 269 }, panel: { x0: 365, x1: 3476, y0: 66, paper: 334, inner: [465, 3376], bottom: 2054 }, innerR: 58, titleW: 654, closeX: 3386, cut: { text: { x0: 1771, x1: 2071, y0: 137, y1: 263 }, close: { cx: 3386, cy: 202, r: 0, dx: 0 }, paper: { x0: 468, x1: 3373, y0: 338, y1: 1950, edge: 0, edgeRow: 1051, shadeCol: 1921, shadeRows: 0, sample: { x: 1421, y: 1921, w: 1e3, h: 26 } }, caps: [{ x: 465, y: 338, w: 129, h: 301 }, { x: 3248, y: 338, w: 129, h: 301 }, { x: 465, y: 1788, w: 129, h: 166 }, { x: 3248, y: 1788, w: 129, h: 166 }], seeds: [`wood`, `gold`, `warm`, `red`, `bronze`], wall: 0 } }, rank: { src: `studio/docs/art/design/shell-hd/rank-v2.webp`, roof: { x: 325, y: 215, w: 3190, h: 174 }, capL: 1160, P: 10, capR: 2669, plaque: { x: 1175, y: 39, w: 1490, h: 350 }, body: { x: 322, y: 363, w: 3196, h: 1726 }, slice: { l: 350, r: 350, t: 140, b: 202 }, panel: { x0: 375, x1: 3465, y0: 231, paper: 389, inner: [457, 3384], bottom: 2064 }, innerR: 99, titleW: 619, closeX: 3375, cut: { text: { x0: 1770, x1: 2070, y0: 273, y1: 347 }, close: { cx: 3375, cy: 312, r: 0, dx: 0 }, paper: { x0: 460, x1: 3381, y0: 393, y1: 1974, edge: 0, edgeRow: 1064, shadeCol: 1920, shadeRows: 0, sample: { x: 1420, y: 1945, w: 1e3, h: 26 } }, caps: [{ x: 457, y: 393, w: 618, h: 309 }, { x: 3006, y: 393, w: 379, h: 309 }, { x: 457, y: 1884, w: 618, h: 94 }, { x: 3006, y: 1884, w: 379, h: 94 }], seeds: [`gold`, `warm`, `red`, `ivory`], wall: 0 } }, guild: { src: `studio/docs/art/design/shell-hd/guild-v2.webp`, roof: { x: 522, y: 148, w: 2797, h: 324 }, capL: 1264, P: 10, capR: 2564, plaque: { x: 1278, y: 14, w: 1284, h: 458 }, body: { x: 551, y: 446, w: 2740, h: 1646 }, slice: { l: 260, r: 260, t: 343, b: 217 }, panel: { x0: 609, x1: 3233, y0: 272, paper: 472, inner: [674, 3168], bottom: 2075 }, innerR: 51, titleW: 1009, closeX: 3143, cut: { text: { x0: 1771, x1: 2071, y0: 351, y1: 393 }, close: { cx: 3143, cy: 374, r: 0, dx: 0 }, paper: { x0: 677, x1: 3165, y0: 476, y1: 2002, edge: 0, edgeRow: 1053, shadeCol: 1921, shadeRows: 0, sample: { x: 1421, y: 1973, w: 1e3, h: 26 } }, caps: [{ x: 674, y: 476, w: 598, h: 317 }, { x: 2908, y: 476, w: 261, h: 317 }, { x: 674, y: 1872, w: 598, h: 134 }, { x: 2908, y: 1872, w: 261, h: 134 }], seeds: [`wood`, `jade`, `gold`, `bronze`, `warm`], wall: 0 } }, social: { src: `studio/docs/art/design/shell-hd/social-v2.webp`, roof: { x: 508, y: 232, w: 2825, h: 219 }, capL: 1184, P: 10, capR: 2647, plaque: { x: 1199, y: 26, w: 1444, h: 425 }, body: { x: 511, y: 425, w: 2820, h: 1630 }, slice: { l: 299, r: 275, t: 125, b: 204 }, panel: { x0: 563, x1: 3278, y0: 261, paper: 451, inner: [644, 3197], bottom: 2035 }, innerR: 89, titleW: 724, closeX: 3188, cut: { text: { x0: 1771, x1: 2071, y0: 316, y1: 396 }, close: { cx: 3188, cy: 358, r: 0, dx: 0 }, paper: { x0: 647, x1: 3194, y0: 455, y1: 1954, edge: 0, edgeRow: 1040, shadeCol: 1921, shadeRows: 0, sample: { x: 1421, y: 1925, w: 1e3, h: 26 } }, caps: [{ x: 644, y: 455, w: 170, h: 99 }, { x: 3053, y: 455, w: 145, h: 99 }, { x: 644, y: 1848, w: 170, h: 110 }, { x: 3053, y: 1848, w: 145, h: 110 }], seeds: [`pink`, `jade`, `gold`, `warm`, `red`], wall: 0 } }, server: { src: `studio/docs/art/design/shell-hd/server-v2.webp`, roof: { x: 451, y: 136, w: 2939, h: 338 }, capL: 1160, P: 10, capR: 2672, plaque: { x: 1174, y: 14, w: 1494, h: 460 }, body: { x: 497, y: 448, w: 2847, h: 1627 }, slice: { l: 330, r: 326, t: 164, b: 262 }, panel: { x0: 605, x1: 3237, y0: 252, paper: 474, inner: [725, 3117], bottom: 2049 }, innerR: 0, titleW: 547, closeX: 3147, cut: { text: { x0: 1771, x1: 2071, y0: 318, y1: 408 }, close: { cx: 3147, cy: 365, r: 0, dx: 0 }, paper: { x0: 728, x1: 3114, y0: 478, y1: 1949, edge: 0, edgeRow: 1044, shadeCol: 1921, shadeRows: 0, sample: { x: 1421, y: 1920, w: 1e3, h: 26 } }, caps: [{ x: 725, y: 478, w: 106, h: 138 }, { x: 3015, y: 478, w: 103, h: 138 }, { x: 725, y: 1810, w: 106, h: 143 }, { x: 3015, y: 1810, w: 103, h: 143 }], seeds: [`jade`, `teal`, `ivory`, `gold`], wall: 0 } } };
function Rn(e2) {
  let t2 = 0 + e2.roof.h + 2, n2 = t2 + e2.plaque.h + 2, r2 = n2 + e2.body.h + 2;
  return { roof: 0, plaque: t2, body: n2, deco: r2, w: Math.max(e2.roof.w, e2.body.w, e2.plaque.w), h: r2 + (e2.deco?.rect.h ?? 0) };
}
function Y(e2, t2, n2) {
  let { x0: r2, x1: i2, y0: a2, paper: o2 } = e2.panel;
  return Math.round(Math.min(n2 ? 46 : 96, (o2 - a2) * Math.min(t2 / (i2 - r2), zn)));
}
var zn = 0.275, Bn = (e2, t2) => {
  let n2 = e2.plaque.h * X(e2, t2);
  return n2 >= 48 ? `lg` : n2 >= 38 ? `md` : `sm`;
}, Vn = (e2, t2) => Math.max(0, (e2.panel.y0 - Math.min(e2.roof.y, e2.plaque.y)) * X(e2, t2)), Hn = (e2, t2) => (e2.titleW ?? e2.plaque.w * 0.8) * X(e2, t2), X = (e2, t2) => t2 / (e2.panel.paper - e2.panel.y0);
function Un(e2, t2) {
  let n2 = X(e2, t2), r2 = e2.panel;
  return [Math.round((r2.inner[0] - r2.x0) * n2), Math.round((r2.x1 - r2.inner[1]) * n2), Math.round((r2.bottom - e2.cut.paper.y1) * n2)];
}
var Wn = (e2, t2) => [Math.round(e2.slice.l * X(e2, t2)), Math.round(e2.slice.r * X(e2, t2))], Gn = (e2, t2) => Math.max(0, (e2.slice.b - (e2.body.y + e2.body.h - e2.cut.paper.y1)) * X(e2, t2)), Kn = (e2) => Ln[e2] ? `ui/shell-${e2}` : Fn(e2), qn = 2e4;
function Jn(e2, t2, n2) {
  let r2 = Object.assign(document.createElement(`canvas`), { width: t2, height: n2 }), i2 = r2.getContext(`2d`);
  return i2.imageSmoothingQuality = `high`, i2.drawImage(e2, 0, 0, r2.width, r2.height), r2;
}
var Yn = class extends F {
  art = null;
  key = ``;
  roof = null;
  paper = null;
  caps = [];
  identity;
  shell;
  requested = false;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, t2, n2, r2), this.identity = i2, this.shell = i2 ? Ln[i2] : void 0;
  }
  load(e2) {
    this.requested = true;
    let t2 = this.shell, n2 = Kn(e2), r2 = y(n2), i2 = this.scene, a2 = i2.textures, o2 = t2 && this.k * X(t2, Y(t2, this.w, D.narrow || D.short)) <= 0.5 ? Rn(t2) : null, s2 = `ui:${n2.slice(3)}${o2 ? `:half` : ``}`, c2 = o2 ? o2.w >> 1 : 0, l2 = o2 ? o2.h >> 1 : 0, u2 = (e3) => {
      if (!a2.exists(s2)) {
        if (!e3) return false;
        let t3 = o2 && (e3.width !== c2 || e3.height !== l2) ? Jn(e3, c2, l2) : e3, n3 = a2.addImage(s2, t3);
        o2 && n3 && (n3.customData.tf = 0.5);
      }
      return this.key = s2, He(a2, s2), this.setSkin(`${s2}:ready`, null), true;
    };
    u2(o2 ? null : m(r2)) || (o2 ? ce(r2, c2, l2) : oe(r2)).then((e3) => {
      e3 && this.c.active && i2.sys?.textures && (u2(e3), this.root.dirty());
    });
  }
  cloudInset() {
    let e2 = this.shell;
    if (!this.key) return super.cloudInset();
    if (!e2) return [12, 12];
    let t2 = Y(e2, this.w, D.narrow || D.short), [, n2, r2] = Un(e2, t2);
    return [Math.max(n2, Wn(e2, t2)[1]) + 2, r2 + 2];
  }
  setSkin(e2, t2) {
    super.setSkin(this.key ? `${this.key}:ready` : e2, this.key ? null : t2);
  }
  paint() {
    if (super.paint(), this.w < 1 || this.h < 1) return;
    if (!this.key) {
      this.identity && !this.requested && this.c.visible && qe(this.c.parentContainer, /* @__PURE__ */ new Map()) && this.load(this.identity);
      return;
    }
    let e2 = this.scene.textures.get(this.key);
    if (this.shell) {
      this.paintShell(e2, this.shell);
      return;
    }
    let t2 = e2.getSourceImage(), n2 = 0.3, r2 = Math.round(t2.width * 0.22), i2 = Math.round(t2.height * 0.29), a2 = Math.round(t2.height * 0.24), o2 = Math.max(r2 * 2, this.w / n2), s2 = Math.max(i2 + a2, this.h / n2);
    this.art ? this.art.setSize(o2, s2) : (this.art = this.scene.add.nineslice(0, 0, this.key, void 0, o2, s2, r2, r2, i2, a2).setOrigin(0, 0), this.c.addAt(this.art, 0)), this.art.setScale(this.k * n2);
  }
  paintShell(e2, t2) {
    let n2 = Rn(t2), r2 = t2.roof, i2 = t2.panel, a2 = t2.deco, o2 = e2.customData?.tf ?? 1, s2 = (e3) => Math.round(e3 * o2), c2 = (t3, n3, r3, i3, a3) => e2.add(t3, 0, s2(n3), s2(r3), s2(i3), s2(a3));
    e2.has(`paper`) || c2(`paper`, Math.round((i2.inner[0] + i2.inner[1]) / 2) - t2.body.x, n2.body + t2.cut.paper.y0 - t2.body.y + 8, 1 / o2, 1 / o2), e2.has(`body`) || (c2(`capL`, 0, n2.roof, t2.capL - r2.x, r2.h), c2(`tile`, t2.capL - r2.x, n2.roof, t2.P, r2.h), c2(`capR`, t2.capR - r2.x, n2.roof, r2.x + r2.w - t2.capR, r2.h), c2(`plaque`, 0, n2.plaque, t2.plaque.w, t2.plaque.h), c2(`body`, 0, n2.body, t2.body.w, t2.body.h), a2 && c2(`deco`, 0, n2.deco, a2.rect.w, a2.rect.h));
    let l2 = X(t2, Y(t2, this.w, D.narrow || D.short)), u2 = this.k, d2 = this.scene, f2 = u2 * l2 / o2, p2 = (e3) => (e3 - i2.x0) * l2, m2 = (e3) => (e3 - i2.y0) * l2, h2 = p2(t2.body.x), g2 = m2(t2.body.y), _2 = this.w + (t2.body.x + t2.body.w - i2.x1) * l2 - h2, v2 = this.h + (t2.body.y + t2.body.h - i2.bottom) * l2 - g2;
    if (this.art) this.art.setSize(_2 / l2 * o2, v2 / l2 * o2);
    else {
      let e3 = t2.slice;
      this.paper = d2.add.image(0, 0, this.key, `paper`).setOrigin(0, 0), this.art = d2.add.nineslice(0, 0, this.key, `body`, _2 / l2 * o2, v2 / l2 * o2, s2(e3.l), s2(e3.r), s2(e3.t), s2(e3.b)).setOrigin(0, 0), this.roof = d2.add.tileSprite(0, 0, 1, 1, this.key, `tile`).setOrigin(0, 0);
      let n3 = a2 ? [d2.add.image(0, 0, this.key, `deco`).setOrigin(0, 0), d2.add.image(0, 0, this.key, `deco`).setOrigin(0, 0).setFlipX(true).setVisible(a2.mirror > 0)] : [];
      this.caps = [...[`capL`, `capR`, `plaque`].map((e4) => d2.add.image(0, 0, this.key, e4).setOrigin(0, 0)), ...n3], this.c.addAt([this.paper, this.art, ...n3, this.roof, ...this.caps.slice(0, 3)], 0);
    }
    let y2 = Y(t2, this.w, D.narrow || D.short) / 2, b2 = p2(i2.inner[0]), x2 = (i2.x1 - i2.inner[1]) * l2, S2 = (i2.bottom - t2.cut.paper.y1) * l2;
    this.paper.setPosition(b2 * u2, y2 * u2).setDisplaySize(Math.max(1, (this.w - b2 - x2) * u2), Math.max(1, (this.h - y2 - S2) * u2)), this.art.setPosition(h2 * u2, g2 * u2).setScale(f2);
    let C2 = p2(t2.capL), w2 = this.w + (r2.x + r2.w - i2.x1) * l2 - (r2.x + r2.w - t2.capR) * l2, T2 = w2 - C2, E2 = T2 / (Math.max(1, Math.round(T2 / (t2.P * l2))) * t2.P * l2);
    this.roof.setPosition(Math.floor(C2 * u2) - 1, m2(r2.y) * u2).setSize(Math.ceil(T2 * u2) + 2, r2.h * l2 * u2).setTileScale(f2 * E2, f2).setTilePosition(-1 / (f2 * E2), 0);
    let [ee2, O2, k2, A2, j2] = this.caps;
    if (ee2.setScale(f2).setPosition(p2(r2.x) * u2, m2(r2.y) * u2), O2.setScale(f2).setPosition(w2 * u2, m2(r2.y) * u2), k2.setScale(f2).setPosition((this.w - t2.plaque.w * l2) / 2 * u2, m2(t2.plaque.y) * u2), a2 && A2 && j2) {
      let e3 = a2.rect, t3 = this.h - (i2.bottom - (e3.y + e3.h)) * l2, n3 = this.w - (i2.x1 - i2.inner[1]) * l2;
      A2.setScale(f2).setPosition(p2(e3.x) * u2, (t3 - e3.h * l2) * u2), j2.setScale(f2 * a2.mirror).setPosition((n3 - e3.w * l2 * a2.mirror) * u2, (t3 - e3.h * l2 * a2.mirror) * u2);
    }
  }
  destroy() {
    let e2 = this.key, t2 = this.scene.textures;
    this.key = ``, super.destroy(), e2 && setTimeout(() => tt(t2, e2), qn);
  }
}, Xn = [[0, false], [2, false], [1, false], [2, true]];
function Zn(e2, t2, n2, r2, i2 = false, a2 = false) {
  let o2 = t2 * r2 * Pe(e2), s2 = t2 / M.h;
  if (!e2.startsWith(`char/`)) return null;
  let c2 = e2.replace(/^char\//, `idle/`), l2 = b(c2) ? c2 : ``, u2 = l2 || e2.replace(/^char\//, `anim/`);
  if (!i2 && b(u2) && o2 <= M.h) {
    let e3 = v(u2) && o2 <= M.h * 0.5, t3 = e3 ? 0.5 : 1, r3 = l2 ? [Oe.down, Oe.up, Oe.side][n2] ?? 0 : ([Ae.walk.down, Ae.walk.up, Ae.walk.side][n2] ?? 0) + 1, i3 = r3 % 4 * ke.w + (ke.w - M.w) / 2, a3 = Math.floor(r3 / 4) * ke.h + ke.h - M.h, c3 = (ke.w - M.w) / 2 - 6, d2 = ke.h - M.h - 2;
    return { url: y(e3 ? `${u2}.s` : u2), sx: (i3 - c3) * t3, sy: (a3 - d2) * t3, sw: (M.w + c3 * 2) * t3, sh: (M.h + d2) * t3, dx: -c3 * s2, dy: -d2 * s2, dw: (M.w + c3 * 2) * s2, dh: (M.h + d2) * s2, kind: u2.slice(0, u2.indexOf(`/`)), set: u2.slice(u2.indexOf(`/`) + 1) };
  }
  return { url: y(o2 > M.h && !a2 && g(e2) ? `${e2}.big` : e2), sx: -n2, sy: 0, sw: -1, sh: -1, dx: 0, dy: 0, dw: M.w * s2, dh: t2, kind: `char`, set: e2.slice(5) };
}
var Qn = /* @__PURE__ */ new WeakSet(), $n = { t: 0.18, b: 0.12 }, er = (e2, t2, n2 = 1) => Math.max(1, Math.floor(Math.min(t2, e2 / (1.18 + n2 - 1)))), tr = (e2, t2, n2 = 380, r2 = 1) => er(t2, Math.min(n2, e2 / 0.95), r2 + $n.t + $n.b), nr = (e2, t2 = 1) => Math.floor(0.78 * e2 / t2), rr = (e2) => e2.sect && e2.gender ? Ne(Te(e2.sect, e2.gender, e2.realm, e2.outfit)) : 1, ir = (e2) => {
  let t2 = 0, n2 = 0;
  for (let r2 = e2; r2; r2 = r2.parent) t2 += r2.c.x, n2 += r2.c.y;
  return [t2, n2];
};
function ar(e2, t2, n2 = 26, r2 = 1) {
  let i2 = e2 * t2 / (M.h / 4), a2 = n2 * i2 / (we({ zoom: i2 / Ce(e2) }) * t2);
  return Math.max(0, Math.ceil(a2 + 6 - 0.02 * e2 + (r2 - 1) * e2));
}
var or = class extends L {
  fig;
  back = null;
  bh;
  breath = null;
  live = null;
  bodyFit = S ? null : new bt();
  fitN = 0;
  filter = ``;
  wantLive = false;
  ready;
  constructor(e2, t2, i2, a2, o2 = 0, s2, c2, l2 = false) {
    super(e2, { ...t2, w: a2 * 0.95, h: a2 * 1.18 }), this.bh = a2;
    let [u2, d2] = Xn[(o2 % 4 + 4) % 4];
    this.add(new U(e2, { abs: { x: 0, y: 0 }, w: a2 * 0.95, h: a2 * 1.18 }, (e3, t3, n2) => {
      e3.fillStyle = `rgba(20,30,60,0.15)`, e3.beginPath(), e3.ellipse(n2 / 2, a2 * t3 * 1.02, n2 * 0.28, a2 * t3 * 0.045, 0, 0, Math.PI * 2), e3.fill();
    }, 0, () => `hero-shadow`));
    let f2 = i2.sect && i2.sect in n && i2.gender ? Te(i2.sect, i2.gender, i2.realm, i2.outfit) : null, p2 = f2 ? Zn(f2, a2, u2, e2.k, !!c2 || l2, !!c2?.noBig) : null, m2 = p2 ? Pe(`${p2.kind}/${p2.set}`) : 1;
    if (p2 && m2 !== 1) {
      let e3 = a2 * M.w / M.h / 2;
      p2.dx = e3 + (p2.dx - e3) * m2, p2.dy = a2 + (p2.dy - a2) * m2, p2.dw *= m2, p2.dh *= m2;
    }
    let h2 = i2.back ? r[i2.back] : void 0, g2 = ``;
    for (let e3 = i2.ml ?? 0; e3 > 0 && !g2; e3--) b(`ml/ring-${e3}`) && (g2 = `ml/ring-${e3}`);
    let _2 = i2.back && h2?.slot === `back` && b(`back/${i2.back}`) ? `back/${i2.back}` : ``, v2 = f2 ? Ee(f2) : ``, x2 = i2.outfit ? r[i2.outfit]?.fx : void 0, S2 = je(!!_2, !!v2 || !!x2?.aura, i2.realm, i2.ml ?? 0), w2 = S2 === `back` ? _2 : S2 === `outfit` ? v2 : S2 === `ml` ? g2 : ``, T2 = w2.startsWith(`ml/`), E2 = u2 === 1 && !!w2 && !T2, ee2 = a2 * M.w / M.h, D2 = (a2 * 0.95 - ee2) / 2, O2 = a2 * 1.18 - 0.16 * a2 - a2, k2 = null, A2 = null, j2 = 0, te2 = a2 * 0.95, ne2 = a2 * 1.18, re2 = () => {
      if (!A2) return null;
      let e3 = E2 && !h2?.wing, t3 = (T2 ? a2 * De.mlW : a2 * De.backW * (h2?.size ?? 1)) * (e3 ? De.frontK : 1), n2 = t3 * A2.height / A2.width, r2 = D2 + ee2 / 2 - (u2 === 2 ? a2 * De.backSide : 0), i3 = O2 + a2 * (1 - (e3 ? De.frontY : De.backY + (T2 ? De.mlLift : h2?.lift ?? 0)));
      return { x: r2 - t3 / 2, y: i3 - n2 / 2, w: t3, h: n2 };
    };
    this.fig = this.add(new U(e2, { abs: { x: 0, y: 0 }, w: te2, h: ne2 }, (e3, t3) => {
      e3.save(), d2 && (e3.translate(te2 * t3, 0), e3.scale(-1, 1)), e3.translate(j2 * t3, 0);
      let n2 = () => {
        let n3 = re2();
        n3 && A2 && e3.drawImage(this.filter ? rt(A2, this.filter) : A2, n3.x * t3, n3.y * t3, n3.w * t3, n3.h * t3);
      };
      if (E2 || n2(), k2 && p2) {
        let { sy: n3 } = p2, { sx: r2, sw: i3, sh: a3 } = p2;
        i3 < 0 && (i3 = k2.width / 3, a3 = k2.height, r2 = -r2 * i3);
        let o3 = (D2 + p2.dx) * t3, s3 = (O2 + p2.dy) * t3, c3 = p2.dw * t3, l3 = p2.dh * t3, u3 = !this.filter && this.bodyFit ? this.bodyFit.get(k2, c3 / i3, () => {
          this.c.active && this.fig.update(`fit${++this.fitN}`);
        }, [r2, n3, i3, a3]) : k2;
        u3 ? u3 === k2 ? e3.drawImage(this.filter ? rt(k2, this.filter) : k2, r2, n3, i3, a3, o3, s3, c3, l3) : e3.drawImage(u3, o3, s3, c3, l3) : ft.miss = true;
      }
      E2 && n2(), e3.restore();
    }, 0)), c2?.liveOnly && (this.fig.c.setAlpha(0), this.kids[0].shown = false), this.fig.blank = !!(p2 || w2);
    let ie2 = p2 ? Se(p2.set) : ``, ae2 = () => Promise.all([p2 ? oe(p2.url) : null, w2 ? oe(y(w2)) : null, ie2 ? fetch(ie2).then((e3) => e3.ok ? e3.json() : null).catch(() => null) : null]).then(([e3, t3, n2]) => {
      if (!this.c.active) return;
      k2 = e3, A2 = t3, j2 = -Fe(n2?.[p2.kind], u2) * (a2 / M.h) * m2, this.fig.blank = false;
      let r2 = 0;
      for (let t4 of [e3 && p2 ? { x: D2 + p2.dx, y: O2 + p2.dy, w: p2.dw, h: p2.dh } : null, re2()]) t4 && (r2 = Math.max(r2, -t4.x, t4.x + t4.w - te2, -t4.y, t4.y + t4.h - ne2));
      this.fig.out = r2 + Math.abs(j2) + 2, this.fig.update(`b${!!e3}|${+!!t3}`);
    });
    this.ready = l2 ? new Promise((e3) => Xe({ scene: this.scene, flushPend: (t3) => this.c.active ? !this.c.visible || !qe(this.c.parentContainer, t3) ? false : (e3(ae2()), true) : (e3(), true) })) : ae2(), this.wantLive = !!(c2 && f2), c2 && f2 && C(async () => {
      let { LiveHero: e3 } = await import("../shared/liveHero.js");
      return { LiveHero: e3 };
    }, []).then(({ LiveHero: e3 }) => {
      if (!this.c.active) return;
      let t3 = this.live = new e3(this.scene.game, i2, a2, this.k, !!c2.mine, o2, !!c2.cosmeticsOnly);
      t3.titleK = c2.titleK ?? 1, t3.titleDrop = c2.titleDrop ?? 0, t3.noBig = !!c2.noBig, t3.stillRealm = !!c2.stillRealm, t3.shown = () => {
        for (let e4 = this.c; e4; e4 = e4.parentContainer) if (!e4.visible) return false;
        return this.scene.sys.isVisible();
      }, t3.frame = () => {
        let e4 = c2.frame?.();
        if (!e4) {
          if (!this.back?.c.active) {
            this.back = null;
            for (let e5 = this.parent; e5 && !this.back; e5 = e5.parent) this.back = e5.kids.find((e6) => Qn.has(e6)) ?? null;
          }
          this.back && (e4 = [this.back, 0, 0, this.back.w, this.back.h]);
        }
        if (!e4 || e4[3] <= 0 || e4[4] <= 0) return null;
        let [n3, r2, i3, a3, o3] = e4, [s3, l3] = ir(n3), [u3, d3] = ir(this), f3 = this.k;
        return [s3 - u3 + r2 * f3 + t3.ox, l3 - d3 + i3 * f3 + t3.oy, a3 * f3, o3 * f3];
      }, t3.ceil = () => {
        let e4 = c2.ceil?.();
        return !e4?.c.active || !e4.shown ? null : ir(e4)[1] - ir(this)[1] + e4.h * this.k + t3.oy;
      };
      let n2;
      t3.onBounds = ([e4, r2, i3, a3]) => {
        if (this.c.active) {
          if (!i3 || !a3) {
            n2?.setVisible(false);
            return;
          }
          n2 || (n2 = this.scene.add.image(0, 0, t3.key).setOrigin(0, 0), this.c.addAt(n2, this.c.getIndex(this.fig.c) + 1), this.fig.c.setAlpha(0)), n2.setTexture(t3.key).setPosition(e4 - t3.ox, r2 - t3.oy).setVisible(true);
        }
      };
    });
  }
  breathe(e2 = 0) {
    if (this.breath?.stop(), ye() || this.wantLive) return;
    let t2 = { f: 0 }, n2 = this.fig, r2 = this.scene.tweens.add({ targets: t2, f: 1, duration: 2600, delay: e2, yoyo: true, repeat: 1, ease: `Sine.easeInOut`, onUpdate: () => {
      n2.c.y = Math.round((n2.y + (n2.lay.dy ?? 0) - 4 * t2.f) * this.k);
    }, onComplete: () => {
      n2.c.y = Math.round((n2.y + (n2.lay.dy ?? 0)) * this.k);
    } });
    this.breath = { stop: () => r2.remove() };
  }
  get bodyH() {
    return this.bh;
  }
  destroy() {
    this.breath?.stop(), this.live?.destroy(), this.bodyFit?.destroy(), super.destroy();
  }
};
function sr(e2, t2, n2, r2 = 0) {
  let i2 = [];
  if (!t2) i2 = e2.split(`
`);
  else for (let r3 of e2.split(`
`)) {
    let e3 = [], a2 = ``;
    for (let i3 of r3.split(` `).filter(Boolean)) {
      let r4 = a2 ? `${a2} ${i3}` : i3;
      !a2 || n2(r4) <= t2 + 0.5 ? a2 = r4 : (e3.push(a2), a2 = i3);
    }
    e3.push(a2);
    let o2 = e3.length, s2 = e3[o2 - 1] ?? ``, c2 = e3[o2 - 2] ?? ``;
    if (o2 >= 2 && n2(s2) < t2 / 3 && c2.includes(` `)) {
      let r4 = c2.lastIndexOf(` `), i3 = c2.slice(0, r4), a3 = `${c2.slice(r4 + 1)} ${s2}`, l2 = (e4) => ((t2 - n2(e4)) / t2) ** 2, u2 = 0.217;
      n2(a3) <= t2 + 0.5 && l2(i3) + (n2(a3) < t2 / 3 ? u2 : 0) < l2(c2) + u2 && (e3[o2 - 2] = i3, e3[o2 - 1] = a3);
    }
    i2.push(...e3);
  }
  if (r2 && i2.length > r2) {
    i2 = i2.slice(0, r2);
    let e3 = i2[r2 - 1];
    for (; e3.length > 1 && n2(`${e3}…`) > t2 + 0.5; ) e3 = e3.slice(0, -1);
    i2[r2 - 1] = `${e3.trimEnd()}…`;
  }
  return i2;
}
var cr = String.raw`\d(?:[\d.,  ]*\d)?`, lr = new RegExp(String.raw`(${cr})\s*\/\s*(${cr})`);
function ur(e2) {
  let t2 = lr.exec(e2);
  return t2 ? [`${e2.slice(0, t2.index)} ${e2.slice(t2.index + t2[0].length)}`.replace(/\s+/g, ` `).replace(/([·—–]) [·—–]/g, `$1`).replace(/^[\s:：—–·-]+|[\s:：—–·-]+$/g, ``), `${t2[1]} / ${t2[2]}`] : [e2, ``];
}
function dr(e2) {
  let t2 = e2.search(/\s*(?:[（(:：、，]|,(?=\s))/);
  return t2 > 0 ? e2.slice(0, t2) : e2;
}
var fr = null, pr = (e2) => {
  fr = e2;
}, mr = 1, Z = class extends _t {
  constructor(e2, t2, n2, r2 = false) {
    super(e2, le.sticker(t2) ? n2 : dt(n2), t2, void 0, r2 && le.sticker(t2) ? mr : 0);
  }
}, hr = { sm: `sm`, md: `md`, lg: `xl`, xl: `x2` }, gr = { sm: 2, md: 3, lg: 5, xl: 6 }, _r = { ...vn, xl: 30 }, vr = class extends L {
  o;
  pic;
  numL;
  key = ``;
  constructor(e2, t2, n2) {
    let r2 = n2.size ?? `md`;
    super(e2, { dir: `row`, align: `center`, gap: gr[r2], ...t2 }), this.o = n2, this.pic = this.add(new Z(e2, n2.glyph ?? K[n2.cur ?? `linhThach`], n2.pic ?? _r[r2])), this.numL = this.add(new H(e2, {}, { px: n2.px ?? e2.fs(D.short && r2 === `xl` ? `x3` : hr[r2]), weight: r2 === `xl` || n2.px ? 800 : 700, color: z.value }, 1)), this.paintAll();
  }
  get title() {
    return bn(this.o.cur ?? `linhThach`, this.o.label);
  }
  set(e2) {
    Object.assign(this.o, e2), this.paintAll();
  }
  paintAll() {
    let e2 = this.o, t2 = e2.glyph ?? K[e2.cur ?? `linhThach`];
    t2 !== this.key && (this.key = t2, this.pic.name(t2)), this.numL.text = yn(e2.amount, e2.short), this.numL.style({ color: e2.have !== void 0 && e2.have < e2.amount ? z.down : e2.ink ?? z.value });
  }
}, yr = class extends L {
  tail;
  v;
  kL;
  o;
  constructor(e2, t2, n2) {
    super(e2, { dir: `row`, align: `center`, gap: n2.flat ? 4 : 6, ...t2 }), this.o = n2, this.add(new Z(e2, n2.glyph, n2.pic ?? 24));
    let r2 = this.add(new L(e2, { dir: `col`, align: `start`, shrink: 1 }));
    this.kL = r2.add(new H(e2, { shrink: 1 }, { px: e2.fs(`xs`), weight: 700, color: z.sub }, 1.1, 0, n2.label)), this.kL.shown = !n2.flat, this.v = r2.add(new H(e2, {}, { px: n2.px ?? e2.fs(`md`), weight: n2.px ? 800 : 700, color: n2.dim ? z.sub : z.value }, 1.1, 0, E(n2.amount))), this.tail = this.add(new L(e2, { dir: `row`, align: `center`, gap: 4 })), (n2.flat || n2.tip) && this.onTap(() => yt(this.scene, W(this), this.o.tip?.[0] ?? ``, this.o.tip?.[1] ?? this.o.label));
  }
  set amount(e2) {
    this.v.text = E(e2);
  }
  set wait(e2) {
    e2 && (this.v.text = `…`);
  }
  set dim(e2) {
    this.v.style({ color: e2 ? z.sub : z.value });
  }
  numPx(e2) {
    return this.v.style({ px: e2, weight: 800 }), this;
  }
  keyPx(e2, t2) {
    return this.kL.style({ px: e2, color: t2 }), this;
  }
  set(e2) {
    Object.assign(this.o, e2), e2.label !== void 0 && (this.kL.text = e2.label), e2.amount !== void 0 && (this.amount = e2.amount), e2.wait !== void 0 && (this.wait = e2.wait), e2.dim !== void 0 && (this.dim = e2.dim);
  }
};
function br(e2) {
  if (!e2.c.active || !e2.scene.sys.isActive() || !e2.scene.sys.settings.visible) return false;
  for (let t3 = e2; t3; t3 = t3.parent) if (!t3.shown) return false;
  let t2 = Ot(e2);
  return t2.w > 2 && t2.h > 2;
}
var xr = /* @__PURE__ */ new Set();
function Sr(e2) {
  let t2 = null;
  for (let n2 of xr) s[n2.item] === e2 && br(n2) && (!t2 || n2.lacking && !t2.lacking) && (t2 = n2);
  return t2 ? { node: t2, item: t2.item } : null;
}
var Cr = class extends F {
  o;
  haveL;
  needL;
  goBtn = null;
  txt;
  nm = null;
  mark = null;
  live = false;
  stop = null;
  get item() {
    return this.o.item;
  }
  get lacking() {
    return this.o.have < this.o.need;
  }
  constructor(e2, n2, r2) {
    let i2 = D.narrow, a2 = !!r2.compact, o2 = i2 ? 6 : a2 ? 5 : 8, c2 = i2 ? [3, 6, 3, 6] : a2 ? [3, 6, 3, 3] : [4, 6, 4, 6];
    if (super(e2, { dir: `row`, align: `center`, gap: o2, pad: c2.map((e3) => e3 + 1), ...n2 }, `mat-well`, { r: R.md, fill: `rgba(255,255,255,0.6)` }), this.o = r2, !(`go` in r2) && r2.cur === `linhThach`) this.o = r2 = { ...r2, go: () => void fr?.lt(this.scene, W(this), this.o.have, this.o.need) };
    else if (!(`go` in r2) && r2.item) {
      let e3 = r2.item;
      this.o = r2 = { ...r2, go: () => void fr?.item(this.scene, this, e3, Math.max(0, this.o.need - this.o.have)) };
    }
    let l2 = r2.cell ?? (D.short ? r2.size ?? (a2 ? 34 : 40) : r2.size !== void 0 && r2.size < 30 ? r2.size : ut.cost), u2 = r2.cell ? 1 : it();
    if (r2.item) {
      let t2 = this.add(new fn(e2, {}, { size: l2, k: u2, compare: false, short: () => Math.max(0, this.o.need - this.o.have) }));
      if (t2.item = { uid: `need-${r2.item}`, id: r2.item, qty: 1 }, Object.hasOwn(s, r2.item)) {
        let t3 = l2 * u2;
        this.mark = this.add(new F(e2, { abs: { x: c2[3] + 1 + t3 - 14, y: -4 }, w: 20, h: 20, dir: `row`, align: `center`, justify: `center` }, `offer-mark`, Ke(R.pill, { face: [N.gold100, N.gold300], lip: N.gold400 }))), this.mark.add(new B(e2, 14, `tien-thuong-ganh`)), this.mark.shown = false, xr.add(this);
      }
    } else (r2.cur || r2.glyph) && (r2.glyphBare ? this.add(new Z(e2, r2.cur ? K[r2.cur] : r2.glyph, Math.round(l2 * 0.82))) : this.add(new Ct(e2, { shrink: 0 }, l2, false, `plain`, u2)).setIcon(r2.cur ? K[r2.cur] : r2.glyph));
    let d2 = this.txt = this.add(new L(e2, r2.inline && !a2 ? { dir: `row`, align: `center`, gap: 6, grow: 1, shrink: 1 } : { dir: `col`, align: `stretch`, grow: +!a2, shrink: 1 }));
    if (!a2) {
      this.nm = d2.add(new H(e2, {}, { px: e2.fs(r2.fs ?? `sm`), weight: 700, color: z.title }, 1.15, 2, this.title)), this.nm.setWrap(Math.max(40, (n2.w ?? 200) - c2[1] - c2[3] - 2 - l2 * u2 - o2));
      let t2 = this.nm.fontCtx(), i3 = this.title.split(/[^\S ]+/), a3 = (e3) => t2.measureText(e3).width, s2 = a3(this.title);
      for (let e3 = 1; e3 < i3.length; e3++) s2 = Math.min(s2, Math.max(a3(i3.slice(0, e3).join(` `) + ` `), a3(i3.slice(e3).join(` `))));
      d2.lay.minW = Math.ceil(s2 / this.nm.k) + 2;
    }
    let f2 = d2.add(new cn(e2, {}, 3, 0)), p2 = !!(r2.fs || r2.qtyPx);
    this.haveL = f2.add(new H(e2, { shrink: 0 }, { px: r2.qtyPx ?? e2.fs(r2.fs ?? `sm`), weight: p2 ? 800 : 700, color: z.up }, 1.45)), this.needL = f2.add(new H(e2, { shrink: 0 }, { px: r2.qtyPx ?? e2.fs(r2.fs ?? `sm`), weight: p2 ? 700 : 500, color: z.sub }, 1.45)), this.paintAll(), this.mark ? this.stop = V(() => {
      let e3 = !!_e(r2.item);
      t(() => {
        e3 !== this.live && (this.live = e3, this.paintAll());
      });
    }) : r2.cur === `linhThach` && r2.have === t(() => O.linhThach ?? 0) && (this.stop = V(() => {
      let e3 = O.linhThach ?? 0;
      t(() => {
        e3 !== this.o.have && this.set({ have: e3 });
      });
    })), (this.mark || r2.go) && this.onTap(() => {
      this.lacking && ge(this.o.item, () => this.o.go?.(this));
    });
  }
  destroy() {
    xr.delete(this), this.stop?.(), super.destroy();
  }
  get title() {
    let e2 = this.o;
    return e2.label ?? (e2.item ? me.item(e2.item) : e2.cur ? bn(e2.cur) : ``);
  }
  set(e2) {
    Object.assign(this.o, e2), this.paintAll();
  }
  paintAll() {
    let e2 = this.o, t2 = e2.have >= e2.need, n2 = e2.need <= 0;
    this.haveL.text = _n(e2.have), this.haveL.style({ color: n2 ? z.title : Qe(e2.have, e2.need) }), this.needL.text = `/ ${_n(e2.need)}`, this.needL.shown = !n2;
    let r2 = !!e2.go && !t2 && !e2.bare;
    if (r2 && !this.goBtn) {
      let t3 = e2.goLabel ?? (e2.compact ? `` : T(`ui.kit.goFind`)), n3 = D.row, r3 = n3 === `xs` ? D.touch ? 10 : 8 : D.narrow ? 9 : D.touch ? 12 : 10, i2 = t3 ? { shrink: 0 } : { shrink: 0, minW: r3 * 2 + dt(n3 === `xs` ? 12 : 14) + 6 + 2 };
      this.goBtn = this.add(new G(this.root, i2, { size: n3, variant: `soft`, icon: `compass`, text: t3, busy: e2.busy, tip: t3 ? void 0 : T(`ui.kit.goFind`) }, () => ge(this.o.item, () => this.o.go?.(this))));
    }
    this.goBtn && (this.goBtn.shown = r2, r2 && this.goBtn.set({ busy: !!e2.busy })), this.mark && (this.mark.shown = this.live && !t2), this.sound = !t2;
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2), this.nm && this.txt.w > 0 && Math.abs(this.txt.w - (this.wrapAt ?? 0)) > 0.5 && (this.wrapAt = this.txt.w, this.nm.setWrap(Math.max(40, Math.ceil(this.txt.w))), this.scene.events.once(`prerender`, () => this.root.dirty()));
  }
  wrapAt = null;
}, wr = class extends L {
  tail;
  nL;
  constructor(e2, t2, n2) {
    super(e2, { dir: `row`, align: `center`, gap: n2.big ? 6 : 5, ...t2 }), this.add(new _t(e2, dt(n2.big ? 16 : 14), `sparkles`, N.gold600)), this.add(new H(e2, {}, { px: e2.fs(`sm`), weight: 700, color: N.gold800 }, 1.45, 0, n2.label));
    let r2 = n2.big ? e2.fs(D.narrow ? `lg` : `xl`) : e2.fs(`md`);
    this.nL = this.add(new H(e2, {}, { px: r2, weight: 800, color: N.jade700 }, n2.big ? 1 : 1.45)), this.tail = this.add(new L(e2, { dir: `row`, align: `center`, gap: 5 })), this.n = n2.n;
  }
  set n(e2) {
    this.nL.text = E(e2);
    let t2 = e2 > 0;
    this.nL.style({ color: t2 ? N.gold700 : N.jade700 });
    let n2 = this.nL.t, r2 = Ue();
    t2 ? (n2.setPadding(Math.ceil(9 * r2)), n2.setShadow(0, 0, N.gold300, 8 * r2, false, true)) : n2.setShadow(0, 0, `rgba(0,0,0,0)`, 0, false, false), this.root.dirty();
  }
}, Tr = class extends rn {
  at = -1;
  nat = 0;
  px0;
  fit = 0;
  constructor(e2, t2, n2, r2 = ``, i2 = 1.45) {
    super(e2, { shrink: 1, ...t2 }, n2, r2, i2), this.px0 = n2.px;
  }
  intrinsic() {
    let [e2, t2] = super.intrinsic();
    return this.at <= 0 && (this.nat = e2), [Math.ceil(this.nat), t2];
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.nat <= n2 + 0.5 ? 0 : Math.max(8, Math.floor(n2));
    i2 !== this.at && (this.at = i2, this.fit && (this.fitting = true, vt(this, this.px0, i2 || 1 / 0, this.fit), this.fitting = false), this.wrapTo(i2), mn(this)), super.arrange(e2, t2, n2, r2);
  }
  set text(e2) {
    e2 !== super.text && (this.at > 0 && this.wrapTo(0), this.at = -1), super.text = e2;
  }
  fitting = false;
  style(e2) {
    e2.px !== void 0 && !this.fitting && e2.px !== this.px0 && (this.px0 = e2.px, this.fit && this.at > 0 && (this.wrapTo(0), this.at = -1)), super.style(e2);
  }
  get text() {
    return super.text;
  }
}, Er = class extends Ht {
  ti;
  sb;
  subRow = null;
  big = false;
  leadNode;
  tipFn;
  constructor(e2, t2, n2, r2) {
    super(e2, t2, { icon: n2.lead ? void 0 : n2.icon, iconSize: n2.iconSize, value: n2.value, valueColor: n2.valueColor, chevron: n2.chevron, highlight: n2.highlight }, r2);
    let i2 = this.title.parent;
    this.leadNode = n2.lead ?? this.lead, n2.lead && (this.add(n2.lead), this.kids.splice(this.kids.indexOf(n2.lead), 1), this.kids.splice(1, 0, n2.lead)), this.big = !!n2.big && !D.narrow;
    let a2 = { px: e2.fs(this.big ? `lg` : `md`), weight: this.big ? 800 : 700, color: n2.titleColor ?? (n2.muted ? z.sub : z.title) }, o2 = { px: e2.fs(this.big ? `sm` : `xs`), weight: this.big ? 600 : 400, color: z.sub };
    this.ti = i2.add(n2.wrap ? Object.assign(new Tr(e2, {}, a2, n2.title ?? ``, 1.25), { fit: 0.75 }) : new I(e2, { shrink: 1 }, a2, n2.title ?? ``)), this.ti.shown = !!n2.title, n2.subNode ? (this.sb = null, i2.add(n2.subNode)) : n2.subParts ? (this.sb = null, this.subRow = i2.add(new L(e2, { dir: `row`, align: `center` })), this.parts(n2.subParts)) : (this.sb = i2.add(n2.wrap ? Object.assign(new Tr(e2, {}, o2, n2.sub ?? ``, 1.25), { fit: 0.75 }) : new I(e2, { shrink: 1 }, o2, n2.sub ?? ``)), this.sb.shown = !!n2.sub), n2.muted && (this.leadNode?.c.setAlpha(0.55), this.value.c.setAlpha(0.55)), this.value.lay.shrink = 0, this.tipFn = n2.tip, n2.tip && !r2 && (this.onTap(() => this.pinTip()), this.sound = false);
  }
  pinTip() {
    let e2 = this.tipFn?.();
    e2 && yt(this.scene, W(this.ti.shown ? this.ti : this), e2[0], e2[1]);
  }
  parts(e2) {
    let t2 = this.root, n2 = this.subRow;
    n2.clear();
    for (let [r2, i2, a2] of e2) n2.add(new I(t2, {}, { px: t2.fs(this.big ? `sm` : `xs`), weight: a2, color: i2 }, r2));
    n2.shown = e2.length > 0;
  }
  set(e2) {
    if (e2.title !== void 0 && (this.ti.text = e2.title, this.ti.shown = !!e2.title), e2.sub !== void 0 && this.sb && (this.sb.text = e2.sub, this.sb.shown = !!e2.sub), e2.subParts && this.subRow && this.parts(e2.subParts), e2.value !== void 0 && (this.value.text = e2.value, this.value.shown = e2.value !== ``), e2.valueColor !== void 0 && this.value.style({ color: e2.valueColor || z.title }), e2.muted !== void 0) {
      let t2 = e2.muted ? 0.55 : 1;
      this.leadNode?.c.setAlpha(t2), this.value.c.setAlpha(t2), this.ti.style({ color: e2.muted ? z.sub : z.title });
    }
    return e2.tip !== void 0 && (this.tipFn = e2.tip), e2.highlight !== void 0 && this.kids[0].setSkin(e2.highlight ? `row-hl` : ``, e2.highlight ? { r: R.lg, fill: et(N.gold300, 0.3) } : null), this;
  }
  measure() {
    this.trail.shown = this.trail.kids.some((e2) => e2.shown), super.measure();
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.value;
    i2.shown && this.trail.kids.some((e3) => e3.shown) && (i2.lay.minW = 3.6 * ht(`700 ${this.root.fs(`lg`)}px ${Ie}`, `0`) / this.k, i2.style({ align: `right` })), super.arrange(e2, t2, n2, r2);
  }
}, Dr = (e2, t2 = false) => e2 === 2 && D.dev === `phone` && !t2 ? 1 : e2, Or = class extends L {
  cols;
  noSep = false;
  sep;
  constructor(e2, t2, n2, r2) {
    super(e2, t2), this.cols = n2, this.sep = r2?.sepColor ?? Ye(N.sky700, 28, `#ffffff`);
  }
  get colGap() {
    return this.cols > 1 ? D.narrow ? 8 + 4 * (3 - this.cols) : 20 : 0;
  }
  rows() {
    let e2 = this.kids.filter((e3) => e3.shown), t2 = [];
    for (let n2 = 0; n2 < e2.length; n2 += this.cols) t2.push(e2.slice(n2, n2 + this.cols));
    return t2;
  }
  intrinsic() {
    for (let e3 of this.kids) e3.shown && e3.measure();
    let e2 = 0, t2 = 0;
    for (let n2 of this.rows()) e2 = Math.max(e2, n2.reduce((e3, t3) => e3 + t3.mw, 0) + this.colGap * (n2.length - 1)), t2 += Math.max(...n2.map((e3) => e3.mh));
    return [e2, t2];
  }
  arrange(e2, t2, n2, r2) {
    this.x = e2, this.y = t2, this.w = n2, this.h = r2, this.c.setPosition(Math.round(e2 * this.k), Math.round(t2 * this.k));
    let i2 = this.colGap, a2 = (n2 - i2 * (this.cols - 1)) / this.cols, o2 = this.rows(), s2 = 0;
    o2.forEach((e3, t3) => {
      let n3 = Math.max(...e3.map((e4) => e4.mh));
      e3.forEach((e4, r3) => {
        let c2 = t3 === o2.length - 1;
        `sep` in e4 && (e4.sep = !c2 && !this.noSep, e4.sepColor = this.sep), e4.arrange(r3 * (a2 + i2), s2, a2, n3);
      }), s2 += n3;
    });
  }
}, kr = { success: N.jade500, danger: N.rose500, mid: N.gold500, warn: Ye(N.gold500, 55, N.rose500), faint: N.ink400 }, Ar = class extends U {
  constructor(e2, t2, n2) {
    super(e2, { w: 9, h: 9, ...t2 }, (e3, t3, r2) => {
      let i2 = r2 / 2;
      e3.fillStyle = `#ffffff`, e3.beginPath(), e3.arc(i2, i2, i2 + 2 * t3, 0, Math.PI * 2), e3.fill(), e3.fillStyle = kr[n2], e3.beginPath(), e3.arc(i2, i2, i2, 0, Math.PI * 2), e3.fill();
    }, 2);
  }
}, jr = [`patk`, `matk`, `crit`, `critDmg`, `aspdPct`, `dmgPct`, `lifesteal`, `hit`, `pen`, `pvpDmgPct`], Mr = [`maxHp`, `def`, `res`, `dodge`, `dmgTakenPct`, `reflect`, `critRes`, `critDmgRes`, `pvpTakenPct`], Nr = [`elemAtk`, `elemRes`, `effHit`, `effRes`, `dotPct`], Pr = (e2) => typeof e2.value == `number` ? E(e2.value) : e2.value;
function Fr(e2, t2, n2 = {}) {
  return new Er(e2, n2, { icon: Qt[t2.key], title: t2.label, titleColor: z.sub, wrap: true, value: Pr(t2), valueColor: t2.color ?? (t2.tone === `warn` ? z.warn : t2.tone === `faint` ? z.sub : void 0), highlight: t2.tone === `warn`, tip: t2.title ? () => [t2.label, t2.title] : void 0 });
}
function Ir(e2, t2, n2, r2, i2, a2, o2 = e2.fs(`xs`)) {
  n2 !== r2 && i2 && (a2 ? t2.set({ sub: r2 }) : t2.trail.add(new I(e2, {}, { px: o2, weight: 500, color: z.sub }, r2)), t2.trail.add(Lr(e2, i2, o2)));
}
var Lr = (e2, t2, n2 = e2.fs(`xs`)) => new I(e2, {}, { px: n2, weight: 800, color: t2 > 0 ? N.danger : N.sky700 }, t2 > 0 ? `▲` : `▼`), Rr = (e2, t2) => new I(e2, {}, { px: e2.fs(`xs`), weight: 800, color: t2 > 0 ? N.jade600 : N.rose600 }, t2 > 0 ? `▲` : `▼`), zr = (e2, t2) => t2 === `aspdPct` ? e2.aspd : t2 === `speedPct` ? e2.speed : e2[t2] ?? 0, Br = /* @__PURE__ */ new Set([`dmgTakenPct`, `pvpTakenPct`]);
function Vr(e2, t2, n2) {
  let r2 = new Map(sn(t2, n2, true).map((e3) => [e3.key, Pr(e3)]));
  return (n3) => {
    let i2 = zr(e2, n3.key) - zr(t2, n3.key);
    return [r2.get(n3.key) ?? ``, Br.has(n3.key) ? -i2 : i2];
  };
}
function Hr(e2, t2) {
  let n2 = sn(e2, t2, true), r2 = new Set(jr), i2 = new Set(Mr), a2 = new Set(Nr);
  return [{ label: T(`ui.char.offense`), icon: `crossed-swords`, tone: N.rose500, rows: n2.filter((e3) => r2.has(e3.key)) }, { label: T(`ui.char.defense`), icon: `shield`, tone: N.sky700, rows: n2.filter((e3) => i2.has(e3.key)) }, { label: T(`ui.char.elemental`), icon: `yin-yang`, tone: N.jade700, rows: n2.filter((e3) => a2.has(e3.key)) }, { label: T(`ui.char.special`), icon: `sparkles`, tone: N.gold500, rows: n2.filter((e3) => !r2.has(e3.key) && !i2.has(e3.key) && !a2.has(e3.key)) }];
}
var Ur = class extends L {
  constructor(e2, t2, n2) {
    super(e2, { dir: `col`, align: `stretch`, ...t2 });
    let r2 = Object.entries(p(n2)).map(([e3, t3]) => ({ set: f[e3], n: t3 }));
    if (this.shown = r2.length > 0, !r2.length) return;
    let a2 = this.add(new Jt(e2, {}, T(`ui.set.title`)));
    for (let { set: t3, n: o2 } of r2) {
      let r3 = a2.body.add(new L(e2, { dir: `row`, align: `start`, gap: 10 })), s2 = [`robe`, ...c].map((e3) => n2[e3]).find((e3) => !!e3 && i[e3.id]?.set === t3.id);
      if (s2) {
        let t4 = r3.add(new fn(e2, { shrink: 0 }, { size: D.narrow ? 38 : 46, still: true }));
        t4.item = s2;
      }
      let l2 = r3.add(new L(e2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1, w: 0 })), u2 = l2.add(new L(e2, { dir: `row`, align: `center`, gap: 4 }));
      u2.add(new I(e2, { shrink: 1 }, { px: e2.fs(`md`), weight: 700, color: N.warn }, me.set(t3.id))), u2.add(new I(e2, {}, { px: e2.fs(`md`), weight: 700, color: z.sub }, `(${o2}/${c.length})`));
      for (let n3 of t3.bonuses) {
        let t4 = `(${n3.n}) ${Object.entries(n3.mods).map(([e3, t5]) => xe(e3, t5)).join(ee())}`;
        l2.add(new Tr(e2, {}, { px: e2.fs(`xs`), weight: 500, color: o2 >= n3.n ? z.up : z.off }, t4));
      }
    }
  }
}, Wr = { sm: [20, `md`], md: [26, `lg`], lg: [30, `xl`] }, Gr = class extends L {
  icon;
  value;
  constructor(e2, t2, n2) {
    super(e2, { dir: n2.stack ? `col` : `row`, align: `center`, gap: n2.stack ? D.short ? 0 : 2 : 6, ...t2 });
    let [r2, i2] = Wr[n2.size];
    (this.icon = this.add(new B(e2, n2.stack ? r2 + (n2.size === `sm` ? 12 : 18) : r2, n2.icon))).c.setAlpha(n2.on ? 1 : 0.55);
    let a2 = this.add(new L(e2, { dir: `col`, align: n2.stack ? `center` : `stretch`, gap: 0, shrink: 1 })), o2 = D.short, s2 = this.value = a2.add(new I(e2, {}, { px: e2.fs(n2.stack ? n2.size === `sm` ? o2 ? `x2` : `lg` : o2 ? `x3` : `xl` : i2), weight: 800, color: n2.on ? z.title : z.off }, n2.value)), c2 = a2.add(new Kr(e2, {}, { px: e2.fs(o2 && n2.stack ? `lg` : `xs`), weight: 500, color: z.sub, ...n2.stack ? { align: `center` } : {} }, n2.label, o2 && n2.stack ? 2 : 0));
    n2.stack && (this.lb = c2, this.head = [this.kids[0], s2]);
  }
  setValue(e2, t2) {
    let n2 = t2 ? z.title : z.off;
    this.value.textStyle.color !== n2 && this.value.style({ color: n2 }), this.value.text = e2, this.icon.c.setAlpha(t2 ? 1 : 0.55);
  }
  lb = null;
  head = [];
  intrinsic() {
    let [e2, t2] = super.intrinsic();
    return this.lb ? [Math.min(e2, Math.max(...this.head.map((e3) => e3.mw))), t2] : [e2, t2];
  }
  arrange(e2, t2, n2, r2) {
    this.lb && Math.abs((this.lb.lay.maxW ?? -1) - n2) > 0.5 && (this.lb.lay.maxW = n2, mn(this)), super.arrange(e2, t2, n2, r2);
  }
}, Kr = class extends Tr {
  raw;
  constructor(e2, t2, n2, r2, i2 = 0) {
    super(e2, t2, n2, r2, 1.2), this.raw = r2, this.max = i2;
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.raw.match(/\([^)]*\)/)?.[0], a2 = i2 && ht(this.font, i2) <= n2 * this.k ? this.raw.replace(i2, i2.replace(/ /g, ` `)) : this.raw;
    a2 !== this.text && (this.text = a2), super.arrange(e2, t2, n2, r2);
  }
}, qr = (e2) => [e2.bosses, e2.pvp, e2.tower.solo, e2.tower.party, e2.titles, e2.cos, e2.dao], Jr = (e2, t2) => e2 === 4 ? `${t2}/${ln().length}` : E(t2), Yr = class extends Ut {
  cells = /* @__PURE__ */ new Map();
  constructor(e2, t2, n2) {
    super(e2, t2, { label: T(`ui.inspect.feats`), icon: `laurels`, tone: N.gold600, bare: true });
    let r2 = D.narrow, i2 = this.rows.add(new Ui(e2, {}, { ...n2.columns || r2 && !D.short ? { cols: n2.columns ?? 3 } : { min: 92, fit: true }, even: true, gap: 8, rowGap: r2 ? 8 : 12 })), a2 = [[`crowned-skull`, T(`ui.rank.bosses`)], [`crossed-swords`, T(`ui.rank.pvp`)], [`castle`, T(`ui.rank.towerSolo`)], [`three-friends`, T(`ui.rank.towerParty`)], [`laurels`, T(`ui.char.titles`), n2.onTitles], [`khung-lenh`, T(`ui.rank.cos`), n2.onCos]];
    n2.dao && a2.push([`yin-yang`, T(`ui.dq.vi`)]);
    let o2 = qr(n2);
    for (let [t3, [s2, c2, l2]] of a2.entries()) {
      let a3 = o2[t3];
      if (n2.hideZero && a3 <= 0) continue;
      let u2 = i2.add(new Gr(e2, {}, { icon: s2, label: c2, value: Jr(t3, a3), on: a3 > 0, size: r2 ? `md` : `lg` }));
      this.cells.set(t3, u2), l2 && (u2.onTap(l2), u2.add(new I(e2, {}, { px: e2.fs(`sm`), weight: 700, color: z.link }, `›`)));
    }
    n2.hideZero && this.cells.size < a2.length && (i2.opts = { ...i2.opts, cols: void 0, min: 120, fit: true }, i2.add(new L(e2, { dir: `row`, align: `center`, minH: r2 ? 40 : 48 })).add(new I(e2, {}, { px: e2.fs(`sm`), weight: 500, color: z.sub }, T(`ui.inspect.featsMore`))));
  }
  setCounts(e2, t2 = false) {
    for (let [n2, r2] of qr(e2).entries()) this.cells.get(n2)?.setValue(Jr(n2, r2), t2 || r2 > 0);
  }
}, Xr = class extends L {
  fr;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, { ...t2, dir: n2, gap: i2 }), this.fr = r2;
  }
  arrange(e2, t2, n2, r2) {
    this.x = e2, this.y = t2, this.w = n2, this.h = r2, this.c.setPosition(Math.round(e2 * this.k), Math.round(t2 * this.k));
    let i2 = this.lay.dir === `row`, a2 = this.kids.filter((e3) => e3.shown && !e3.lay.abs), o2 = this.lay.gap ?? 0, s2 = a2.reduce((e3, t3, n3) => e3 + (this.fr[n3] ? 0 : i2 ? t3.mw : t3.mh), 0), c2 = a2.reduce((e3, t3, n3) => e3 + (this.fr[n3] ?? 0), 0), l2 = Math.max(0, (i2 ? n2 : r2) - s2 - o2 * (a2.length - 1)), u2 = 0;
    a2.forEach((e3, t3) => {
      let a3 = this.fr[t3] ?? 0, s3 = a3 ? l2 * a3 / (c2 || 1) : i2 ? e3.mw : e3.mh;
      i2 ? e3.arrange(u2, 0, s3, r2) : e3.arrange(0, u2, n2, s3), u2 += s3 + o2;
    });
  }
}, Q = null, Zr = /* @__PURE__ */ new WeakSet();
function Qr(e2) {
  let t2 = e2.tweens, n2 = e2.time, r2 = (e3) => {
    let t3 = e3;
    return !!t3 && (t3.repeat === -1 || t3.loop === -1 || t3.loop === true);
  };
  if (t2 && !Zr.has(t2)) {
    Zr.add(t2);
    let e3 = t2.add.bind(t2), n3 = t2.addCounter.bind(t2), i2 = (e4) => Q?.keep({ on: () => e4.isPlaying(), pause: () => e4.pause(), resume: () => e4.resume() });
    t2.add = ((t3) => {
      let n4 = e3(t3);
      return Q && r2(t3) && i2(n4), n4;
    }), t2.addCounter = ((e4) => {
      let t3 = n3(e4);
      return Q && r2(e4) && i2(t3), t3;
    });
  }
  if (n2 && !Zr.has(n2)) {
    Zr.add(n2);
    let e3 = n2.addEvent.bind(n2);
    n2.addEvent = ((t3) => {
      let n3 = e3(t3);
      return Q && r2(t3) && Q.keep({ on: () => !n3.paused && !n3.hasDispatched, pause: () => {
        n3.paused = true;
      }, resume: () => {
        n3.paused = false;
      } }), n3;
    });
  }
}
var $r = class {
  off = false;
  dirty = /* @__PURE__ */ new Set();
  loops = /* @__PURE__ */ new Set();
  held = /* @__PURE__ */ new Set();
  kids = /* @__PURE__ */ new Set();
  up;
  constructor(e2, t2 = Q) {
    this.up = t2, t2?.kids.add(this), Qr(e2);
  }
  get asleep() {
    return this.off || !!this.up?.asleep;
  }
  run(e2) {
    let t2 = Q;
    Q = this;
    try {
      return e2();
    } finally {
      Q = t2;
    }
  }
  keep(e2) {
    if (this.loops.size > 16) for (let e3 of this.loops) !e3.on() && !this.held.has(e3) && this.loops.delete(e3);
    this.loops.add(e2), this.asleep && this.hold();
  }
  later(e2) {
    this.dirty.add(e2);
  }
  forget(e2) {
    this.dirty.delete(e2);
  }
  sleep() {
    this.off || (this.off = true, this.hold());
  }
  wake() {
    this.off && (this.off = false, this.flush());
  }
  drop() {
    this.up?.kids.delete(this), this.dirty.clear(), this.loops.clear(), this.held.clear();
  }
  hold() {
    for (let e2 of this.loops) e2.on() && (e2.pause(), this.held.add(e2));
    for (let e2 of this.kids) e2.hold();
  }
  flush() {
    if (this.asleep) return;
    for (let e3 of this.held) e3.resume();
    this.held.clear();
    let e2 = [...this.dirty];
    this.dirty.clear();
    for (let t2 of e2) t2();
    for (let e3 of this.kids) e3.flush();
  }
};
function ei(e2, t2, n2) {
  let r2 = Q, i2 = () => {
    try {
      t2();
    } catch (e3) {
      if (n2) n2(e3);
      else throw e3;
    }
  };
  if (!r2) {
    e2.c.once(`destroy`, V(i2));
    return;
  }
  let a2 = false, o2 = () => {
  }, s2 = () => {
    a2 || (o2(), o2 = V(c2));
  }, c2 = () => {
    r2.asleep ? r2.later(s2) : r2.run(i2);
  };
  o2 = V(c2), e2.c.once(`destroy`, () => {
    a2 = true, o2(), r2.forget(s2);
  });
}
function ti(e2, n2, r2, i2) {
  let a2 = null;
  ei(e2, () => {
    let i3 = n2();
    if (i3 !== a2) {
      let n3 = a2 !== null;
      a2 = i3, t(() => {
        e2.clear(), r2(), n3 && Ze(e2);
      });
    }
  }, i2);
}
var ni = () => S ? 3 : D.touch ? 5 : 12;
function ri(e2, n2, r2, i2 = {}) {
  let a2 = /* @__PURE__ */ new Map(), o2 = i2.keep ?? ni(), s2 = (t2) => {
    e2.remove(t2.page), t2.nap.drop();
  }, c2 = null, l2 = w.locale, u2 = false;
  ei(e2, () => {
    let d2 = n2(), f2 = w.locale;
    f2 !== l2 && (l2 = f2, i2.relabel || t(() => {
      for (let e3 of a2.values()) s2(e3);
      a2.clear(), c2 = null;
    })), d2 !== c2 && t(() => {
      let t2 = c2 === null ? void 0 : a2.get(c2);
      t2 && (t2.pos = i2.sc?.pos ?? 0, t2.page.shown = false, t2.nap.sleep(), ii.get(t2.page)?.forEach((e3) => e3(false))), c2 = d2;
      let n3 = a2.get(d2);
      if (n3) {
        a2.delete(d2), a2.set(d2, n3), n3.page.shown = true, ii.get(n3.page)?.forEach((e3) => e3(true)), n3.nap.wake(), i2.sc?.restore(n3.pos);
        return;
      }
      let l3 = e2.add(new L(e2.root, { dir: e2.lay.dir ?? `col`, align: e2.lay.align ?? `stretch`, justify: e2.lay.justify, gap: e2.lay.gap, grow: 1 })), f3 = new $r(e2.scene);
      a2.set(d2, { page: l3, pos: 0, nap: f3 });
      for (let [e3, t3] of a2) {
        if (a2.size <= o2) break;
        e3 !== d2 && (a2.delete(e3), s2(t3));
      }
      f3.run(() => r2(l3, d2)), u2 && Ze(l3), u2 = true, i2.sc?.toStart();
    });
  }, i2.fail), e2.c.once(`destroy`, () => {
    for (let e3 of a2.values()) e3.nap.drop();
  });
}
var ii = /* @__PURE__ */ new WeakMap();
function ai(e2, t2, n2) {
  e2.foot.add(n2);
  let r2 = ii.get(t2) ?? [];
  return ii.set(t2, r2), r2.push((t3) => {
    n2.shown = t3, e2.syncFoot();
  }), t2.c.once(`destroy`, () => {
    e2.foot.c.active && (n2.c.active && e2.foot.remove(n2), e2.syncFoot());
  }), n2;
}
function oi(e2, t2) {
  e2.h > 0 ? t2() : e2.scene.events.once(`postupdate`, () => {
    e2.c.active && t2();
  });
}
var si = class extends L {
  current = null;
  pending = null;
  cancelPending() {
    this.pending &&= (this.remove(this.pending), null);
  }
  replace(e2, t2) {
    this.cancelPending();
    let n2 = this.add(new L(this.root, { abs: { x: 0, y: 0 }, dir: `col`, align: `stretch`, w: this.w, h: this.h }));
    this.pending = n2, n2.c.setVisible(!this.current);
    let r2 = () => {
      this.c.active && this.pending === n2 && (this.current && (this.remove(this.current), Ze(n2)), this.current = n2, this.pending = null, n2.c.setVisible(true));
    };
    try {
      let i2 = e2(n2);
      i2 ? i2.then(r2, (e3) => {
        this.c.active && this.pending === n2 && (this.remove(n2), this.pending = null, t2(e3));
      }) : r2();
    } catch (e3) {
      this.remove(n2), this.pending = null, t2(e3);
    }
  }
  arrange(e2, t2, n2, r2) {
    for (let e3 of this.kids) e3.lay.w = n2, e3.lay.h = r2, e3.measure();
    super.arrange(e2, t2, n2, r2);
  }
}, ci = (e2, t2) => e2.fs($e(t2)), li = (e2, t2) => e2 * Ue() / t2.k * Ve(), $ = (e2, t2) => t2 ? ze(t2, e2) ?? e2 * Ue() / t2.k * Ve() : e2 * ne() / te(), ui = (e2, t2) => e2.fs($e(t2, true)), di = class extends Vt {
  constructor(e2, t2, n2, r2, i2 = 24, a2) {
    let o2 = (D.narrow && !D.short ? 28 : 26) * nt() / e2.k;
    super(e2, { w: o2, h: o2, ...t2 }, n2, r2);
    let s2 = this.kids.find((e3) => e3 instanceof F);
    s2.setSkin(`mau-help-${Math.round(o2)}`, Yt), s2.kids[0].style({ px: ci(e2, o2 * 0.58), weight: 900, color: N.navy950 }), a2 && this.onTap(() => a2(this));
  }
}, fi = { gold: { on: { ...Ge.goldSoft, r: R.lg }, off: { ...Ge.white, r: R.lg }, ink: [N.ink900, N.navy800] }, ink: { on: { ...Ge.goldSoft, r: R.lg }, off: { ...Ge.white, r: R.lg }, ink: [N.ink900, N.navy800] }, ring: { on: { r: 10, fill: [[0, `#ffffff`], [1, `#eaedf3`]], border: [2, `#f0b23c`], drop: [[0, 7, `rgba(255, 186, 60, 0.55)`]] }, off: { r: 10, fill: [[0, `#ffffff`], [1, `#e6eef7`]], drop: [[1, 0, P(0.1)], [2, 3, P(0.14)]] }, ink: [N.ink900, N.ink900] }, soft: { on: { ...Ge.goldSoft, r: R.pill }, off: { ...Ge.white, r: R.pill }, ink: [N.navy950, N.navy900] } }, pi = { r: R.xl, fill: `rgba(255,255,255,0.6)`, border: [1.5, `rgba(255,255,255,0.9)`], drop: [[2, 8, P(0.18)]] };
function mi(e2, t2) {
  let n2 = D.narrow, r2 = D.short;
  return t2 === `lg` ? { lay: { h: r2 ? 28 : n2 ? 30 : 40, minW: r2 ? 70 : n2 ? 72 : 104, pad: [0, n2 || r2 ? 12 : 16] }, px: e2.fs(`lg`) } : t2 === `md` ? { lay: { shrink: 0, pad: n2 ? [5, 10] : [6, 16], minW: n2 ? 0 : 96, minH: D.touch ? It(e2, 28, 36) : 0 }, px: e2.fs(`sm`) } : { lay: { shrink: 0, h: r2 ? 24 : 26, pad: [0, n2 ? 9 : 12] }, px: e2.fs(r2 ? `sm` : `xs`) };
}
var hi = class extends F {
  pills = [];
  cur;
  look;
  joined = false;
  rr;
  constructor(e2, t2, n2, r2, i2, a2 = {}) {
    let o2 = a2.size ?? `md`, s2 = a2.look ?? `gold`;
    super(e2, a2.scroll || a2.wrap ? { dir: `col`, align: `stretch`, ...t2 } : { dir: `row`, align: `center`, gap: a2.track ? 4 : a2.joined ? 0 : 6, pad: a2.track ? 4 : 0, ...t2 }, a2.track ? `mau-pill-track` : a2.joined ? `mau-pill-join-${s2}` : ``, a2.track ? pi : a2.joined ? { ...fi[s2].off, r: R.pill } : null), this.cur = r2, this.look = s2, this.joined = !!a2.joined, this.rr = a2.r;
    let c2 = this;
    a2.scroll ? (this.tablist = true, c2 = this.add(new Mt(e2, { shrink: 1 }, { axis: `x`, bar: false, content: { dir: `row`, gap: 6, pad: [2, 2, 9, 2], align: `center` } })).content) : a2.wrap && (c2 = this.add(new pn(e2, {}, { gap: t2.gap ?? 6, rowGap: 16 * nt() / e2.k, size: `fit` })));
    let l2 = a2.fit, { lay: u2, px: d2 } = mi(e2, o2), f2 = l2?.px ?? d2, p2 = Math.max(f2, e2.fs(`sm`)), m2 = p2 / f2, h2 = Math.round((l2?.icon ?? f2 * 1.25) * Math.min(m2, 1.3)), g2 = Math.max(p2 / e2.k * 2.1, Wt(e2, `xs`)), _2 = p2 / e2.k * 0.5, v2 = Math.max(l2?.h ?? u2.h ?? 0, g2), y2 = Math.round(Math.min(Math.max(h2, v2 * 0.55), p2 / e2.k * 1.7)), b2 = l2 ? { ...u2, h: Math.max(l2.h, g2), minH: 0, ...l2.w && { minW: l2.w * Math.min(m2, 1.3) }, ...l2.pad !== void 0 && { pad: [0, Math.max(l2.pad * Math.min(m2, 1.2), _2)] }, ...l2.gap !== void 0 && { gap: l2.gap } } : { ...u2, ...u2.h === void 0 ? { minH: Math.max(u2.minH ?? 0, g2) } : { h: Math.max(u2.h, g2) } };
    for (let [t3, r3, o3] of n2) {
      a2.bar && this.pills.length && c2.add(new F(e2, { w: 1.5, h: Math.round(p2 / e2.k * 0.95), dx: 3, shrink: 0 }, `mau-pill-bar`, { r: 1, fill: fi[s2].ink[1] }));
      let n3 = c2.add(new F(e2, { dir: `row`, align: `center`, justify: `center`, gap: 4, ...b2 }, ``, null));
      o3 && n3.add(a2.iconNode?.(o3, y2) ?? new B(e2, y2, o3));
      let l3 = n3.add(new I(e2, {}, { px: p2, weight: 800, color: fi[s2].ink[1] }, r3));
      n3.tapMin = D.narrow ? 40 : 26, n3.onTap(() => {
        this.cur !== t3 && (this.value = t3, i2(t3));
      }), this.pills.push([t3, n3, l3]);
    }
    this.showSel(), a2.rule && this.add(new F(e2, { h: 1 }, `mau-pill-rule`, { r: 0, fill: N.sky300 }));
  }
  showSel() {
    let e2 = fi[this.look];
    for (let [t2, n2, r2] of this.pills) {
      let i2 = t2 === this.cur;
      this.joined ? n2.setSkin(i2 ? `mau-pill-${this.look}-on-pill` : ``, i2 ? { ...e2.on, r: R.pill } : null) : n2.setSkin(`mau-pill-${this.look}-${i2 ? `on` : `off`}${this.rr === void 0 ? `` : `-r${this.rr}`}`, this.rr === void 0 ? i2 ? e2.on : e2.off : { ...i2 ? e2.on : e2.off, r: this.rr }), r2.style({ color: e2.ink[+!i2] });
    }
  }
  get value() {
    return this.cur;
  }
  set value(e2) {
    e2 !== this.cur && (this.cur = e2, this.showSel());
  }
}, gi = { ...Ge.white, r: R.lg };
function _i(e2, t2, n2, r2 = {}, i2 = `md`, a2) {
  let o2 = D.narrow, s2 = D.short, c2 = i2 === `sm` || o2, l2 = new F(e2, { dir: `row`, align: `center`, gap: a2?.gap ?? (i2 === `sm` && !o2 ? 4 : 6), pad: a2?.pad ?? (c2 ? [3, 9, 3, 4] : [4, 14, 4, 6]), ...a2 && { h: a2.h }, ...r2 }, `mau-chip`, gi);
  return l2.add(new B(e2, a2?.icon ?? (s2 ? 18 : c2 ? 22 : 28), t2)), l2.add(new Tr(e2, { shrink: 1 }, { px: a2?.px ?? (o2 ? e2.fs(`sm`) : ci(e2, c2 ? 12.5 : 15)), weight: 700, color: N.ink900 }, n2, 1.3)), l2;
}
function vi(e2, t2, n2, r2, i2) {
  let a2 = e2.root, o2 = D.narrow, s2 = D.short, c2 = i2?.between ?? (o2 ? 6 : 10), l2 = e2.add(new pn(a2, {}, { width: r2, gap: c2, rowGap: i2?.rowGap ?? 8, align: `center` }));
  t2.slice(0, -1).forEach(([e3, t3]) => l2.add(_i(a2, e3, t3, {}, `md`, i2)));
  let u2 = t2.length ? l2.add(new L(a2, { dir: `row`, align: `center`, gap: c2 })) : l2, d2 = t2[t2.length - 1];
  return d2 && u2.add(_i(a2, d2[0], d2[1], {}, `md`, i2)), u2.add(new di(a2, {}, n2[0], n2[1], i2?.coin ?? (s2 ? 28 : o2 ? 30 : 34))), l2;
}
var yi = (e2, t2, n2) => new U(e2, { w: t2, h: t2, shrink: 0 }, (e3, t3, r2, i2) => {
  let a2 = e3.createLinearGradient(0, 0, r2, i2);
  a2.addColorStop(0, n2 ?? N.blue500), a2.addColorStop(1, n2 ?? Ye(N.blue500, 72, N.navy900)), e3.fillStyle = a2, e3.beginPath(), e3.moveTo(r2 / 2, 0), e3.lineTo(r2, i2 / 2), e3.lineTo(r2 / 2, i2), e3.lineTo(0, i2 / 2), e3.closePath(), e3.fill();
});
function bi(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = D.narrow, o2 = Ye(N.blue500, 72, N.navy900), s2 = r2?.pip ?? (n2 ? Math.round(n2 * 0.8) : 12), c2 = e2.add(new L(i2, { dir: `row`, align: `center`, gap: 7 }));
  return c2.add(yi(i2, s2)), c2.add(new I(i2, { shrink: 1 }, { px: r2?.px ?? (n2 ? ui(i2, n2) : a2 ? i2.fs(`lg`) : ci(i2, 19)), weight: 800, color: o2 }, t2)), c2.add(new U(i2, { grow: 1, h: 2, minW: 12 }, (e3, t3, n3, r3) => {
    let i3 = e3.createLinearGradient(0, 0, n3, 0);
    i3.addColorStop(0, N.sky400), i3.addColorStop(1, `rgba(181,195,223,0)`), e3.fillStyle = i3, e3.fillRect(0, 0, n3, r3);
  })), c2;
}
function xi(e2, t2, n2, r2 = D.narrow ? 14 : 20, i2 = 6, a2 = false) {
  let o2 = Math.max(1, Math.min(n2, i2));
  return new U(e2, { w: o2 * r2 + (o2 - 1) * 3, h: r2 }, (e3, n3, i3, s2) => {
    let c2 = s2 / 2;
    for (let i4 = 0; i4 < o2; i4++) {
      let o3 = c2 + i4 * (r2 + 3) * n3, s3 = i4 < t2, l2 = e3.createRadialGradient(o3 - c2 * 0.3, c2 * 0.65, c2 * 0.1, o3, c2, c2), [u2, d2, f2] = a2 ? [N.gold200, N.gold400, N.gold600] : [N.jade300, N.jade500, N.jade600];
      l2.addColorStop(0, s3 ? u2 : `#ffffff`), l2.addColorStop(0.65, s3 ? d2 : N.sky300), l2.addColorStop(1, s3 ? f2 : N.sky500), e3.fillStyle = l2, e3.beginPath(), e3.arc(o3, c2, c2 - 0.75 * n3, 0, Math.PI * 2), e3.fill(), e3.strokeStyle = s3 ? f2 : N.sky500, e3.lineWidth = 1.2 * n3, e3.stroke(), e3.fillStyle = `rgba(255,255,255,0.75)`, e3.beginPath(), e3.ellipse(o3 - c2 * 0.28, c2 * 0.5, c2 * 0.32, c2 * 0.2, -0.5, 0, Math.PI * 2), e3.fill();
    }
  });
}
function Si(...e2) {
  let t2 = (e3) => {
    e3 instanceof Ct ? e3.glass = true : (Sn(e3), e3.kids.forEach(t2));
  };
  e2.forEach(t2);
}
var Ci = `#f3d888`, wi = `#a38f55`, Ti = { key: `mau-gold-rect`, spec: { r: 8, lipCurve: true, inset: [[1, `rgba(255,240,170,0.9)`]], fill: [[0, `#feeb7f`], [0.5, `#ffc839`], [1, `#fcb01c`]], lip: [3, [[0, `#f09e1c`], [1, `#c07312`]]], drop: [[2, 3, P(0.16)]] } }, Ei = { r: 8, fill: `#ffffff`, border: [1, `#e4e9f1`], drop: [[1, 0, P(0.07)], [2, 7, P(0.09)]] }, Di = { r: 9, fill: [[0, `#ffffff`], [0.55, `#f5f9fc`], [1, `#e6eefa`]], border: [1.5, `#c9d2e2`], lip: [2, `#b8c1d1`], drop: [[2, 3, P(0.1)]] };
function Oi(e2, t2 = `plain`) {
  e2.setSkin(t2 === `sky` ? `mau-cost-sky` : `mau-cost`, t2 === `sky` ? Di : Ei), D.narrow || (e2.lay.pad = [4, 14, 4, 4]);
  let n2 = e2.kids.find((e3) => e3 instanceof Ct);
  return n2 && xn([n2], 1.5), e2;
}
var ki = { gold: [`#fff1a8`, `#f4c13c`, `#c98a14`, `#8a5a00`], silver: [`#ffffff`, `#d7deea`, `#a7b2c6`, `#6f7c95`], blue: [`#e9f3ff`, `#8fc0f4`, `#4d86d6`, `#2c4474`] }, Ai = { sky: [`#ffffff`, `#cfe2f8`], gold: [`#fff6d8`, `#ffd77a`], none: null }, ji = class extends L {
  o;
  disc;
  pic;
  lockN;
  pill;
  pillL;
  constructor(e2, t2, n2) {
    let r2 = n2.size;
    super(e2, { dir: `col`, align: `center`, gap: -Math.round(r2 * 0.16), shrink: 0, ...t2 }), this.o = n2;
    let i2 = this.add(new L(e2, { w: r2, h: r2, dir: `row`, align: `center`, justify: `center` }));
    this.disc = i2.add(new U(e2, { abs: { x: 0, y: 0 }, w: r2, h: r2 }, (e3, t3, n3) => this.draw(e3, t3, n3), Math.ceil(r2 * 0.25))), this.pic = n2.node ? i2.add(n2.node) : n2.icon ? i2.add(n2.glyph ? new Z(e2, n2.icon, Math.round(r2 * 0.62)) : new B(e2, Math.round(r2 * 0.62), n2.icon)) : null;
    let a2 = Math.round(r2 * 0.34);
    this.lockN = i2.add(new F(e2, { abs: { r: -3, y: -3 }, w: a2, h: a2, dir: `row`, align: `center`, justify: `center` }, `mau-medal-lock`, { r: R.pill, fill: N.navy800, border: [1.5, `#ffffff`] })), this.lockN.add(new B(e2, Math.round(a2 * 0.66), `padlock`, `#ffffff`, true)), this.pill = this.add(new F(e2, { dir: `row`, align: `center`, justify: `center`, pad: n2.labelPad ?? [1, 8] }, ``, null)), this.pillL = this.pill.add(new I(e2, {}, { px: n2.labelPx ?? e2.fs(D.narrow ? `xs` : `sm`), weight: 800, color: `#ffffff` }, ``)), this.set({});
  }
  set(e2) {
    this.o = { ...this.o, ...e2 };
    let { lock: t2, label: n2, labelOn: r2 } = this.o;
    return this.disc.update(JSON.stringify([this.o.ring, this.o.face, t2, this.o.done, this.o.sel])), this.pic && this.pic.c.setAlpha(t2 ? 0.5 : 1), this.lockN.shown = !!t2, this.pill.shown = !!n2, n2 && (this.pillL.text = n2, this.pill.setSkin(r2 ? `mau-medal-pill-on` : `mau-medal-pill`, r2 ? { r: R.pill, fill: [[0, N.gold200], [1, N.gold400]], border: [1.5, N.gold700] } : { r: R.pill, fill: N.navy800, border: [1.5, `rgba(255,255,255,0.85)`] }), this.pillL.style({ color: r2 ? N.ink900 : `#ffffff` })), this;
  }
  draw(e2, t2, n2) {
    let { ring: r2 = `gold`, face: i2 = `sky`, lock: a2, done: o2, sel: s2 } = this.o, c2 = n2 / 2, l2 = n2 * 0.09, [u2, d2, f2, p2] = ki[a2 ? `silver` : r2];
    if (s2) {
      let t3 = e2.createRadialGradient(c2, c2, c2 * 0.8, c2, c2, c2 * 1.25);
      t3.addColorStop(0, `rgba(255,214,90,0.75)`), t3.addColorStop(1, `rgba(255,214,90,0)`), e2.fillStyle = t3, e2.fillRect(-n2 * 0.25, -n2 * 0.25, n2 * 1.5, n2 * 1.5);
    }
    let m2 = e2.createLinearGradient(0, 0, 0, n2);
    m2.addColorStop(0, u2), m2.addColorStop(0.45, d2), m2.addColorStop(1, f2), e2.fillStyle = m2, e2.beginPath(), e2.arc(c2, c2, c2 - 0.75 * t2, 0, Math.PI * 2), e2.fill(), e2.strokeStyle = p2, e2.lineWidth = 1.5 * t2, e2.stroke();
    let h2 = Ai[a2 ? `sky` : i2];
    if (h2) {
      let n3 = e2.createRadialGradient(c2, c2 * 0.7, 0, c2, c2, c2 - l2);
      n3.addColorStop(0, h2[0]), n3.addColorStop(1, a2 ? `#c9d0dc` : h2[1]), e2.fillStyle = n3, e2.beginPath(), e2.arc(c2, c2, c2 - l2, 0, Math.PI * 2), e2.fill(), e2.strokeStyle = p2, e2.lineWidth = 1 * t2, e2.stroke();
    }
    if (e2.strokeStyle = `rgba(255,255,255,0.7)`, e2.lineWidth = 1.2 * t2, e2.beginPath(), e2.arc(c2, c2, c2 - 2.2 * t2, Math.PI * 1.1, Math.PI * 1.75), e2.stroke(), o2 && !a2) {
      let r3 = n2 * 0.3, i3 = n2 - r3 * 0.55, a3 = r3 * 0.55;
      e2.fillStyle = N.jade500, e2.strokeStyle = `#ffffff`, e2.lineWidth = 1.5 * t2, e2.beginPath(), e2.arc(i3, a3, r3 / 2, 0, Math.PI * 2), e2.fill(), e2.stroke(), e2.lineWidth = r3 * 0.14, e2.lineCap = `round`, e2.lineJoin = `round`, e2.beginPath(), e2.moveTo(i3 - r3 * 0.22, a3), e2.lineTo(i3 - r3 * 0.05, a3 + r3 * 0.17), e2.lineTo(i3 + r3 * 0.24, a3 - r3 * 0.16), e2.stroke();
    }
  }
};
function Mi(e2, t2) {
  let n2 = e2.root, r2 = D.narrow, i2 = r2 ? 40 : 48, a2 = t2.fit, o2 = e2.add(new L(n2, { dir: `row`, align: `center`, gap: a2?.gap ?? (r2 ? 8 : 10) })), s2 = typeof t2.lead == `string` ? o2.add(new ji(n2, {}, { size: i2, icon: t2.lead, glyph: t2.glyph })) : t2.lead ? o2.add(t2.lead) : null, c2 = o2.add(new L(n2, { dir: `col`, align: `stretch`, gap: 0, grow: 1, shrink: 1 })), l2 = t2.cap === void 0 ? null : c2.add(new Tr(n2, {}, { px: a2?.cap ?? n2.fs(r2 ? `xs` : `sm`), weight: 700, color: z.sub }, t2.cap, 1.25)), u2 = c2.add(new Tr(n2, {}, { px: a2?.name ?? n2.fs(D.short ? `x2` : `xl`), weight: 800, color: t2.color ?? z.title }, t2.name, 1.15)), d2 = t2.sub === void 0 ? null : c2.add(new Tr(n2, {}, { px: a2?.sub ?? n2.fs(r2 ? `xs` : `sm`), weight: a2?.subWeight ?? 500, color: z.sub }, t2.sub, 1.3));
  return t2.help && o2.add(new di(n2, { shrink: 0 }, t2.help[0], t2.help[1], a2?.coin)), { row: o2, lead: s2, cap: l2, name: u2, sub: d2 };
}
var Ni = { white: { r: R.pill, fill: [[0, `#ffffff`], [1, N.sky200]], border: [1.5, N.sky400], drop: [[2, 0, P(0.14)]] }, gold: { r: R.pill, fill: [[0, N.gold200], [0.55, N.gold300], [1, N.gold400]], border: [1.5, N.gold600], inset: [[1.5, `rgba(255,255,255,0.6)`]], drop: [[2, 0, P(0.16)]] }, cream: { r: R.pill, fill: [[0, `#fffbe6`], [0.6, `#f8eed6`], [1, `#f1dcb0`]], border: [2.5, `#d09a3c`], drop: [[2, 0, P(0.22)]] }, sq: { r: R.md, fill: [[0, `#ffffff`], [1, `#e9f0f9`]], border: [1.5, `#d3deec`], drop: [[2, 0, P(0.16)]] } }, Pi = class extends F {
  on = true;
  tone;
  constructor(e2, t2, n2, r2, i2 = {}) {
    let a2 = i2.size ?? (D.narrow ? 30 : 32), o2 = i2.tone === `sq` ? Math.round(a2 * (D.narrow ? 1.55 : 1.15)) : a2;
    super(e2, { w: o2, h: a2, shrink: 0, ...t2 }, ``, null), this.tone = i2.tone ?? `white`, this.add(new U(e2, { abs: { x: 0, y: 0 }, w: o2, h: a2 }, (e3, t3, r3, a3) => {
      if (i2.glyph === `block`) {
        let i3 = r3 / 2, o4 = a3 / 2, s3 = a3 * 0.36, c3 = a3 * 0.27, l2 = a3 * 0.11, u2 = a3 * 0.17, d2 = n2 === `left` ? -1 : 1;
        e3.beginPath(), e3.moveTo(i3 + d2 * s3, o4), e3.lineTo(i3 + d2 * (s3 - u2 * 1.9), o4 - c3), e3.lineTo(i3 + d2 * (s3 - u2 * 1.9), o4 - l2), e3.lineTo(i3 - d2 * s3, o4 - l2), e3.lineTo(i3 - d2 * s3, o4 + l2), e3.lineTo(i3 + d2 * (s3 - u2 * 1.9), o4 + l2), e3.lineTo(i3 + d2 * (s3 - u2 * 1.9), o4 + c3), e3.closePath();
        let f2 = e3.createLinearGradient(0, o4 - c3, 0, o4 + c3);
        f2.addColorStop(0, `#ffe680`), f2.addColorStop(1, N.gold500), e3.fillStyle = f2, e3.fill(), e3.lineJoin = `round`, e3.strokeStyle = N.gold800, e3.lineWidth = 1.4 * t3, e3.stroke();
        return;
      }
      let o3 = r3 / 2, s2 = r3 * 0.13, c2 = n2 === `left` ? 1 : -1;
      if (i2.glyph === `tri`) {
        let t4 = r3 * 0.2, n3 = -c2 * r3 * 0.03;
        e3.fillStyle = `#1c2c59`, e3.beginPath(), e3.moveTo(o3 + n3 - c2 * t4, o3), e3.lineTo(o3 + n3 + c2 * t4 * 0.75, o3 - t4), e3.lineTo(o3 + n3 + c2 * t4 * 0.75, o3 + t4), e3.closePath(), e3.fill();
        return;
      }
      e3.strokeStyle = this.tone === `gold` ? N.ink900 : N.navy800, e3.lineWidth = r3 * 0.12, e3.lineCap = `round`, e3.lineJoin = `round`, e3.beginPath(), e3.moveTo(o3 + s2 * c2 * 0.6, o3 - s2 * 1.3), e3.lineTo(o3 - s2 * c2 * 0.8, o3), e3.lineTo(o3 + s2 * c2 * 0.6, o3 + s2 * 1.3), e3.stroke();
    })), this.tapMin = D.narrow ? 40 : 30, this.onTap(() => {
      this.on && r2();
    }), this.look();
  }
  look() {
    this.setSkin(`mau-arrow-${this.tone}`, Ni[this.tone]), this.kids[0].update(this.tone), this.c.setAlpha(this.on ? 1 : 0.5), this.sound = this.on;
  }
  state(e2, t2 = this.tone) {
    (e2 !== this.on || t2 !== this.tone) && (this.on = e2, this.tone = t2, this.look());
  }
}, Fi = class extends L {
  prev;
  next;
  l;
  page = 1;
  pages = 1;
  sq;
  constructor(e2, t2, n2) {
    super(e2, { dir: `row`, align: `center`, gap: D.narrow ? 8 : 12, ...t2 });
    let r2 = n2.text ?? ((e3, t3) => `${e3}/${t3}`), i2 = this.sq = n2.look === `sq`, a2 = i2 ? { tone: `sq`, glyph: `block`, size: n2.size } : {};
    this.prev = this.add(new Pi(e2, {}, `left`, () => n2.turn(this.page - 1), a2));
    let o2 = { px: n2.px ?? e2.fs(D.narrow ? `md` : `lg`), weight: 800, color: i2 ? z.title : z.body }, s2 = i2 && D.narrow ? this.add(new F(e2, { pad: [2, 14] }, `mau-pager-pill`, Ni.sq)) : this;
    this.l = s2.add(new I(e2, {}, o2, ``)), this.next = this.add(new Pi(e2, {}, `right`, () => n2.turn(this.page + 1), a2)), this.fmt = r2, this.set(n2.page, n2.pages);
  }
  fmt;
  set(e2, t2) {
    this.page = e2, this.pages = Math.max(1, t2), this.l.text = this.fmt(e2, this.pages);
    let n2 = e2 > 1, r2 = e2 < this.pages;
    return this.sq ? (this.prev.state(n2), this.next.state(r2)) : (this.prev.state(n2, n2 ? `gold` : `white`), this.next.state(r2, r2 ? `gold` : `white`)), this;
  }
};
function Ii(e2, t2, n2, r2, i2, a2 = [0.5, 0.6]) {
  let o2 = t2.add(new L(e2, { w: n2, h: r2, shrink: 0 })), s2 = Math.round(r2 * 0.22);
  return o2.add(new hn(e2, { abs: { x: 0, y: 0 }, w: n2, h: r2 }, i2, { corners: [R.lg, R.lg, 0, 0], focus: a2 })), o2.add(new F(e2, { abs: { x: 0, y: r2 - s2 }, w: n2, h: s2 }, `kd-pop-fade`, { r: 0, fill: [[0, `rgba(255,255,255,0)`], [1, `#ffffff`]] })), o2;
}
function Li(e2, t2, n2, r2, i2 = ``) {
  let a2 = D.narrow, o2 = t2.add(new L(e2, { abs: { x: 0, y: 0 }, w: n2, dir: `col`, align: `start`, gap: 2, pad: [a2 ? 8 : 12, a2 ? 40 : 48, 0, 14] }));
  return o2.add(new H(e2, {}, mt(D.short ? Math.round(e2.fs(`x2`) * 1.1) : e2.fs(`x2`), `#ffffff`, a2 ? 4 : 5), 1.2, 1, r2)), o2.add(new H(e2, {}, mt(e2.fs(a2 ? `sm` : `md`), N.gold200, 3.5), 1.3, 1, i2));
}
function Ri(e2, t2, n2 = {}) {
  let r2 = t2 === `live` ? N.rose600 : t2 === `soon` ? N.sky700 : N.ink500, i2 = D.short || D.narrow, a2 = new F(e2, { dir: `row`, align: `center`, gap: 5, pad: [3, 12, 3, 10], shrink: 0, ...n2.lay }, `ev-seal-${t2}`, { r: R.pill, fill: r2, drop: [[2, 3, `rgba(20,30,60,0.25)`]] });
  return a2.add(new B(e2, n2.icon ?? (i2 ? 14 : 18), `hourglass`, `#ffffff`)), { seal: a2, text: a2.add(new I(e2, {}, { px: e2.fs(n2.fs ?? (i2 ? `xs` : `sm`)), weight: 700, color: `#ffffff` }, ``)) };
}
function zi(e2, t2) {
  let n2 = e2.root, r2 = D.narrow, i2 = t2.size === `lg`, a2 = e2.add(new L(n2, { dir: `col`, align: t2.align ?? `start`, gap: 0, shrink: 0 })), o2 = t2.top ? a2.add(new I(n2, {}, mt(r2 ? n2.fs(`xs`) : ci(n2, 15), `#ffffff`, 3.5), t2.top)) : null, s2 = a2.add(new L(n2, { dir: `row`, align: `center`, gap: 6 })), c2 = D.short ? n2.fs(i2 ? `x3` : `x2`) : n2.fs(i2 ? `x2` : `xl`);
  return t2.icon && s2.add(t2.glyph ? new Z(n2, t2.icon, Math.round(c2 * 1.05)) : new B(n2, Math.round(c2 * 0.95), t2.icon)), { col: a2, top: o2, value: s2.add(new I(n2, {}, { ...mt(c2, t2.color ?? `#ffffff`, r2 ? 4 : 5), weight: 900 }, t2.value)), cap: t2.cap ? a2.add(new I(n2, {}, mt(r2 ? n2.fs(`xs`) : ci(n2, 14), `#ffffff`, 3.5), t2.cap)) : null };
}
var Bi = (e2, t2) => new U(e2, { w: t2, h: t2, shrink: 0 }, (e3, t3, n2) => {
  let r2 = 2 * t3, i2 = e3.createLinearGradient(0, 0, 0, n2);
  i2.addColorStop(0, `#ff6b5e`), i2.addColorStop(1, `#d42d24`), e3.fillStyle = i2, e3.lineJoin = `round`, e3.strokeStyle = i2, e3.lineWidth = 3 * t3, e3.beginPath(), e3.moveTo(n2 / 2, r2 + n2 * 0.06), e3.lineTo(n2 - r2, n2 - r2 - n2 * 0.08), e3.lineTo(r2, n2 - r2 - n2 * 0.08), e3.closePath(), e3.fill(), e3.stroke(), e3.fillStyle = `#ffffff`, e3.beginPath(), e3.roundRect(n2 / 2 - n2 * 0.055, n2 * 0.34, n2 * 0.11, n2 * 0.3, n2 * 0.05), e3.fill(), e3.beginPath(), e3.arc(n2 / 2, n2 * 0.74, n2 * 0.065, 0, Math.PI * 2), e3.fill();
});
function Vi(e2, t2 = {}, n2 = {}) {
  let r2 = D.narrow, i2 = n2.px ?? (r2 ? e2.fs(`sm`) : ci(e2, 16)), a2 = new F(e2, { dir: `row`, align: `center`, gap: r2 ? 6 : 8, pad: r2 ? [5, 10, 5, 8] : [7, 16, 7, 12], ...t2 }, `mau-warn`, { r: R.lg, fill: [[0, `#ffffff`], [1, `#ffe4e2`]], border: [1.5, `#f2b3ad`], drop: [[2, 4, P(0.14)]] });
  a2.add(Bi(e2, Math.round(i2 * 1.45)));
  let o2 = a2.add(new H(e2, { shrink: 1 }, { px: i2, weight: 800, color: `#b3261e` }, 1.3, n2.lines ?? 2, ``));
  return n2.wrap && o2.setWrap(n2.wrap), { chip: a2, text: o2 };
}
function Hi(e2, t2, n2) {
  return new U(e2, { w: n2, h: n2, shrink: 0 }, (e3, n3, r2) => {
    let i2 = r2 / 2;
    if (!t2) {
      e3.fillStyle = `#ffffff`, e3.strokeStyle = `#b9c3d6`, e3.lineWidth = 2 * n3, e3.beginPath(), e3.arc(i2, i2, i2 - 1.5 * n3, 0, Math.PI * 2), e3.fill(), e3.stroke();
      return;
    }
    let a2 = e3.createRadialGradient(i2 * 0.7, i2 * 0.6, 0, i2, i2, i2);
    a2.addColorStop(0, `#fff3b8`), a2.addColorStop(0.55, `#f6c445`), a2.addColorStop(1, `#d4901a`), e3.fillStyle = a2, e3.beginPath(), e3.arc(i2, i2, i2 - 0.5 * n3, 0, Math.PI * 2), e3.fill(), e3.strokeStyle = `#ffffff`, e3.lineWidth = 2.6 * n3, e3.lineCap = `round`, e3.lineJoin = `round`, e3.beginPath(), e3.moveTo(r2 * 0.28, r2 * 0.52), e3.lineTo(r2 * 0.44, r2 * 0.68), e3.lineTo(r2 * 0.73, r2 * 0.36), e3.stroke();
  }, 1, () => `mau-coin|${t2}|${n2}`);
}
var Ui = class extends L {
  o;
  src;
  fix;
  used = 0;
  rowsH = [];
  constructor(e2, t2, n2) {
    super(e2, t2), this.o = { gap: 8, stretch: true, ...n2 };
  }
  set opts(e2) {
    Object.assign(this.o, e2), this.root.dirty();
  }
  colsAt(e2, t2) {
    let n2 = this.o.gap, r2 = this.o.cols, i2 = r2 === void 0 ? Math.max(1, Math.floor((e2 + n2) / ((this.o.min ?? 100) + n2))) : typeof r2 == `function` ? r2() : r2;
    return this.o.fit && t2 > 0 && (i2 = Math.min(i2, t2)), this.o.even && t2 > i2 && (i2 = Math.ceil(t2 / Math.ceil(t2 / i2))), Math.max(1, i2);
  }
  flow() {
    return this.kids.filter((e2) => e2.shown && !e2.lay.abs);
  }
  place(e2, t2) {
    let n2 = [], r2 = 0, i2 = 0;
    for (let a2 of e2) {
      let e3 = Math.min(t2, Math.max(1, this.o.span?.(a2) ?? 1));
      i2 + e3 > t2 && (r2++, i2 = 0), n2.push([r2, i2, e3]), i2 += e3, i2 >= t2 && (r2++, i2 = 0);
    }
    return n2;
  }
  intrinsic() {
    let e2 = this.o.width?.() ?? this.lay.w;
    e2 !== this.src && (this.src = e2, this.fix = void 0);
    let t2 = this.used = this.fix ?? e2 ?? (this.w || 400), n2 = this.flow(), r2 = this.colsAt(t2, n2.length), i2 = this.o.gap, a2 = this.o.rowGap ?? i2, o2 = (t2 - i2 * (r2 - 1)) / r2;
    this.rowsH = [], this.place(n2, r2).forEach(([e3, , t3], r3) => {
      let a3 = n2[r3];
      a3.lay.w = o2 * t3 + i2 * (t3 - 1), a3.measure(), this.rowsH[e3] = Math.max(this.rowsH[e3] ?? 0, a3.mh);
    });
    for (let e3 of this.kids) e3.shown && e3.lay.abs && e3.measure();
    return [t2, this.rowsH.reduce((e3, t3, n3) => e3 + t3 + (n3 ? a2 : 0), 0)];
  }
  arrange(e2, t2, n2, r2) {
    this.x = e2, this.y = t2, this.w = n2, this.h = r2;
    let i2 = this.k;
    this.c.setPosition(Math.round((e2 + (this.lay.dx ?? 0)) * i2), Math.round((t2 + (this.lay.dy ?? 0)) * i2)), Math.abs(n2 - this.used) > 0.5 && (this.fix = n2, mn(this));
    let a2 = this.flow(), o2 = this.colsAt(n2, a2.length), s2 = this.o.gap, c2 = this.o.rowGap ?? s2, l2 = (n2 - s2 * (o2 - 1)) / o2, u2 = [];
    this.rowsH.forEach((e3, t3) => {
      u2[t3] = t3 ? u2[t3 - 1] + this.rowsH[t3 - 1] + c2 : 0;
    }), this.place(a2, o2).forEach(([e3, t3, n3], r3) => {
      let i3 = a2[r3], o3 = this.rowsH[e3] ?? i3.mh;
      i3.arrange(t3 * (l2 + s2), u2[e3] ?? 0, l2 * n3 + s2 * (n3 - 1), this.o.stretch ? o3 : i3.mh);
    });
    for (let e3 of this.kids) if (e3.shown && e3.lay.abs) {
      let t3 = e3.lay.abs;
      e3.arrange(t3.x ?? (t3.r === void 0 ? 0 : n2 - t3.r - e3.mw), t3.y ?? (t3.b === void 0 ? 0 : r2 - t3.b - e3.mh), e3.mw, e3.mh);
    }
    this.paint();
  }
  get rows() {
    return this.rowsH.length;
  }
}, Wi = class extends pn {
  constructor(e2, t2, n2 = {}) {
    super(e2, t2, { gap: n2.gap ?? 4, rowGap: n2.rowGap ?? n2.gap ?? 4, width: n2.width, justify: n2.justify, align: n2.align, size: `shrink` });
  }
}, Gi = (e2) => {
  let t2 = `quality/stage-${e2}`;
  return b(t2) ? y(t2) : ``;
}, Ki = (e2) => {
  let t2 = `quality/shelf-${e2}`;
  return b(t2) ? y(t2) : Gi(e2);
}, qi = (e2, t2, n2) => {
  e2.fillStyle = N.sky100, e2.fillRect(0, 0, t2, n2);
}, Ji = class extends U {
  pic = null;
  url = ``;
  constructor(e2, t2, n2 = {}) {
    super(e2, t2, (e3, t3, r2, i2) => {
      if (n2.r) {
        let a3 = Math.min(n2.r * t3, r2 / 2, i2 / 2), o2 = n2.flat, s2 = o2 === `top` ? [0, 0, a3, a3] : o2 === `bottom` ? [a3, a3, 0, 0] : o2 === `right` ? [a3, 0, 0, a3] : [a3, a3, a3, a3];
        e3.beginPath(), e3.roundRect(0, 0, r2, i2, s2), e3.clip();
      }
      (n2.under ?? qi)(e3, r2, i2, t3);
      let a2 = this.pic;
      a2 && se(e3, a2, r2, i2, n2.focus ?? [0.5, 0.62]), n2.over?.(e3, r2, i2, t3);
    }, 0, () => (n2.under || n2.over) && n2.key === void 0 ? `` : `stage|${n2.key ?? ``}|${this.url}|${+!!this.pic}|${n2.r ?? 0}|${n2.flat ?? ``}|${n2.focus ?? ``}`), this.src(n2.url ?? ``), this.haloSiblings = !!n2.over;
  }
  src(e2) {
    return e2 === this.url ? this : (this.url = e2, this.pic = e2 ? pt(e2) : null, this.blank = !!e2 && !this.pic, this.pic ? (this.update(`${e2}|1`), this) : (this.update(`${e2}|0`), e2 && oe(e2).then((t2) => {
      this.url === e2 && this.c.active && (this.pic = t2, this.blank = false, this.update(`${e2}|1`));
    }), this));
  }
}, Yi = class extends L {
  l;
  bar;
  constructor(e2, t2, n2) {
    super(e2, { dir: `row` });
    let r2 = n2 ?? { px: e2.fs(`xs`), weight: 500, color: N.ink700 };
    this.l = this.add(new H(e2, {}, r2, n2 ? 1.2 : 1.45, 0, t2)), this.bar = this.add(new F(e2, { abs: { x: 0, y: 0 }, h: n2 ? 1.5 : 1 }, n2 ? `tbc-strike-${r2.color}` : `tbc-strike-in`, { r: 0, fill: r2.color }));
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = this.l, a2 = this.bar.lay.h ?? 1;
    this.bar.lay.w = i2.w, this.bar.measure(), this.bar.arrange(i2.x, Math.round(r2 / 2), i2.w, a2);
  }
}, Xi = class extends F {
  tx;
  constructor(e2, t2, n2, r2) {
    super(e2, { dir: `row`, align: `center`, pad: [1, 8], ...t2 }, `tagflag-${n2}`, n2 === `gold` ? { r: R.sm, fill: [[0, N.gold200], [0.6, N.gold400], [1, N.gold500]], drop: [[2, 0, P(0.25)]] } : { r: R.sm, fill: [[0, N.rose500], [1, N.rose700]], drop: [[2, 0, P(0.25)]] }), this.tx = this.add(new H(e2, {}, { px: e2.fs(`xs`), weight: 800, color: n2 === `gold` ? N.gold900 : `#ffffff` }, 1.5, 0, r2));
  }
}, Zi = { blue: { r: R.pill, inset: [[2, `#ffffff`]], radial: { cx: 0.5, cy: 0.32, stops: [[0, `#ffffff`], [1, Ye(N.sky300, 82, `#ffffff`)]] }, drop: [[3, 0, P(0.3)]] }, gold: { r: R.pill, inset: [[2, `#ffffff`]], radial: { cx: 0.5, cy: 0.32, stops: [[0, N.gold100], [1, Ye(N.gold400, 79, N.gold100)]] }, drop: [[3, 0, `rgba(120,80,0,0.35)`]] }, navy: { r: R.pill, inset: [[2, `#ffffff`]], radial: { cx: 0.5, cy: 0.32, stops: [[0, N.navy400], [1, Ye(N.navy900, 74, N.navy400)]] }, drop: [[3, 0, P(0.3)]] } }, Qi = class extends L {
  icon;
  num;
  numL;
  constructor(e2, t2, n2) {
    let r2 = n2.size, i2 = n2.tone ?? `blue`, a2 = n2.iconSize ?? dt(r2 * 0.55);
    super(e2, { w: r2, h: r2, dir: `row`, align: `center`, justify: `center`, shrink: 0, ...t2 }), this.add(new F(e2, { abs: { x: -1, y: -1 }, w: r2 + 2, h: r2 + 2 }, `medal-${i2}`, Zi[i2])), this.icon = this.add(n2.glyph ? new Z(e2, n2.icon ?? ``, a2) : new B(e2, a2, n2.icon ?? ``, n2.color ?? (i2 === `navy` ? `#ffffff` : void 0))), this.num = this.add(new F(e2, { abs: { r: -6, b: -4 }, minW: 22, h: 20, pad: [0, 5], dir: `row`, align: `center`, justify: `center` }, `medal-num`, { r: R.pill, border: [2, `#ffffff`], inset: [[1, N.gold700]], fill: [[0, N.gold200], [1, N.gold500]] })), this.numL = this.num.add(new I(e2, {}, { px: e2.fs(`xs`), weight: 800, color: N.gold900 }, ``)), this.badge = n2.badge;
  }
  set badge(e2) {
    let t2 = e2 !== void 0 && e2 !== ``;
    this.num.shown = t2, t2 && (this.numL.text = String(e2));
  }
}, $i = null, ea = class extends U {
  text;
  xs;
  constructor(e2, t2, n2, r2 = `sm`) {
    super(e2, t2, (e3, t3, n3, r3) => {
      let i2 = this.root.fs(`xs`), a2 = 2 * t3, o2 = (this.xs ? -8 : -6) * Math.PI / 180;
      e3.translate(n3 / 2, r3 / 2), e3.rotate(o2), e3.translate(-n3 / 2, -r3 / 2), e3.beginPath(), e3.roundRect(a2 / 2, a2 / 2, n3 - a2, r3 - a2, R.md * t3), e3.fillStyle = `rgba(255,255,255,0.85)`, e3.fill(), e3.lineWidth = a2, e3.strokeStyle = N.rose600, e3.stroke(), e3.fillStyle = N.rose600, e3.font = `800 ${i2}px ${Ie}`, e3.textAlign = `center`, e3.textBaseline = `middle`, e3.fillText(this.text, n3 / 2, r3 / 2 + i2 * 0.05);
    }, 4), this.text = n2, this.xs = r2 === `xs`, this.update(n2);
  }
  intrinsic() {
    return $i ??= document.createElement(`canvas`).getContext(`2d`), $i.font = `800 ${this.root.fs(`xs`)}px ${Ie}`, [$i.measureText(this.text).width / this.k + (this.xs ? 12 : 16) + 4, this.xs ? 24 : 26];
  }
}, ta = class extends L {
  constructor(e2, t2, n2 = {}) {
    super(e2, { dir: `row`, align: `center`, gap: D.narrow ? 8 : 16, shrink: 0, ...t2 });
    let r2 = this.add(new yr(e2, {}, { flat: !n2.named, glyph: K.ngoc, label: T(`ui.money.ngoc`), amount: 0, tip: [T(`ui.money.ngoc`), T(`ui.money.ngocTip`)] }));
    n2.plus && (r2.tail.add(new G(e2, {}, { size: D.row, variant: `primary`, text: `+`, ...typeof n2.plus == `object` ? n2.plus : {} }, () => ue(`topup`, true))).tapMin = 26);
    let i2 = n2.khoa === false ? null : this.add(new yr(e2, {}, { flat: !n2.named, glyph: K.khoa, label: T(`ui.money.khoa`), amount: 0, tip: [T(`ui.money.khoa`), T(`ui.money.khoaTip`)] })), a2 = n2.phieu ? this.add(new yr(e2, {}, { flat: !n2.named, glyph: K.phieu, label: T(`ui.money.phieu`), amount: 0 })) : null;
    for (let e3 of [r2, i2, a2]) e3 && n2.numPx && e3.numPx(n2.numPx), e3 && n2.gapIn !== void 0 && (e3.lay.gap = n2.gapIn);
    let o2 = V(() => {
      let e3 = ve.wallet, t3 = !ve.walletLoaded;
      r2.set({ amount: e3.ngoc, label: T(`ui.money.ngoc`), tip: [T(`ui.money.ngoc`), T(`ui.money.ngocTip`)], wait: t3 }), i2?.set({ amount: e3.khoa, label: T(`ui.money.khoa`), tip: [T(`ui.money.khoa`), T(`ui.money.khoaTip`)], wait: t3 }), a2?.set({ amount: e3.phieu ?? 0, label: T(`ui.money.phieu`), wait: t3 });
    });
    this.c.once(q.GameObjects.Events.DESTROY, o2);
  }
};
function na(e2, t2, n2, r2 = z.sub, i2 = {}) {
  let a2 = new H(e2, {}, { px: i2.px ?? e2.fs(`xs`), weight: i2.weight ?? 500, color: r2 }, 1.45, i2.max ?? 0, n2);
  return a2.setWrap(t2), a2;
}
var ra = class extends L {
  step;
  constructor(e2, t2, n2, r2) {
    if (super(e2, { dir: `row`, align: `center`, justify: n2.bare ? `center` : `between`, gap: 8 }), n2.bare) {
      this.step = this.add(new an(e2, {}, { value: n2.value, min: 1, max: n2.max, maxWhy: n2.maxWhy }, r2));
      return;
    }
    let i2 = this.add(Ta(e2, T(`ui.kit.qty`))), a2 = this.add(new L(e2, { dir: `row`, align: `center`, justify: `end`, grow: 1, shrink: 1 }));
    this.step = a2.add(new an(e2, {}, { value: n2.value, min: 1, max: n2.max, showMax: true, maxWhy: n2.maxWhy }, r2)), i2.measure(), this.step.measure();
    let o2 = i2.mw + 8 + this.step.mw;
    o2 > t2 && (this.lay.gap = 4, o2 = i2.mw + 4 + this.step.mw), o2 > t2 && (this.lay.dir = `col`, this.lay.align = `stretch`, this.lay.justify = `start`, this.lay.gap = 6);
  }
  get value() {
    return this.step.value;
  }
  set value(e2) {
    this.step.value = e2;
  }
}, ia = () => D.narrow ? 70 : 64, aa = { r: R.pill, border: [2.5, `#d5dbe7`], fill: [[0, `#ffffff`], [1, `#eceff8`]], drop: [[1, 0, P(0.08)], [2, 6, P(0.12)]] }, oa = `ui/paper-cloud`, sa = () => D.narrow ? `xl` : `lg`;
function ca(e2, t2) {
  let n2 = new L(e2, { dir: `row`, align: `center`, justify: `center`, gap: 8, pad: [4, 0, 0, 0] }), r2 = (t3) => {
    b(oa) && n2.add(new Je(e2, { w: 30, h: 19, shrink: 0 }).src(`ui:${oa}`, y(oa))).img.setFlipX(t3).setAlpha(0.7);
  };
  return r2(true), n2.add(new I(e2, { shrink: 1 }, { px: e2.fs(sa()), weight: 700, color: z.body }, t2)), r2(false), n2;
}
var la = class extends L {
  constructor(e2, t2, n2) {
    super(e2, { dir: `col`, align: `stretch`, gap: 6, ...t2 });
    let r2 = n2.have < n2.need, i2 = this.add(new L(e2, { dir: `row`, align: `center`, gap: 10, pad: [2, 2] }));
    n2.item ? i2.add(new fn(e2, { shrink: 0 }, { size: 32, compare: false, still: true })).item = { uid: `cost-${n2.item}`, id: n2.item, qty: 1 } : i2.add(new Z(e2, n2.cur ? K[n2.cur] : n2.glyph ?? ``, 28));
    let a2 = e2.fs(sa()), o2 = n2.label ?? (n2.item ? me.item(n2.item) : bn(n2.cur ?? `linhThach`));
    i2.add(new I(e2, { grow: 1, shrink: 1 }, { px: a2, weight: 700, color: z.title }, o2));
    let s2 = i2.add(new L(e2, { dir: `row`, align: `center`, gap: 4, shrink: 0 }));
    if (s2.add(new I(e2, {}, { px: a2, weight: 800, color: Qe(n2.have, n2.need) }, _n(n2.have))), s2.add(new I(e2, {}, { px: a2, weight: 600, color: z.sub }, `/ ${_n(n2.need)}`)), !r2) return;
    let c2 = n2.go ? null : n2.cur === `linhThach` ? en() : n2.item ? tn(n2.item) : null;
    if (!c2) {
      n2.go && i2.onTap(() => n2.go(this));
      return;
    }
    let l2 = this.add(new L(e2, { dir: `row`, align: `center`, justify: `center`, gap: 6 }));
    l2.add(new F(e2, { w: 18, h: 18, shrink: 0, dir: `row`, align: `center`, justify: `center` }, `lack-dot`, { r: R.pill, fill: N.danger })).add(new I(e2, {}, { px: e2.fs(`xs`), weight: 900, color: `#ffffff` }, `!`)), l2.add(na(e2, zt(e2.scene, 300) - 28 - 24, T(`ui.why.need`, { item: o2, n: E(n2.need), have: E(n2.have) }), z.down, { px: e2.fs(`lg`), weight: 700 })), this.add(_a(e2, c2));
  }
}, ua = { r: R.pill, border: [1, `#dbe2ec`], fill: [[0, `#ffffff`], [1, `#eef2f8`]], drop: [[1, 0, P(0.07)], [2, 6, P(0.1)]] }, da = class extends F {
  constructor(e2, t2, n2) {
    super(e2, { dir: `row`, align: `center`, justify: `center`, gap: 6, pad: [5, 10, 5, 8], ...t2 }, `cost-chip`, ua);
    let r2 = n2.have < n2.need;
    n2.item ? this.add(new fn(e2, { shrink: 0 }, { size: 32, compare: false, still: true })).item = { uid: `cost-${n2.item}`, id: n2.item, qty: 1 } : this.add(new Z(e2, n2.cur ? K[n2.cur] : n2.glyph ?? ``, 30));
    let i2 = e2.fs(sa());
    if (this.add(new I(e2, { shrink: 0 }, { px: i2, weight: 800, color: Qe(n2.have, n2.need) }, _n(n2.have))), this.add(new I(e2, { shrink: 0 }, { px: i2, weight: 600, color: z.sub }, `/ ${_n(n2.need)}`)), !r2) return;
    let a2 = n2.go ?? (n2.cur === `linhThach` ? () => wa(this.scene, W(this), n2.have, n2.need) : n2.item ? () => Sa(this.scene, this, n2.item, n2.need - n2.have) : void 0);
    a2 && this.onTap(() => a2(this));
  }
};
function fa(e2, t2, n2, r2, i2, a2) {
  let o2 = e2.add(new L(t2, { dir: `row`, align: `center`, gap: 12, pad: [0, 22, 2, 0] })), s2 = r2.size ?? (D.narrow ? 56 : 48), c2 = r2.item ? o2.add(new fn(t2, {}, { size: s2, compare: true, noPin: r2.noPin })) : null, l2 = r2.medal ? $(D.narrow ? 60 : 82) : ia();
  c2 ? c2.item = r2.item : r2.icon && r2.medal ? o2.add(new ji(t2, { shrink: 0 }, { size: l2, icon: r2.icon, glyph: true })) : r2.icon && o2.add(new F(t2, { w: l2, h: l2, shrink: 0, dir: `row`, align: `center`, justify: `center` }, `ask-disc`, aa)).add(new Z(t2, r2.icon, Math.round(l2 * 0.72)));
  let u2 = o2.add(new L(t2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1 })), d2 = n2 - 22 - (c2 ? s2 * it() + 12 : r2.icon ? l2 + 12 : 0), f2 = u2.add(new H(t2, {}, { px: a2 ?? t2.fs(D.short ? `x3` : `xl`), weight: 800, color: z.title }, 1.25, 0, i2));
  return Zt(f2, d2), { head: o2, col: u2, cell: c2, title: f2, tw: d2 };
}
var pa = class extends pn {
  add(e2) {
    let t2 = D.narrow && !D.short;
    return e2 instanceof G && (e2.variant === `primary` && e2.set({ variant: `gold` }), D.short ? e2.set({ size: D.ctl }) : (e2.set({ size: `lg` }), e2.label.style({ px: e2.root.fs(sa()) }), e2.lay.minW = Math.max(e2.lay.minW ?? 0, t2 ? 108 : 104))), super.add(e2);
  }
}, ma = class extends vr {
  have;
  amount;
  haveL;
  constructor(e2, t2, n2) {
    super(e2, {}, { ...n2, have: void 0, size: `lg`, ink: n2.have !== void 0 && n2.have < n2.amount ? z.sub : void 0 }), this.haveL = t2, this.have = n2.have, this.amount = n2.amount, this.sync();
  }
  set(e2) {
    `have` in e2 && (this.have = e2.have), e2.amount !== void 0 && (this.amount = e2.amount);
    let t2 = this.have !== void 0 && this.have < this.amount;
    super.set({ ...e2, have: void 0, ink: t2 ? z.sub : void 0 }), this.sync();
  }
  sync() {
    let e2 = this.have !== void 0 && this.have < this.amount;
    this.haveL.shown = e2, e2 && (this.haveL.text = `${E(this.have)} /`);
  }
};
function ha(e2, t2, n2, r2, i2, a2 = false) {
  let o2 = D.short, s2 = o2 && !a2;
  e2.parent instanceof F && (e2.parent.cloudIf = () => D.narrow && !D.short);
  let c2 = e2.add(new L(t2, { dir: s2 ? `row` : `col`, align: s2 ? `center` : `stretch`, gap: s2 ? 8 : 4, grow: 1 })), l2 = null;
  if (n2) {
    let e3 = c2.add(new L(t2, { dir: `row`, align: `center`, gap: 6, pad: [2, 0], ...s2 ? { grow: 1, shrink: 1, w: 0 } : {} }));
    e3.add(new I(t2, { shrink: 0 }, { px: t2.fs(sa()), weight: 700, color: z.sub }, T(`ui.kit.total`))), e3.add(new L(t2, { grow: 1 }));
    let r3 = e3.add(new H(t2, { shrink: 0 }, { px: t2.fs(`xl`), weight: 700, color: z.down }, 1));
    l2 = e3.add(new ma(t2, r3, n2));
  } else s2 && c2.add(new L(t2, { grow: 1 }));
  let u2 = c2.add(new pa(t2, { ...n2 || o2 ? {} : { grow: 1 } }, { gap: 10, rowGap: 8, justify: D.narrow && !o2 ? `center` : `end`, size: `shrink` }));
  return r2 && u2.add(new G(t2, {}, { size: D.ctl, variant: `line`, text: T(`ui.kit.cancel`), ...i2 && { icon: i2 } }, r2)), { acts: u2, sum: l2 };
}
function ga(e2, t2) {
  let n2 = (e3) => () => {
    xt(), e3();
  }, r2 = new Set((t2.go ?? []).map((e3) => e3.icon)), i2 = t2.item && $t(t2.item) ? t2.item : ``, a2 = i2 ? [{ icon: `treasure-pavilion`, title: `${T(`ui.kit.quickBuy`)} · ${T(`ui.win.treasure`)}`, run: (n3) => Ca(e2.scene, W(n3), i2, t2.short) }] : [], o2 = (e3) => !i2 || e3 !== `treasure-pavilion`;
  for (let e3 of t2.go ?? []) o2(e3.icon) && a2.push({ icon: e3.icon, title: e3.label, run: n2(e3.run) });
  for (let e3 of t2.src) {
    if (!o2(e3.icon)) continue;
    let t3 = r2.has(e3.icon) ? void 0 : e3.run;
    a2.push({ icon: e3.icon, title: e3.text, run: t3 ? n2(t3) : void 0 });
  }
  return a2;
}
function _a(e2, t2, n2 = [], r2) {
  let i2 = new L(e2, { dir: `col`, align: `stretch`, gap: 6 }), a2 = (r2 ?? zt(e2.scene, 300) - 28) - 26 - 12 - 12 - 24;
  for (let r3 of ga(e2, t2)) {
    if (n2.includes(r3.title)) continue;
    let t3 = i2.add(new F(e2, { dir: `row`, align: `center`, gap: 10, pad: r3.run ? [7, 12] : [2, 4], minH: r3.run ? 40 : 0 }, r3.run ? `way` : ``, r3.run ? Ke(R.md, Re) : null));
    r3.icon && t3.add(new B(e2, 26, r3.icon));
    let o2 = r3.run ? dr(r3.title) : r3.title;
    if (t3.add(new H(e2, { grow: 1, shrink: 1 }, { px: e2.fs(sa()), weight: r3.run ? 700 : 500, color: r3.run ? z.link : z.body }, 1.3, 0, o2)).setWrap(a2), r3.run) {
      let n3 = r3.run;
      t3.add(new Gt(e2, { w: 12, h: 12, shrink: 0 }, Rt(e2.scene, Ye(N.sky700, 70, N.navy800), e2.k))), t3.onTap(() => n3(t3), o2 === r3.title ? void 0 : () => yt(e2.scene, W(t3), o2, r3.title));
    }
  }
  return i2;
}
function va(e2, t2, n2 = 2, r2 = {}, i2) {
  let a2 = new L(e2, { dir: `row`, align: `center`, gap: 4, ...r2 });
  for (let r3 of ga(e2, t2).filter((e3) => e3.run).slice(0, n2)) {
    let t3 = dr(r3.title), n3 = r3.run;
    if (i2) {
      let o3 = a2.add(new G(e2, { shrink: 0 }, { variant: `line`, text: t3, tip: t3 === r3.title ? void 0 : r3.title, ...i2 }, () => n3(o3)));
      continue;
    }
    let o2 = a2.add(new Kt(e2, { shrink: 0 }, { text: t3, icon: r3.icon, size: `sm` }, () => n3(o2)));
    t3 !== r3.title && o2.onTap(() => n3(o2), () => yt(e2.scene, W(o2), t3, r3.title));
  }
  return a2;
}
function ya(e2, t2, n2) {
  let r2 = e2.scene, i2 = W(e2);
  Lt(r2, i2, (e3, i3, a2) => {
    e3.lay.gap = 8, e3.add(new L(a2, { pad: [0, 22, 0, 0] })).add(na(a2, zt(r2, 300) - 28 - 22, t2, z.title, { px: a2.fs(`lg`), weight: 800 })), e3.add(_a(a2, n2));
  }, { width: 300, place: `side`, over: St(r2, i2) });
}
var ba = (e2) => e2.charAt(0).toLocaleLowerCase() + e2.slice(1);
function xa(e2, t2, n2) {
  let r2 = n2.price === void 0 || n2.onlack ? void 0 : n2.cur ?? (n2.glyph || n2.label ? void 0 : `linhThach`);
  r2 === `linhThach` ? n2.lackSrc || (n2 = { ...n2, lackSrc: en() }) : r2 === `ltThuong` ? n2.lackSrc || (n2 = { ...n2, lackSrc: nn() }) : r2 && (n2 = { ...n2, lackLabel: n2.lackLabel ?? T(r2 === `khoa` ? `ui.win.welfare` : `ui.liveops.topup`), onlack: () => {
    xt(), ue(r2 === `khoa` ? `welfare` : `topup`, true);
  } });
  let i2 = (n2.cur === `ngoc` || n2.cur === `khoa` || n2.cur === `phieu`) && n2.price !== void 0 && !ve.walletLoaded;
  i2 && (n2 = { ...n2, blocked: true, why: T(`ui.kit.loading`) });
  let a2 = Math.max(1, n2.qty ?? 1), o2 = n2.max ?? 1, s2 = n2.r2 ? n2.r2.zoom ?? Pt() : 1;
  return Lt(e2, t2, (t3, r3, c2) => {
    let l2 = Ft(e2, n2.width ?? 300, s2) - 28;
    t3.lay.gap = 8;
    let u2 = n2.r2 && !D.short ? n2.r2 : void 0, { col: d2, cell: f2, tw: p2 } = fa(t3, c2, l2, { item: n2.inst ?? (n2.item ? { uid: `confirm-${n2.item}`, id: n2.item, qty: a2 } : void 0), icon: n2.icon, ...u2 && { size: $(u2.head ?? (D.narrow ? 60 : 72)) } }, n2.title);
    if (u2?.sub && u2.subLite) {
      let [e3, t4] = u2.sub(), n3 = c2.fs(D.narrow ? `xs` : `sm`);
      gt(d2.add(new I(c2, {}, { px: n3, weight: 500, color: t4 }, e3)), n3, p2, 0.8);
    } else if (u2?.sub) {
      let [e3, t4] = u2.sub();
      d2.add(new H(c2, {}, { px: c2.fs(D.narrow ? `md` : `lg`), weight: 800, color: t4 }, 1.25, 2, e3)).setWrap(p2);
    }
    if (u2?.qtyHead && f2?.parent) {
      let e3 = f2.parent, t4 = e3.add(new F(c2, { w: 1.5, h: $(D.narrow ? 46 : 58), shrink: 0 }, `ask-vsep`, { r: 1, fill: `#dcdee5` }));
      e3.kids.splice(e3.kids.indexOf(t4), 1), e3.kids.splice(e3.kids.indexOf(f2) + 1, 0, t4);
    }
    let m2 = (n2.wide ? t3 : d2).add(new L(c2, { dir: `col`, align: `stretch`, gap: 4 })), h2 = () => n2.price !== void 0 && n2.have !== void 0 && Math.floor(n2.have / Math.max(1, n2.price)) === o2 ? T(`ui.kit.maxMoney`, { n: o2 }) : T(`ui.kit.maxCap`, { n: o2 });
    (o2 > 1 || n2.stepper) && (u2?.qtyHead ? d2.add(new L(c2, { dir: `row`, align: `center` })).add(new an(c2, {}, { value: a2, min: 1, max: o2, showMax: true, maxWhy: h2 }, (e3) => {
      a2 = e3, n2.onqty?.(e3), j2();
    })) : t3.add(new ra(c2, l2, { value: a2, max: o2, maxWhy: h2, bare: n2.bareQty }, (e3) => {
      a2 = e3, n2.onqty?.(e3), j2();
    })));
    let g2 = n2.below ? t3.add(new L(c2, { dir: `col`, align: `stretch`, gap: 4 })) : null, _2 = t3.add(new L(c2, { dir: `col`, align: `stretch`, gap: 3 })), { acts: v2, sum: y2 } = ha(r3, c2, n2.price !== void 0 && !u2?.okPrice && !u2?.okInline ? { amount: n2.price, cur: n2.cur, glyph: n2.glyph, label: n2.label, have: n2.have } : void 0, u2?.cancel === false ? null : () => Et(c2), n2.icons ? `ui/ic-cancel` : void 0, n2.stackTotal), b2 = null, x2 = v2.add(new G(c2, {}, { size: D.ctl, variant: n2.danger ? `danger` : `gold`, text: n2.confirmLabel ?? T(`ui.kit.confirm`) }, () => {
      b2?.run ? b2.run(x2) : k2() && n2.onlack && !n2.blocked ? n2.onlack() : n2.onconfirm(a2);
    })), S2 = null, C2 = null, w2 = 0;
    if (u2 && (u2.okPrice || u2.okInline || u2.parts || u2.cancel === false)) {
      v2.lay.grow = 1, v2.lay.justify = `center`;
      let e3 = $(u2.okPrice || u2.parts ? D.narrow ? 46 : 54 : D.narrow ? 36 : 44);
      if (w2 = u2.cancel === false ? Math.round(l2 * (u2.okW ?? 1)) : Math.round(l2 * (u2.okW ?? 0.6)), x2.set({ dims: { h: e3, minW: w2 } }), u2.parts) {
        let t4 = u2.cancel === false ? l2 : Math.round(l2 * 0.6), n3 = x2.add(new L(c2, { abs: { x: 0, y: e3 * 0.5 }, w: t4, dir: `row`, align: `center`, justify: `center`, gap: 4 }));
        u2.parts().forEach(([e4, t5, r4], i3) => {
          i3 && n3.add(new I(c2, {}, { px: c2.fs(`md`), weight: 800, color: N.navy900 }, `·`)), n3.add(new Z(c2, e4, Math.round($(D.narrow ? 14 : 18)))), n3.add(new I(c2, {}, { px: c2.fs(D.narrow ? `sm` : `md`), weight: 800, color: r4 ? N.danger : N.navy900 }, _n(t5)));
        }), x2.label.lay.dy = -e3 * 0.2;
      }
      if (u2.okInline && n2.price !== void 0) {
        let e4 = n2.glyph ?? K[n2.cur ?? `linhThach`] ?? `gems`, t4 = $(D.narrow ? 36 : 44);
        x2.set({ text: ` `, dims: { h: t4, minW: w2 } }), S2 = x2.add(new L(c2, { abs: { x: 0, y: 0 }, w: w2, h: t4, dir: `row`, align: `center`, justify: `center`, gap: 6 })), S2.add(new I(c2, {}, { px: c2.fs(`lg`), weight: 900, color: N.navy900 }, n2.confirmLabel ?? T(`ui.kit.confirm`))), S2.add(new Z(c2, e4, Math.round($(D.narrow ? 18 : 22)))), C2 = S2.add(new I(c2, {}, { px: c2.fs(`lg`), weight: 900, color: N.navy900 }, ``));
      } else if (u2.okPrice && n2.price !== void 0) {
        let t4 = n2.glyph ?? K[n2.cur ?? `linhThach`] ?? `gems`;
        S2 = x2.add(new L(c2, { abs: { x: 0, y: e3 * 0.52 }, w: w2, dir: `row`, align: `center`, justify: `center`, gap: 4 })), S2.add(new Z(c2, t4, Math.round($(D.narrow ? 16 : 20)))), C2 = S2.add(new I(c2, {}, { px: c2.fs(D.narrow ? `md` : `lg`), weight: 800, color: N.navy900 }, ``)), x2.label.lay.dy = -e3 * 0.2;
      }
    }
    let ee2 = n2.label ?? (n2.cur === `ltThuong` ? ba(bn(`ltThuong`)) : bn(n2.cur ?? `linhThach`)), O2 = () => n2.price === void 0 ? void 0 : n2.price * a2, k2 = () => {
      let e3 = O2();
      return e3 !== void 0 && n2.have !== void 0 && n2.have < e3;
    }, A2 = ``, j2 = () => {
      m2.clear(), n2.body?.(m2, c2, a2, n2.wide ? l2 : p2), m2.shown = m2.kids.length > 0, g2 && (g2.clear(), n2.below(g2, c2, a2, l2), g2.shown = g2.kids.length > 0), n2.item && !n2.inst && f2 && (f2.item = { uid: `confirm-${n2.item}`, id: n2.item, qty: a2 });
      let e3 = O2(), t4 = k2();
      y2?.set({ amount: e3 ?? 0 });
      let r4 = t4 ? T(`ui.why.need`, { item: ee2, n: E(e3), have: E(n2.have) }) : ``, o3 = t4 && !!n2.onlack && !n2.blocked, s3 = (t4 || !!n2.blocked) && !i2 && !!n2.lackSrc, d3 = s3 ? ga(c2, n2.lackSrc) : [];
      if (b2 = s3 && !o3 ? d3.find((e4) => e4.run) ?? null : null, S2 && C2 && u2?.okInline) S2.shown = !b2 && !o3, C2.text = E(e3 ?? 0), C2.style({ color: t4 || n2.blocked ? N.danger : N.navy900 });
      else if (S2 && C2) {
        S2.shown = !b2 && !o3, C2.text = E(e3 ?? 0), C2.style({ color: t4 ? N.danger : N.navy900 });
        let n3 = $(D.narrow ? 46 : 54);
        x2.set({ dims: { minW: w2, h: S2.shown ? n3 : $(D.narrow ? 35 : 44) } }), x2.label.lay.dy = S2.shown ? -n3 * 0.2 : 0;
      }
      u2?.icon && !b2 && x2.set({ icon: u2.icon }), x2.set({ ...n2.icons && { icon: b2?.icon ?? `` }, text: b2 ? b2.title : o3 ? n2.lackLabel ?? T(`ui.kit.confirm`) : u2?.okInline && S2?.shown ? ` ` : u2?.okText ? u2.okText(a2) : n2.confirmLabel ?? T(`ui.kit.confirm`), variant: b2 || o3 ? `gold` : n2.danger ? `danger` : `gold`, disabled: !b2 && !o3 && (t4 || !!n2.blocked || a2 < 1), reason: n2.blocked && n2.why ? n2.why : r4 });
      let h3 = [b2?.title ?? ``, o3 ? n2.lackLabel ?? `` : ``].filter(Boolean), v3 = d3.filter((e4) => !h3.includes(e4.title)), j3 = `${o3}|${t4 || !!n2.blocked}|${r4}|${h3.join(`|`)}|${v3.length}`;
      if (j3 !== A2) {
        if (A2 = j3, _2.clear(), t4 && r4 && !n2.blocked && _2.add(na(c2, l2, r4, z.down, { px: c2.fs(sa()), weight: 700 })), s3) {
          let e4 = n2.blocked && n2.why ? n2.why : ``;
          e4 ? _2.add(na(c2, l2, e4, z.title, { px: c2.fs(sa()), weight: 700 })) : v3.length && (u2 ? bi(_2, T(`ui.kit.goFind`)) : _2.add(ca(c2, T(`ui.kit.goFind`)))), he(n2.lackSrc.item, () => Et(c2)), v3.length && _2.add(_a(c2, n2.lackSrc, h3));
        }
        _2.shown = _2.kids.length > 0;
      }
    };
    j2();
  }, { width: n2.width ?? 300, place: `side`, over: St(e2, t2), ...s2 !== 1 && { zoom: s2 }, ...n2.r2 && { cloud: false } });
}
pr({ lt: wa, item: Sa });
function Sa(e2, t2, n2, r2 = 0) {
  if ($t(n2)) {
    Ca(e2, W(t2), n2, r2);
    return;
  }
  un(n2, () => on(e2, t2, { item: { uid: `find-${n2}`, id: n2, qty: 1 }, actions: dn(n2) }));
}
var Ca = (e2, t2, n2, r2 = 0) => void C(() => import("../shared/shopAsk.v2.js").then((i2) => i2.quickBuy(e2, t2, n2, r2)), []);
function wa(e2, t2, n2, r2) {
  Lt(e2, t2, (t3, i2, a2) => {
    t3.lay.gap = 8, t3.add(na(a2, zt(e2, 300) - 28, T(`ui.why.need`, { item: T(`ui.money.linhThach`), n: E(r2), have: E(n2) }), z.down, { weight: 700 })), t3.add(_a(a2, en()));
  }, { width: 300, place: `side`, over: St(e2, t2) });
}
function Ta(e2, t2) {
  return new I(e2, { shrink: 0 }, { px: e2.fs(`sm`), weight: 600, color: z.sub }, t2);
}
var Ea = (e2) => {
  let t2 = Ye(e2, 60, N.navy900);
  return (e3, n2, r2, i2) => {
    e3.fillStyle = t2, e3.fillRect(0, r2 - 2 * i2, n2, 2 * i2);
  };
};
function Da(e2, t2) {
  return new Ji(e2, { abs: { x: 0, y: 0 } }, { url: t2.url, r: R.lg, flat: `bottom`, key: t2.key, under: t2.under, over: Ea(t2.color) });
}
function Oa(e2, t2, n2, r2, i2) {
  let a2 = i2.split ? n2.indexOf(` · `) : -1, o2 = r2 === `ware`;
  return { kd: a2 > 0 || i2.hold ? t2.add(new H(e2, {}, { px: e2.fs(`xs`), weight: 500, color: z.sub, align: `center` }, 1.2, 1, a2 > 0 ? n2.slice(0, a2) : ` `)) : null, nm: t2.add(new L(e2, o2 ? { dir: `col`, align: `center`, minH: (a2 > 0 ? 1.2 : 2.4) * e2.fs(`sm`) / e2.k } : { dir: `col`, align: `center`, justify: `center`, grow: 1, minH: 2.4 * e2.fs(`sm`) / e2.k })).add(new H(e2, {}, { px: e2.fs(`sm`), weight: 700, color: z.title, align: `center` }, 1.2, o2 ? 2 : 3, a2 > 0 ? n2.slice(a2 + 3) : n2)) };
}
var ka = (e2) => D.narrow && !D.short ? Math.round($(52, e2)) : 66, Aa = { r: R.lg, fill: [[0, `#f6fbff`], [1, `#dcecfc`]], drop: [[1, 0, P(0.12)], [2, 6, P(0.08)]] }, ja = { r: R.lg, fill: [[0, `#f3f4f7`], [1, `#e1e4ea`]], drop: [[1, 0, P(0.1)]] }, Ma = { r: R.md, fill: [[0, `#ffffff`], [1, `#e3f0fd`]], border: [2, N.sky400], drop: [[1, 0, P(0.12)]] }, Na = { r: R.pill, fill: [[0, `#fff7d6`], [1, `#f7dd8a`]], drop: [[1, 0, P(0.14)]] }, Pa = { r: R.pill, fill: [[0, `#f1f2f5`], [1, `#dfe2e8`]], drop: [[1, 0, P(0.1)]] }, Fa = (e2) => Math.round(Math.min(104, Math.max(72, e2 * 0.46))), Ia = class extends L {
  priceBox;
  nm;
  kd = null;
  splitName;
  pic;
  art;
  ph = 72;
  aw = -1;
  mau;
  cell = null;
  cnt = null;
  gc;
  mk;
  row;
  constructor(e2, t2, n2, s2) {
    super(e2, n2.mau && n2.row ? { dir: `row`, align: `center`, gap: 10, pad: [5, 10, 5, 6], ...t2 } : { dir: `col`, align: `stretch`, ...t2 }), this.mau = !!n2.mau, this.row = !!(n2.mau && n2.row), this.gc = n2.cell ?? ka(e2);
    let c2 = n2.cos ? r[n2.cos] : void 0, f2 = i[n2.id], p2 = c2 ? `${T(`ui.cos.tab.${c2.slot}`)} · ${me.cos(c2.id)}` : me.item(n2.id);
    this.add(new F(e2, { abs: { x: 0, y: 0 } }, n2.mau ? n2.held ? `good-face-mau-off` : n2.face?.[0] ?? `good-face-mau` : `good-face`, n2.mau ? n2.held ? ja : n2.face?.[1] ?? Aa : { r: R.lg, fill: `#ffffff`, drop: [[2, 0, P(0.22)], [2, 8, P(0.1)]] }));
    let m2 = l(n2.id), h2 = o(n2.id), g2 = m2 && d[m2] ? { src: `prop/${d[m2].art}`, wide: false } : h2 ? { src: `art/gv-theme-${h2}`, wide: true } : null, _2 = c2 ? c2.tier : f2 ? f2.kind === `gear` && f2.fixedRarity !== void 0 ? f2.fixedRarity : gn[f2.kind] ?? 0 : 0, v2 = this.pic = this.add(new L(e2, { h: 72, dir: `row`, align: `center`, justify: `center`, pad: n2.mau ? [8, 0, 0, 0] : [0, 0, 6, 0], ...this.row && { w: this.gc, shrink: 0, pad: [4, 0, 0, 0] } }));
    n2.mau ? n2.bare || (this.cell = v2.add(new F(e2, { abs: { x: 0, y: 8 }, w: this.gc, h: this.gc }, `good-cell-mau`, Ma))) : v2.add(Da(e2, { url: Ki(_2), key: `good-${_2}`, color: u[_2]?.color ?? N.sky400 })), this.art = v2.add(new L(e2, { dir: `row`, align: `center`, justify: `center` }));
    let b2 = g2 ? void 0 : c2 ?? r[a(n2.id) ?? ``];
    if (this.mk = (t3, n3) => g2 ? new Ra(e2, g2.wide ? { w: n3 - 12, h: t3 - 6 } : { w: t3 - 10, h: t3 - 10 }, y(g2.src), g2.wide) : La(e2, b2, t3, n3) ?? new Z(e2, f2?.icon ?? `present`, Math.round(48 * (t3 + 6) / 72)), n2.count && n2.count > 1) {
      let t3 = this.cnt = v2.add(new I(e2, { abs: { r: 6, b: 4 } }, { px: e2.fs(n2.mau ? `sm` : `xs`), weight: 900, color: `#ffffff`, halo: N.navy900, stroke: 3, shadowY: 0 }, `×${n2.count}`));
      t3.lay.abs = { r: 6, b: 4 };
    }
    v2.onTap(() => s2(this), f2 ? () => on(this.scene, v2, { item: { uid: `shop-${n2.id}`, id: n2.id, qty: 1 }, compare: true }, { shop: true }) : void 0);
    let x2 = this.add(new L(e2, this.row ? { dir: `col`, align: `start`, gap: 2, grow: 1, shrink: 1, w: 0 } : { dir: `col`, align: `center`, gap: 4, pad: [4, 4, 0, 4], grow: 1 }));
    this.splitName = !n2.id.startsWith(`gem_`);
    let S2 = Oa(e2, x2, p2, `good`, { split: this.splitName, hold: !n2.mau && n2.kindRow });
    if (this.kd = S2.kd, this.nm = S2.nm, n2.mau) {
      let t3 = D.narrow && !D.short, r2 = { weight: 800, px: n2.px?.[0] ?? (t3 ? ui(e2, 13) : e2.fs(`md`)), color: z.title, ...this.row && { align: `left` } };
      S2.nm.style(r2), S2.kd?.style(r2);
      let i2 = S2.nm.parent;
      i2.lay.minH = void 0, this.row && (i2.lay.align = `start`), n2.sub && x2.add(new H(e2, {}, { px: n2.px?.[1] ?? (t3 ? ui(e2, 10.5) : e2.fs(`xs`)), weight: 600, color: z.sub, align: this.row ? `left` : `center` }, 1.2, 1, n2.sub)), x2.lay.pad = this.row ? [0, 0, 0, 0] : [2, 6, 10, 6];
    }
    this.priceBox = (this.row ? this : x2).add(n2.mau ? new F(e2, { dir: `col`, align: `center`, justify: `center`, minH: 34, gap: 1, pad: [3, 10], ...this.row && { shrink: 0 } }, n2.held ? `good-price-mau-off` : `good-price-mau`, n2.held ? Pa : Na) : new F(e2, { dir: `col`, align: `center`, justify: `center`, minH: 28, gap: 1, pad: [2, 0] }, `good-price`, { r: R.lg, flat: `top`, fill: N.gold100 })), n2.price(this.priceBox), x2.onTap(() => s2(this)), n2.held ? this.c.setAlpha(0.55) : n2.lack && this.c.setAlpha(0.82);
  }
  refreshName(e2) {
    let t2 = this.splitName ? e2.indexOf(` · `) : -1;
    this.kd && (this.kd.text = t2 > 0 ? e2.slice(0, t2) : ` `), this.nm.text = this.kd && t2 > 0 ? e2.slice(t2 + 3) : e2;
  }
  intrinsic() {
    let e2 = this.lay.w ?? 140;
    e2 !== this.aw && (this.aw = e2, this.ph = this.pic.lay.h = this.mau ? this.gc + 10 : Fa(e2), this.art.clear(), this.art.add(this.mau ? this.mk(this.gc + 4, this.gc) : this.mk(this.ph - 6, e2)));
    let t2 = this.row ? Math.round(Math.max(96, e2 * 0.32)) : 0, n2 = this.row ? e2 - this.gc - t2 - 36 : e2 - 8;
    Zt(this.nm, n2), this.kd?.setWrap(n2), this.priceBox.lay.w = this.row ? t2 : this.mau ? Math.round(e2 * 0.82) : e2;
    let r2 = this.priceBox.lay.w - 4;
    if (!this.mau && !this.row) for (let e3 of this.priceBox.kids) {
      if (!e3.shown || e3.lay.abs) continue;
      e3.measure();
      let t3 = e3 instanceof I ? e3 : e3.kids.find((e4) => e4 instanceof I && e4.shown);
      e3.mw > r2 + 0.5 && t3 && /\s/.test(t3.text.trim()) && t3.style({ wrap: Math.max(24, t3.mw - (e3.mw - r2)), align: `center` });
    }
    return super.intrinsic();
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.kids[0];
    if (i2.lay.w = n2, i2.lay.h = r2, i2.measure(), this.cell) {
      let e3 = this.gc;
      this.cell.lay.abs = { x: this.row ? 0 : (n2 - e3) / 2, y: this.row ? 4 : 8 }, this.cell.measure(), this.cnt && (this.cnt.lay.abs = { r: this.row ? -4 : (n2 - e3) / 2 - 4, b: -2 });
    } else this.pic.kids[0].lay.w = n2, this.pic.kids[0].lay.h = this.ph, this.pic.kids[0].measure(), this.mau && this.cnt && (this.cnt.lay.abs = { r: (n2 - this.gc) / 2 - 4, b: -2 });
    super.arrange(e2, t2, n2, r2);
  }
};
function La(e2, t2, n2, r2) {
  if (!t2) return null;
  if (t2.slot === `frame`) {
    if (!b(`frame/${t2.id}`)) return null;
    let r3 = Math.round(n2 * 34 / 66), i2 = new L(e2, { w: r3, h: r3 });
    return i2.add(new Nt(e2, { abs: { x: 0, y: 0 } }, { name: O.name, sect: O.sect, gender: O.appearance?.gender, realm: O.realm ?? 0, size: r3, noFrame: true })), i2.add(new Je(e2, { abs: { x: -0.45 * r3, y: -0.45 * r3 }, w: r3 * 1.9, h: r3 * 1.9 }).src(`ui:frame/${t2.id}`, y(`frame/${t2.id}`))), i2;
  }
  return t2.slot === `bg` ? b(`bg/${t2.id}`) ? new Ra(e2, { w: r2 - 12, h: n2 - 6 }, _(`bg/${t2.id}`), true) : null : t2.slot === `back` || t2.slot === `spirit` ? b(`${t2.slot}/${t2.id}`) ? new Ra(e2, { w: n2 - 8, h: n2 - 8 }, y(`${t2.slot}/${t2.id}`), false) : null : b(`char/fit-${t2.artOf ?? t2.id}-${O.appearance?.gender ?? `nam`}`) ? new or(e2, {}, { sect: O.sect, gender: O.appearance?.gender, realm: O.realm ?? 0, layer: O.layer ?? 1, outfit: t2.id }, Math.round(n2 * 54 / 66), 0, void 0, void 0, true) : null;
}
var Ra = class extends U {
  im = null;
  constructor(e2, t2, n2, r2) {
    super(e2, t2, (e3, t3, n3, i2) => {
      let a2 = this.im;
      if (!a2) return;
      let o2 = r2 ? Math.max(n3 / a2.width, i2 / a2.height) : Math.min(n3 / a2.width, i2 / a2.height), s2 = a2.width * o2, c2 = a2.height * o2;
      r2 && (e3.beginPath(), e3.roundRect(0, 0, n3, i2, R.sm * t3), e3.clip()), e3.drawImage(a2, (n3 - s2) / 2, (i2 - c2) / 2, s2, c2);
    }), ae(n2, (e3) => {
      this.c.active && (this.im = e3, this.update(n2));
    });
  }
};
function za(e2, t2, n2, r2 = 0.04) {
  e2.save(), e2.globalCompositeOperation = `destination-in`;
  let i2 = e2.createLinearGradient(0, 0, 0, n2);
  i2.addColorStop(0, `#000`), i2.addColorStop(1 - r2, `#000`), i2.addColorStop(1, `rgba(0,0,0,0)`), e2.fillStyle = i2, e2.fillRect(0, 0, t2, n2), e2.restore();
}
function Ba(e2, t2, n2) {
  Ha(e2, t2, n2, [true, true, true]);
}
var Va = (e2) => (e2.root.innerR ?? 0) * e2.k;
function Ha(e2, t2, n2, r2, i2 = 0) {
  e2.save(), e2.globalCompositeOperation = `destination-in`;
  let a2 = e2.createLinearGradient(0, 0, t2, 0);
  a2.addColorStop(0, r2[0] ? `rgba(0,0,0,0)` : `#000`), a2.addColorStop(0.09, `#000`), a2.addColorStop(0.91, `#000`), a2.addColorStop(1, r2[2] ? `rgba(0,0,0,0)` : `#000`), e2.fillStyle = a2, e2.fillRect(0, 0, t2, n2);
  let o2 = e2.createLinearGradient(0, 0, 0, n2);
  if (o2.addColorStop(0, r2[1] ? `rgba(0,0,0,0)` : `#000`), o2.addColorStop(0.06, `#000`), o2.addColorStop(0.96, `#000`), o2.addColorStop(1, `rgba(0,0,0,0)`), e2.fillStyle = o2, e2.fillRect(0, 0, t2, n2), i2 > 0) {
    e2.globalCompositeOperation = `destination-out`, e2.fillStyle = `#000`;
    let n3 = (t3, n4) => {
      e2.beginPath(), e2.moveTo(t3, 0), e2.lineTo(t3 + n4 * i2, 0), e2.arc(t3 + n4 * i2, i2, i2, -Math.PI / 2, n4 > 0 ? Math.PI : 0, n4 > 0), e2.closePath(), e2.fill();
    };
    !r2[0] && !r2[1] && n3(0, 1), !r2[2] && !r2[1] && n3(t2, -1);
  }
  e2.restore();
}
var Ua = class extends L {
  content;
  bg = null;
  im = null;
  out = [0, 0, 0];
  baseH;
  fill;
  constructor(e2, t2, n2) {
    let r2 = !!n2.url;
    super(e2, { dir: `col`, justify: `end`, align: n2.align ?? `start`, ...r2 ? { minH: n2.minH, pad: n2.pad } : {}, ...t2 }), this.baseH = n2.minH, r2 && (this.bg = this.add(new U(e2, { abs: { x: 0, y: 0 } }, (e3, t3, r3, i2) => {
      let a2 = this.im;
      if (a2) {
        if (n2.crisp !== void 0) {
          e3.save(), e3.beginPath(), e3.roundRect(0, 0, r3, i2, n2.crisp * t3), e3.clip(), se(e3, a2, r3, i2, n2.focus), e3.restore();
          return;
        }
        se(e3, a2, r3, i2, n2.focus), Ha(e3, r3, i2, [!this.out[0], !this.out[1], !this.out[2]], Va(this));
      }
    })), ae(n2.url, (e3) => {
      this.c.active && (this.im = e3, this.bg?.update(`1`));
    })), this.content = this.add(new L(e2, { dir: `col`, align: `stretch` }));
  }
  measure() {
    this.bg && (this.lay.minH = this.fill ? Math.max(this.baseH, Math.floor(this.fill())) : this.baseH), super.measure();
  }
  arrange(e2, t2, n2, r2) {
    if (this.bg) {
      let [i2, a2, o2] = this.out = ro(this, e2, t2, n2);
      this.bg.lay.abs = { x: -i2, y: -a2 }, this.bg.lay.w = n2 + i2 + o2, this.bg.lay.h = r2 + a2, this.bg.measure(), this.im && this.bg.update(`1|${i2}|${a2}|${o2}`);
    }
    super.arrange(e2, t2, n2, r2);
  }
}, Wa = { h: 41, medal: 33, icon: 26, px: 13.5 }, Ga = { ...Xt, r: R.xl, border: [5, N.navy800] }, Ka = { r: R.xl, flat: `bottom`, h: 38, fill: [[0, N.navy700], [1, N.navy800]], gloss: [0.45, `rgba(255,255,255,0.14)`, `rgba(255,255,255,0)`] }, qa = (e2, t2, n2 = 20, r2 = 30, i2 = 38) => {
  let a2 = new L(e2, { w: r2, h: i2 });
  return a2.add(new F(e2, { abs: { x: 0, y: (i2 - r2) / 2 }, w: r2, h: r2, dir: `row`, align: `center`, justify: `center` }, `medal`, { r: R.pill, inset: [[2, `#ffffff`]], radial: { cx: 0.5, cy: 0.32, stops: [[0, `#ffffff`], [0.72, N.sky300], [1, N.sky300]] }, drop: [[3, 0, P(0.3)]] })).add(new B(e2, n2, t2)), a2;
}, Ja = (e2) => ({ px: e2.fs(`xl`), weight: 800, color: `#ffffff`, halo: N.navy950, stroke: 3, shadowY: 1, align: `left` });
function Ya(e2, t2, n2, r2) {
  let i2 = n2.pad ?? [12, 14, 12, 14], a2 = zt(e2, n2.width) - 10 - i2[1] - i2[3];
  return Lt(e2, t2, (e3, t3, n3, i3) => r2(e3, t3, n3, a2, i3), { width: n2.width, place: n2.place ?? `center`, tail: n2.tail, maxH: n2.maxH, pad: i2, face: { key: `win-hub`, spec: Ga }, inset: 5, headerClose: true, head: (e3, t3, r3) => {
    e3.add(new Xa(t3, {}, { title: n2.title, icon: n2.icon, onClose: r3 }));
  } });
}
var Xa = class extends F {
  tl;
  plaque = null;
  fitKey = ``;
  constructor(e2, t2, n2) {
    let r2 = D.narrow || D.short, i2 = n2.identity ? Ln[n2.identity] : void 0, a2 = !!i2, o2 = i2 ? Y(i2, 960, r2) : In(n2.identity, r2);
    super(e2, { dir: `row`, align: `center`, gap: 8, h: o2, minH: D.touch ? Tt(e2) : 0, pad: n2.identity ? [0, 10, 0, 12] : [0, 6, 0, 8], ...t2 }, n2.identity ? `win-title` : `win-hub-title`, n2.identity ? null : Ka);
    let s2 = n2.identity ? this.add(new L(e2, { w: 30 })) : null;
    if (i2 && (this.plaque = { shell: i2, gap: s2, close: n2.onClose ? r2 ? `sm` : Bn(i2, o2) : null }), n2.icon && !n2.identity && this.add(qa(e2, n2.icon)), this.tl = this.add(new I(e2, { grow: 1, shrink: 1 }, n2.identity ? { px: e2.fs(a2 ? r2 ? `xl` : `x2` : o2 > 38 ? `xl` : `lg`), weight: 900, color: N.gold100, halo: N.navy950, stroke: 2.5, shadowY: 0, align: `center` } : Ja(e2), n2.title)), this.tl.setLetterSpacing((n2.identity ? 0.04 : 0.01) * e2.fs(`lg`)), n2.onClose) {
      let t3 = Tt(e2), r3 = this.add(new G(e2, { w: t3, h: t3 }, { variant: `seal`, size: this.plaque?.close ?? `xs`, icon: `cross-mark`, round: true, disc: a2 }, n2.onClose)).kids.find((e3) => e3 instanceof B);
      r3 && !a2 && (r3.lay.w = r3.lay.h = 12);
    }
  }
  set title(e2) {
    this.tl.text = e2;
  }
  fitPlaque(e2) {
    let t2 = this.plaque;
    if (!t2) return;
    let n2 = t2.shell, r2 = Y(n2, e2, D.narrow || D.short), i2 = t2.close ? Bt(this.root, t2.close) : 0, a2 = Math.max(6, Math.round((n2.panel.x1 - n2.closeX) * X(n2, r2) - i2 / 2));
    this.lay.h = r2, this.lay.pad = [0, a2, 0, 12], t2.gap.lay.w = Math.max(0, a2 + (i2 ? i2 + 8 : 0) - 20);
    let o2 = Hn(n2, r2), s2 = [`x2`, `xl`, `lg`, `md`, `sm`].slice(D.narrow || D.short ? 1 : 0), c2 = `${o2}|${this.tl.text}`;
    if (c2 !== this.fitKey) {
      this.fitKey = c2;
      for (let e3 of s2) if (this.tl.style({ px: this.root.fs(e3) }), this.tl.measure(), this.tl.mw <= o2) break;
    }
  }
};
function Za() {
  let e2 = getComputedStyle(document.documentElement), t2 = (t3) => parseFloat(e2.getPropertyValue(t3)) || 0;
  return { t: t2(`--safe-top`), b: t2(`--safe-bottom`), l: t2(`--safe-left`), r: t2(`--safe-right`) };
}
var Qa = class {
  k = Be() * ie();
  tz = ie();
  shell;
  framed = true;
  scene;
  top;
  body;
  nav;
  bad = true;
  pos = null;
  moved = false;
  py = null;
  locked = false;
  tabH = 0;
  tabFor = ``;
  overHud = false;
  maxH = 0;
  f = 1;
  lift = 0;
  deferBodyPaint = false;
  onFail = () => {
  };
  fitShell = () => {
  };
  innerR = 0;
  insetX = 0;
  o;
  constructor(e2, t2) {
    this.scene = e2, this.o = t2;
  }
  fs(e2) {
    return Le(e2, this.tz);
  }
  onPointerDown() {
    fe(this.o.id), this.locked = true, Dn();
  }
  dirty() {
    this.bad = true;
  }
  layout() {
    if (!this.bad) return;
    let e2 = this.locked && this.pos ? { ...this.pos } : null;
    try {
      for (let t2 = 0; this.bad && t2 < 8; t2++) e2 && (this.pos = { ...e2 }), this.bad = false, this.place();
    } catch (e3) {
      this.onFail(e3);
    }
    this.deferBodyPaint = false, this.bad ? ++this.stuck === 30 && console.error(`[ui-bố cục] cửa sổ ${this.o.id} không lắng sau 8 lượt xếp, 30 khung liền`) : this.stuck = 0;
  }
  stuck = 0;
  frameW() {
    let e2 = this.k, t2 = this.scene.scale.width / e2, n2 = te() * this.tz, r2 = Za(), i2 = this.o.width ?? 420;
    return D.short ? Math.min(Math.max(i2, t2 * 0.84), t2 - 2 * (16 + Math.max(r2.l, r2.r) / n2)) : D.narrow ? D.short ? t2 - 16 / n2 : (t2 - 16 / n2) * (this.o.phoneK ?? 1) : Math.min(We(i2), t2 - (D.dev === `tablet` ? 2 * (24 + Math.max(r2.l, r2.r)) / n2 : 16));
  }
  hasTabs(e2) {
    return e2.tablist || e2.kids.some((e3) => this.hasTabs(e3)) || e2 instanceof Mt && this.hasTabs(e2.content);
  }
  place() {
    let e2 = this.k, t2 = this.scene.scale.width / e2, n2 = this.scene.scale.height / e2, r2 = te() * this.tz, i2 = Za(), a2 = this.top, o2 = this.o.width ?? 420, s2, c2, l2, u2, d2 = false, f2 = this.o.placement === `hud` && !D.touch && !D.narrow && !this.overHud && t2 >= Math.min(o2, t2 - 16) + ct().cornerL + ct().sideW + 40, p2 = f2 ? Math.max(76, lt() + 12) : D.touch ? 8 : 76, m2 = f2 ? 60 : 10;
    if (D.short) {
      let e3 = 16 + Math.max(i2.l, i2.r) / r2;
      s2 = Math.min(Math.max(o2, t2 * 0.84), t2 - 2 * e3), c2 = (t2 - s2) / 2, l2 = 10 + i2.t / r2, u2 = n2 - 20 - (i2.t + i2.b) / r2;
    } else if (D.narrow) s2 = (t2 - 16 / r2) * (this.o.phoneK ?? 1), c2 = (t2 - s2) / 2, l2 = i2.t / r2, u2 = Math.min(n2 - (24 + i2.t + i2.b) / r2, Math.max(n2 * Math.min(this.o.phoneH ?? 0.78, 0.78), (this.o.phoneFrame ?? 0) * re / r2));
    else {
      s2 = this.frameW();
      let e3 = D.touch;
      ({ x: c2, y: l2 } = this.moved && this.pos ? this.pos : { x: f2 ? Math.max(this.homeX(t2, s2), ct().cornerL + ct().sideW + 24) : this.homeX(t2, s2), y: p2 }), u2 = this.o.tall ? e3 ? n2 - 18 : n2 - p2 - m2 : n2 - l2 - m2;
    }
    if (this.shell) {
      let e3 = Math.ceil(Vn(this.shell, Y(this.shell, s2, D.narrow || D.short))) + 2 + i2.t / r2 - l2;
      e3 > 0 && (l2 += e3, u2 -= e3);
    }
    let h2 = D.dev === `tablet` && n2 > t2, g2 = D.dev === `phone` || h2 && !this.o.tall;
    d2 = !!this.o.tall && D.touch && !g2;
    let _2 = this.hasTabs(this.body.content) || !!this.nav && this.hasTabs(this.nav);
    D.dev === `tablet` && (u2 = Math.min(u2, this.o.maxHeight ?? (this.o.tall || h2 ? Math.max(680, n2 * 0.78) : 580)));
    let v2 = _2 && !D.touch && !D.narrow && !D.short && !this.o.hugTabs;
    _2 && !d2 && !h2 && (t2 >= n2 || !D.narrow) && (u2 = Math.min(u2, v2 ? this.o.fillDesk ? u2 : Math.max(680, n2 * 0.78) : 680)), !D.touch && !D.narrow && this.o.maxHeight && (u2 = Math.min(u2, this.o.maxHeight));
    let y2 = this.locked && !this.moved ? g2 ? this.py : v2 ? this.pos?.y : null : null;
    if (y2 != null && (u2 = Math.min(u2, n2 - (g2 ? 12 + i2.b / r2 : m2) - y2)), this.maxH = u2, this.fitShell(s2), this.body.parent) for (let e3 of this.body.parent.kids) e3 !== this.body && e3.shown && e3.measure();
    this.body.hintW = s2 - this.insetX, a2.lay.w = s2, a2.lay.h = void 0, a2.measure();
    let b2 = (e3) => e3.shown && (e3 instanceof Mt && (e3.content.mh > e3.mh + 1 || b2(e3.content)) || e3.kids.some(b2));
    if (f2 && !this.moved && (a2.mh > u2 + 1 || b2(this.body))) return this.overHud = true, this.place();
    let x2 = d2 || _2 && !g2 && !this.o.hugTabs && !v2 ? u2 : Math.min(u2, a2.mh), S2 = v2 && this.locked && !!this.pos;
    if (g2 && _2 && !this.o.shrinkTabs) {
      let e3 = `${s2}|${u2}`;
      e3 !== this.tabFor && (this.tabFor = e3, this.tabH = 0), x2 = this.tabH = Math.max(x2, this.tabH);
    }
    if (g2) {
      let e3 = i2.t / r2, t3 = n2 - i2.b / r2, a3 = e3 + Math.max(0, (t3 - e3 - x2) / 2);
      (this.py === null || !this.locked) && (this.py = a3), l2 = Math.max(e3 + 6 / r2, Math.min(this.py, t3 - 12 / r2 - x2));
    }
    D.short && !this.moved && (l2 = Math.max(l2, i2.t / r2 + (n2 - (i2.t + i2.b) / r2 - x2) / 2)), D.narrow || (!this.moved && !g2 && (l2 = S2 ? Math.max(p2, Math.min(this.pos.y, n2 - m2 - x2)) : p2 + Math.max(0, (n2 - p2 - m2 - x2) / 2)), this.o.tall && l2 + x2 > n2 - 10 && (l2 = Math.max(p2, n2 - 10 - x2)), c2 + s2 > t2 - 8 && (c2 = Math.max(8, t2 - 8 - s2)));
    D.touch && this.shell && (l2 = Math.max(l2, Math.ceil(Vn(this.shell, Y(this.shell, s2, D.narrow || D.short))) + 2 + i2.t / r2));
    D.narrow || (this.pos = { x: c2, y: l2 }), a2.lay.h = x2, a2.mh = x2, a2.arrange(c2, l2, s2, x2), this.apply();
  }
  homeX(e2, t2) {
    let n2 = (e2 - t2) / 2;
    if (!this.o.side || D.touch) return n2;
    let r2 = this.scene.game.scene.getScenes(true).find((e3) => e3.win?.o.side && e3.win.o.side !== this.o.side && (e3.definition.open?.() ?? de.windows[e3.win.o.id]))?.win;
    if (!r2 || r2.root.moved) return n2;
    let i2 = r2.root.frameW(), a2 = t2 + i2 + 12;
    if (a2 > e2 - 28) return n2;
    let o2 = (e2 - a2) / 2, s2 = o2 + (this.o.side === `right` ? i2 + 12 : 0), c2 = o2 + (this.o.side === `left` ? t2 + 12 : 0);
    return r2.root.pos?.x !== c2 && r2.root.dirty(), s2;
  }
  shift(e2, t2) {
    this.moved = true, this.pos = { x: e2, y: t2 }, this.top.x = e2, this.top.y = t2, this.apply();
  }
  apply() {
    let e2 = this.top, t2 = this.k, n2 = 0.97 + 0.03 * this.f;
    e2.c.setScale(n2).setAlpha(this.f), e2.c.setPosition(Math.round((e2.x + e2.w * (1 - n2) / 2) * t2), Math.round((e2.y + e2.h * (1 - n2) / 2) * t2 - this.lift));
  }
};
function $a(e2, t2, n2, r2, rowH = t2) {
  let i2 = X(e2, t2), a2 = Math.max(D.dev === `phone` ? 0 : -n2 / 2, (e2.panel.x1 - e2.closeX) * i2 - n2 / 2), o2 = Math.max(6, Math.round(a2));
  if (r2) {
    let dy = (e2.cut.close.cy - (e2.panel.y0 + e2.panel.paper) / 2) * i2, room = Math.max(0, (rowH - n2) / 2);
    r2.lay.dx = o2 - a2, r2.lay.dy = D.touch ? Math.max(-room, Math.min(room, dy)) : dy;
  }
  return o2;
}
var eo = (e2, t2, n2) => Math.max(0, Math.ceil((e2.cut.close.cy - (e2.panel.y0 + e2.panel.paper) / 2) * X(e2, t2) + (n2 - t2) / 2 + 2)), to = class extends L {
  im = null;
  art;
  focus;
  max;
  key = ``;
  out = [0, 0, 0];
  arrange(e2, t2, n2, r2) {
    this.out = ro(this, e2, t2, n2), super.arrange(e2, t2, n2, r2);
  }
  constructor(e2, t2, n2 = [0.5, 0.48], r2 = 170) {
    super(e2, { grow: 0 }), this.art = t2, this.focus = n2, this.max = r2;
  }
  avail() {
    let e2 = this.parent;
    if (!e2) return 400;
    let t2 = e2.lay.pad, n2 = t2 === void 0 ? 0 : typeof t2 == `number` ? t2 * 2 : t2.length === 2 ? t2[1] * 2 : t2[1] + t2[3];
    return e2.lay.w === void 0 ? e2.w ? e2.w - n2 : 400 : e2.lay.w - n2;
  }
  intrinsic() {
    return [0, Math.min(this.max, this.avail() / 6.2)];
  }
  paint() {
    super.paint();
    let [e2, t2, n2] = this.out, r2 = Math.round((this.w + e2 + n2) * this.k), i2 = Math.round((this.h + t2) * this.k);
    if (r2 < 2 || i2 < 2) return;
    let a2 = `art:${this.art}@${r2}x${i2}|${e2 > 0}${t2 > 0}${n2 > 0}`;
    if (a2 === this.key) return;
    this.key = a2;
    let o2 = () => {
      this.c.active && this.key === a2 && (this.im ??= this.scene.add.image(0, 0, a2).setOrigin(0, 0), this.c.add(this.im), this.im.setTexture(a2).setPosition(-Math.round(e2 * this.k), -Math.round(t2 * this.k)));
    };
    if (this.scene.textures.exists(a2)) return o2();
    ae(y(this.art), (s2) => {
      if (!this.c.active) return;
      if (this.scene.textures.exists(a2)) return o2();
      let c2 = this.scene.textures.createCanvas(a2, r2, i2), l2 = c2.context;
      se(l2, s2, r2, i2, this.focus), Ha(l2, r2, i2, [!e2, !t2, !n2], Va(this)), c2.refresh(), o2();
    });
  }
}, no = () => D.narrow ? [8, 8, 10, 8] : [12, 14, 14, 14];
function ro(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = i2.shell ? i2.body : void 0, o2 = a2?.content;
  if (!a2 || !o2) return [0, 0, 0];
  let s2 = true;
  for (let r3 = e2, i3 = r3.parent ?? kt(r3); r3 !== o2; r3 = i3, i3 = r3.parent ?? kt(r3)) {
    if (!i3) return [0, 0, 0];
    if (i3.lay.dir !== `row`) for (let e3 of i3.kids) {
      if (e3 === r3) break;
      e3.shown && !e3.lay.abs && !a2.isPin(e3) && (s2 = false);
    }
    i3 !== o2 && (t2 += i3.x, n2 += i3.y);
  }
  let c2 = o2.lay.pad, l2 = typeof c2 == `number` ? c2 : c2?.length === 4 ? c2[3] : c2?.[1] ?? 0, u2 = typeof c2 == `number` ? c2 : c2?.[1] ?? 0;
  return [Math.abs(t2 - l2) < 0.5 ? t2 : 0, s2 ? n2 : 0, Math.abs(o2.w - u2 - t2 - r2) < 0.5 ? o2.w - t2 - r2 : 0];
}
Mt.edgeOf = ro;
var io = class {
  scene;
  root;
  frame;
  nav;
  body;
  foot;
  o;
  titleL = null;
  titleStop = null;
  shell;
  headH = 38;
  headerH(closeSize = 0) {
    return D.touch ? touchUnits(this.root, 44, nt(), Math.max(this.headH, closeSize)) : this.headH;
  }
  closeSz = `xs`;
  closeBtn;
  drop = 0;
  padTop = 0;
  stops = [];
  failed = false;
  onBack(e2) {
    this.onDispose(pe(this.o.id, e2));
  }
  constructor(e2, t2) {
    this.scene = e2, this.o = t2;
    let n2 = this.root = new Qa(e2, t2), r2 = D.narrow, i2 = !!t2.bleed, a2 = Pn(t2.id, de.npc?.kind), o2 = D.narrow || D.short;
    this.shell = a2 ? Ln[a2] : void 0, this.headH = this.shell ? Y(this.shell, n2.frameW(), o2) : !a2 && r2 && !D.short ? Wa.h : In(a2, o2), n2.shell = this.shell, n2.onFail = (e3) => this.crash(e3);
    let s2 = jt(e2), [c2, l2] = this.shell ? [Xt, `win-face`] : [Ga, `win-hub`];
    this.frame = n2.top = new Yn(n2, { dir: `col`, align: `stretch` }, l2, t2.cloud === false ? { ...c2, cloud: 0 } : c2, a2), s2.give(this.frame.c, s2.main), At.set(this.frame.c, (e3) => {
      n2.lift = e3, n2.apply();
    }), this.frame.c.setInteractive(new q.Geom.Rectangle(0, 0, 1, 1), q.Geom.Rectangle.Contains), this.titleBar(t2, r2);
    let u2 = (e3) => Un(e3, this.headH), [d2, f2, p2] = this.shell ? u2(this.shell) : [5, 5, 5], m2 = this.frame.add(new L(n2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, pad: [0, f2, p2, d2] }));
    this.shell || (n2.insetX = d2 + f2);
    let h2 = this.frame.kids[0];
    if (this.shell) {
      let t3 = s2.over(), n3 = () => {
        this.frame.c.cameraFilter = ~(s2.main.id | t3.id);
        for (let e3 of this.frame.c.list) e3.cameraFilter = e3 === h2.c ? 0 : t3.id;
        for (let e3 of h2.c.list) e3.cameraFilter = e3 === this.closeBtn?.c ? 0 : t3.id;
      };
      e2.events.on(q.Scenes.Events.PRE_RENDER, n3), this.stops.push(() => e2.events?.off(q.Scenes.Events.PRE_RENDER, n3));
    }
    n2.fitShell = (e3) => {
      if (!this.shell) return;
      this.headH = Y(this.shell, e3, D.narrow || D.short);
      let [t3, r3, a3] = u2(this.shell);
      n2.innerR = (this.shell.innerR ?? 0) * X(this.shell, this.headH);
      let [o3, s3] = Wn(this.shell, this.headH), c3 = this.foot?.lay.pad, l3 = D.narrow ? 8 : 12;
      c3 && (c3[1] = Math.max(l3, s3 - r3), c3[3] = Math.max(l3, o3 - t3)), this.closeSz = D.narrow || D.short ? `sm` : Bn(this.shell, this.headH), this.closeBtn?.set({ size: this.closeSz });
      let d3 = D.narrow || D.short ? Tt(n2) : Bt(n2, this.closeSz);
      this.closeBtn && (D.narrow || D.short) && (this.closeBtn.lay.w = this.closeBtn.lay.h = d3);
      h2.lay.h = this.headerH(d3);
      D.touch && this.titleL && (this.titleL.lay.dy = (this.headH - h2.lay.h) / 2);
      let f3 = $a(this.shell, this.headH, d3, this.closeBtn, h2.lay.h);
      this.drop = i2 || D.touch ? 0 : eo(this.shell, this.headH, d3), m2.lay.pad = [0, r3, a3, t3], n2.insetX = t3 + r3, this.body.pinPad = this.drop;
      let p3 = this.pad();
      this.body.content.lay.pad = [Math.max(this.padTop, this.drop), p3[1], p3[2], p3[3]], h2.lay.pad = [0, f3, 0, 12], h2.kids[0].lay.w = Math.max(0, f3 + d3 - 12), this.fitTitle();
    };
    let g2 = this.pad();
    t2.fixedNav && (this.nav = n2.nav = m2.add(new L(n2, { dir: `col`, align: `stretch`, pad: [g2[0], g2[1], 0, g2[3]] }))), this.body = n2.body = m2.add(new Mt(n2, { grow: 1, shrink: 1 }, { gutter: !i2, content: { dir: `col`, align: `stretch`, gap: i2 ? 0 : 10, pad: g2 } })), this.body.hintW = n2.frameW() - d2 - f2, this.padTop = this.pad()[0], t2.art && !D.short && !i2 && this.body.content.add(new to(n2, t2.art, t2.artFocus));
    let _2 = this.shell ? [r2 ? 7 : 9, r2 ? 8 : 12, r2 ? 8 : 12, r2 ? 8 : 12] : a2 ? [r2 ? 7 : 9, r2 ? 8 : 14, 14, r2 ? 8 : 14] : r2 ? [7, 8, 8, 8] : [9, 14, 10, 14];
    this.foot = m2.add(new F(n2, { dir: `row`, align: `center`, gap: 6, minH: Bt(n2, D.ctl) + _2[0] + _2[2], pad: _2 }, `win-foot`, a2 ? null : { r: R.xl - 5, flat: `top`, fill: `#ffffff` })), this.frame.cloudIf = () => (!!a2 || D.short) && this.foot.shown && !lo(this.foot, this.frame, this.frame.cloudLeft()), this.shell && (this.body.barEnd = () => Math.max(0, Gn(this.shell, this.headH) - (this.foot.shown ? this.foot.h : 0))), this.foot.add(new F(n2, { abs: { x: 0, y: 0 }, h: 1 }, `win-foot-l`, { r: 0, fill: N.sky400 })).shown = !a2, this.foot.add(new F(n2, { abs: { x: 0, y: 1 }, h: 1 }, `win-foot-w`, { r: 0, fill: `#ffffff` })).shown = !a2, this.foot.shown = false;
  }
  pad() {
    let e2 = this.body?.content.lay.pad ?? (this.o.bleed ? 0 : no());
    return typeof e2 == `number` ? [e2, e2, e2, e2] : e2.length === 2 ? [e2[0], e2[1], e2[0], e2[1]] : e2;
  }
  titleBar(e2, t2) {
    let n2 = this.root, r2 = this.scene, i2 = Pn(e2.id, de.npc?.kind), a2 = this.headH, o2 = this.shell, s2 = !o2 && !i2 && D.narrow && !D.short, c2 = o2 ? D.narrow || D.short ? `sm` : Bn(o2, a2) : s2 ? `sm` : `xs`, l2 = o2 ? D.narrow || D.short ? Tt(n2) : Bt(n2, c2, false) : 0;
    this.closeSz = c2;
    let u2 = o2 ? $a(o2, a2, l2) : 6, d2 = this.frame.add(new F(n2, { dir: `row`, align: `center`, gap: 8, h: this.headerH(l2), minH: D.touch ? Tt(n2) : 0, pad: [0, u2, 0, 8] }, i2 ? `win-title` : s2 ? `win-hub-title-p` : `win-hub-title`, i2 ? null : s2 ? { ...Ka, h: a2 } : Ka));
    i2 && d2.add(new L(n2, { w: o2 ? Math.max(0, u2 + l2 - 12) : 30 })), e2.icon && !i2 && d2.add(s2 ? qa(n2, e2.icon, Wa.icon, Wa.medal, a2) : qa(n2, e2.icon, dt(20))), this.titleL = d2.add(new I(n2, { grow: 1, shrink: 1 }, o2 ? { px: n2.fs(D.narrow || D.short ? `xl` : `x2`), weight: 800, color: `#ffffff`, halo: N.navy950, stroke: 3, shadowY: 1, align: `center` } : s2 ? { ...Ja(n2), px: Wa.px * Ue() * n2.tz / (ne() * ie()) } : Ja(n2), e2.title)), this.titleL.setLetterSpacing(0.01 * n2.fs(`lg`)), this.titleFull = e2.title, this.titleRole = D.narrow || D.short ? `xl` : `x2`, this.fitTitle();
    o2 && D.touch && (this.titleL.lay.dy = (a2 - d2.lay.h) / 2);
    let f2 = o2 ? l2 : Tt(n2);
    if (this.closeBtn = d2.add(new G(n2, { w: f2, h: f2 }, { variant: `seal`, size: c2, icon: `cross-mark`, round: true, disc: !!o2 }, () => this.close())), o2 && $a(o2, a2, l2, this.closeBtn, d2.lay.h), !t2) {
      d2.c.setInteractive(new q.Geom.Rectangle(0, 0, 1, 1), q.Geom.Rectangle.Contains);
      let e3 = null;
      d2.c.on(q.Input.Events.GAMEOBJECT_POINTER_DOWN, (t4) => {
        let r3 = n2.k;
        e3 = { dx: t4.x / r3 - (n2.pos?.x ?? 0), dy: t4.y / r3 - (n2.pos?.y ?? 0) };
      });
      let t3 = (t4) => {
        if (!e3 || !t4.isDown || !n2.pos) return;
        let i4 = n2.k, a3 = r2.scale.width / i4, o3 = r2.scale.height / i4;
        n2.shift(Math.max(14, Math.min(a3 - 80, t4.x / i4 - e3.dx)), Math.max(8, Math.min(o3 - 40, t4.y / i4 - e3.dy)));
      }, i3 = () => {
        e3 && (e3 = null, n2.dirty());
      };
      r2.input.on(q.Input.Events.POINTER_MOVE, t3), r2.input.on(q.Input.Events.POINTER_UP, i3), r2.input.on(q.Input.Events.POINTER_UP_OUTSIDE, i3), this.stops.push(() => {
        r2.input?.off(q.Input.Events.POINTER_MOVE, t3), r2.input?.off(q.Input.Events.POINTER_UP, i3), r2.input?.off(q.Input.Events.POINTER_UP_OUTSIDE, i3);
      });
    }
  }
  set title(e2) {
    this.titleStop?.(), this.titleStop = null, this.writeTitle(e2);
  }
  bindTitle(e2) {
    this.titleStop?.();
    let t2 = V(() => {
      if (!this.failed) try {
        this.writeTitle(e2());
      } catch (e3) {
        this.crash(e3);
      }
    });
    this.titleStop = t2, this.stops.push(t2);
  }
  writeTitle(e2) {
    this.titleFull = e2, this.shell ? this.fitTitle() : this.titleL && (this.titleL.text = e2);
  }
  titleFull = ``;
  titleRole = `x2`;
  fitTitle() {
    let e2 = this.shell, t2 = this.titleL;
    if (!e2 || !t2) return;
    let n2 = this.root, r2 = this.titleFull, i2 = t2.k, a2 = Hn(e2, this.headH);
    t2.t;
    let o2 = t2.fontCtx(), s2 = n2.fs(this.titleRole), c2 = 0.01 * n2.fs(`lg`) / i2, l2 = (e3, t3) => o2.measureText(e3).width / i2 * n2.fs(t3) / s2 + e3.length * c2, u2 = [`x2`, `xl`, `lg`, `md`, `xs`].slice(D.narrow || D.short ? 1 : 0), d2 = r2.lastIndexOf(` · `), f2 = d2 > 0 && !u2.some((e3) => l2(r2, e3) <= a2) ? r2.slice(d2 + 3) : r2, p2 = u2.find((e3) => l2(f2, e3) <= a2) ?? `md`, m2 = f2;
    if (l2(f2, p2) > a2) {
      let e3 = f2.length;
      for (; e3 > 1 && l2(`${f2.slice(0, e3).trimEnd()}…`, p2) > a2; ) e3--;
      m2 = `${f2.slice(0, e3).trimEnd()}…`;
    }
    p2 !== this.titleRole && (t2.style({ px: n2.fs(p2) }), this.titleRole = p2), t2.text = m2;
  }
  watch(e2) {
    this.failed || this.stops.push(V(() => {
      if (!this.failed) try {
        e2();
      } catch (e3) {
        this.crash(e3);
      }
    }));
  }
  onOpen(e2, n2) {
    this.watch(() => {
      k.epoch, t(e2);
    }), n2 && this.stops.push(ot(n2, e2));
  }
  get broken() {
    return this.failed;
  }
  onDispose(e2) {
    this.stops.push(e2);
  }
  inner() {
    let e2 = this.pad();
    return (this.body.hintW ?? this.body.w) - e2[1] - e2[3];
  }
  bodyMax(e2) {
    let t2 = this.pad(), n2 = this.foot.shown ? this.foot.mh : 0, r2 = this.shell ? Un(this.shell, this.headH)[2] : 5, i2 = 0;
    for (let t3 = e2 ?? null; t3 && t3 !== this.body.content; t3 = t3.parent) {
      let e3 = t3.parent;
      if (!e3) {
        i2 = 0;
        break;
      }
      if (e3.lay.dir === `row`) continue;
      let n3 = e3.lay.pad, r3 = typeof n3 == `number` ? n3 : n3 ? n3[0] : 0;
      e3 !== this.body.content && (i2 += r3);
      for (let n4 of e3.kids) {
        if (n4 === t3) break;
        n4.shown && !n4.lay.abs && (i2 += n4.mh + (e3.lay.gap ?? 0));
      }
    }
    return Math.max(80, this.root.maxH - (this.frame.kids[0]?.lay.h ?? this.headerH()) - r2 - n2 - (this.nav?.mh ?? 0) - t2[0] - t2[2] - i2);
  }
  roomBelow(e2) {
    return this.bodyMax() - (this.body.offsetOf(e2) - this.pad()[0]);
  }
  syncFoot() {
    let e2 = this.foot.kids.some((e3, t2) => t2 > 1 && e3.shown);
    e2 !== this.foot.shown && (this.foot.shown = e2);
  }
  close() {
    this.o.close ? this.o.close() : de.windows[this.o.id] = false;
  }
  crash(e2) {
    if (console.error(`[window ${this.o.id}]`, e2), this.failed) return;
    typeof reportError == `function` && reportError(e2), this.failed = true, this.stops.forEach((e3) => e3()), this.stops = [];
    let t2 = this.body.content;
    for (let e3 of [...t2.kids]) e3 instanceof to || t2.remove(e3);
    this.foot.shown = false, t2.add(new qt(this.root, {}, { icon: `scroll-unfurled`, title: T(`ui.crash.title`), hint: T(`ui.crash.note`) })).act.add(new G(this.root, {}, { size: D.ctl, variant: `line`, icon: `cycle`, text: T(`ui.crash.retry`) }, () => this.scene.rebuild()));
  }
  destroy() {
    at(this.root, false), this.stops.forEach((e2) => e2()), this.stops = [], this.frame.destroy();
  }
  update(e2) {
    let t2 = this.root;
    t2.bad && !this.failed && this.syncFoot(), t2.layout(), wt()?.layout(), jt(this.scene).tick(e2);
  }
}, ao = (e2) => [560, 620, 700, 800, 900, 1e3, 1020].map((t2) => Math.sign(e2 - t2)).join(`,`), oo = class extends q.Scene {
  win = null;
  def;
  closing = false;
  opening = false;
  widthKey = ``;
  get definition() {
    return this.def;
  }
  constructor(e2) {
    super({ key: `win:${e2.id}` }), this.def = e2;
  }
  create() {
    this.cameras.main.setScroll(0, 0), this.build(), this.input.on(q.Input.Events.POINTER_DOWN, (e3) => {
      let t3 = this.win?.frame;
      if (!t3) return;
      let n3 = t3.c.getWorldTransformMatrix(), r2 = t3.k;
      e3.x >= n3.tx && e3.y >= n3.ty && e3.x <= n3.tx + t3.w * r2 && e3.y <= n3.ty + t3.h * r2 && this.win.root.onPointerDown();
    }), this.scale.on(`resize`, this.resized, this);
    let e2 = false, t2 = () => {
      e2 || (e2 = true, this.scale?.off(`resize`, this.resized, this), this.win?.destroy(), this.win = null);
    };
    if (this.events.once(q.Scenes.Events.SHUTDOWN, t2), this.events.once(q.Scenes.Events.DESTROY, t2), !this.def.layoutAfterWatch) {
      this.open();
      return;
    }
    let n2 = this.win;
    this.opening = true, n2.root.f = 0, n2.root.apply(), queueMicrotask(() => {
      this.opening = false, this.win === n2 && !this.closing && this.open(false);
    });
  }
  resized() {
    let e2 = this.win, t2 = e2?.root;
    if (!e2 || !t2) return;
    let n2 = ao(e2.inner() + t2.frameW() - t2.top.w);
    if (D.dev === `tablet` && this.def.saveLayoutState && n2 !== this.widthKey) {
      queueMicrotask(() => {
        this.win === e2 && this.rebuild(this.def, true);
      });
      return;
    }
    t2.pos = null, t2.moved = false, t2.dirty();
  }
  rebuild(e2 = this.def, t2 = false) {
    let n2 = t2 && this.win ? this.def.saveLayoutState?.(this.win) : void 0;
    this.def = e2;
    let r2 = this.win?.root.moved ? this.win.root.pos : null;
    this.win?.destroy(), this.win = null;
    let i2 = this.build(n2);
    i2.root.f = 1, r2 && !D.narrow && (i2.root.pos = r2, i2.root.moved = true), i2.root.layout();
  }
  build(e2) {
    let t2 = this.def, n2 = new io(this, { ...t2, title: t2.title() });
    this.win = n2, e2?.(n2);
    try {
      st(n2.root, () => {
        n2.bindTitle(t2.title), t2.make(n2);
      });
    } catch (e3) {
      n2.crash(e3);
    }
    return this.widthKey = ao(n2.inner()), n2;
  }
  anim(e2, t2, n2) {
    let r2 = this.win?.root;
    if (!r2) return n2?.();
    if (this.tweens.killTweensOf(r2), ye() || t2 <= 0) return r2.f = e2, r2.apply(), n2?.();
    this.tweens.add({ targets: r2, f: e2, duration: t2, ease: e2 ? `Cubic.easeOut` : `Cubic.easeIn`, onUpdate: () => r2.apply(), onComplete: () => n2?.() });
  }
  open(e2 = true) {
    let t2 = e2 ? 0 : Math.min(1e3 / 60, be.win), n2 = this.win?.root;
    n2 && (n2.f = 1 - (1 - t2 / be.win) ** 3, n2.deferBodyPaint = !e2, n2.py = null, n2.locked = false, n2.tabH = 0, n2.overHud = false, n2.dirty(), e2 && n2.layout(), n2.apply()), this.anim(1, be.win - t2);
  }
  close(e2) {
    this.closing || (this.closing = true, xt(), this.anim(0, be.win * 0.7, e2));
  }
  wakeUp() {
    this.closing = false;
    let e2 = this.win?.root;
    e2 && at(e2, false), this.open();
  }
  update(e2, t2) {
    this.opening || this.win?.update(t2);
  }
}, so = () => `${D.dev}|${D.narrow}|${D.short}|${te()}|${j()}|${Ue()}|${A.n}`;
function co(e2, n2) {
  const defs = n2;
  n2 = () => [...typeof defs === `function` ? defs() : defs, localAdminWindow, sepayWindow, soulWindow];
  let r2 = /* @__PURE__ */ new Map(), i2 = (e3) => `win:${e3}`, a2 = () => [...r2.keys()].sort((e3, t2) => (de.z[e3] ?? 0) - (de.z[t2] ?? 0)), o2 = [`hudTop`, `loading`], s2 = () => {
    if (e2.scene) {
      for (let t2 of a2()) e2.scene.getScene(i2(t2)) && e2.scene.bringToTop(i2(t2));
      for (let t2 of o2) e2.scene.getScene(t2) && e2.scene.bringToTop(t2);
    }
  }, c2 = (t2) => {
    e2.scene?.getScene(t2) && e2.scene.remove(t2);
  }, l2 = S ? 1 : D.narrow && x ? 3 : 5, u2 = /* @__PURE__ */ new Map(), d2 = /* @__PURE__ */ new Map(), f2 = /* @__PURE__ */ new Set(), p2 = /* @__PURE__ */ new Map(), m2 = (e3) => {
    let t2 = u2.get(e3);
    return u2.delete(e3), t2;
  }, h2 = (t2, n3) => {
    if (d2.get(t2) === n3) {
      if (d2.delete(t2), f2.delete(t2)) {
        c2(i2(t2));
        return;
      }
      if (e2.scene?.getScene(i2(t2)) === n3) for (document.activeElement instanceof HTMLInputElement && document.activeElement.blur(), e2.scene.sleep(i2(t2)), n3.win?.root && at(n3.win.root, true), u2.set(t2, n3); u2.size > l2; ) {
        let e3 = u2.keys().next().value;
        m2(e3), c2(i2(e3));
      }
    }
  }, g2 = () => {
    for (let e3 of [...u2.keys()]) m2(e3), c2(i2(e3));
  }, _2 = (t2, n3) => {
    let a3 = d2.get(t2.id) ?? m2(t2.id);
    if (a3 && e2.scene.getScene(i2(t2.id)) === a3) {
      let o4 = f2.delete(t2.id);
      d2.delete(t2.id), r2.set(t2.id, a3), e2.scene.isSleeping(i2(t2.id)) && e2.scene.wake(i2(t2.id)), (o4 || a3.definition !== t2 || (p2.get(t2.id) ?? ``) !== n3 || a3.win?.broken) && a3.rebuild(t2), a3.wakeUp();
      return;
    }
    c2(i2(t2.id));
    let o3 = new oo(t2);
    r2.set(t2.id, o3), e2.scene.add(i2(t2.id), o3, true);
  }, v2 = (e3) => {
    let t2 = r2.get(e3);
    t2 && (r2.delete(e3), d2.set(e3, t2), t2.close(() => h2(e3, t2)));
  }, y2 = ``, b2 = /* @__PURE__ */ new Map(), C2 = V(() => {
    let e3 = typeof n2 == `function` ? n2() : n2, i3 = so(), a3 = y2 !== `` && i3 !== y2;
    y2 = i3;
    let o3 = e3.map((e4) => e4.open ? e4.open() : !!de.windows[e4.id]), c3 = e3.map((e4) => e4.sig?.() ?? ``);
    for (let e4 of r2.keys()) de.z[e4];
    t(() => {
      if (a3) {
        g2();
        for (let e4 of d2.keys()) f2.add(e4);
      }
      e3.forEach((e4, t2) => {
        let n3 = o3[t2];
        if (n3 && r2.has(e4.id) && (a3 || r2.get(e4.id).definition !== e4)) {
          let t3 = r2.get(e4.id);
          a3 && t3.win && (t3.win.root.pos = null, t3.win.root.moved = false), t3.rebuild(e4, a3);
        } else n3 && r2.has(e4.id) && b2.get(e4.id) !== c3[t2] && r2.get(e4.id).rebuild();
        b2.set(e4.id, c3[t2]), n3 && !r2.has(e4.id) && _2(e4, c3[t2]), n3 && p2.set(e4.id, c3[t2]), !n3 && r2.has(e4.id) && v2(e4.id);
      });
      for (let e4 of r2.values()) e4.win?.root.dirty();
      s2();
    });
  }), w2 = (e3) => {
    let t2 = e3.sys.settings.key;
    return t2.startsWith(`win:`) && !e3.sys.isSleeping() || o2.includes(t2);
  }, T2 = () => {
    if (!r2.size) return;
    let t2 = e2.scene.scenes, n3 = -1, i3 = t2.length;
    t2.forEach((e3, t3) => {
      w2(e3) ? i3 = Math.min(i3, t3) : n3 = t3;
    }), n3 > i3 && s2();
  };
  e2.events.on(q.Core.Events.POST_STEP, T2);
  let E2 = jn(() => {
    let e3 = a2().at(-1);
    return e3 && r2.get(e3)?.win?.frame || null;
  });
  return () => {
    C2(), E2(), e2.events.off(q.Core.Events.POST_STEP, T2);
    for (let e3 of [...r2.keys()]) r2.delete(e3), c2(i2(e3));
    for (let e3 of [...d2.keys()]) d2.delete(e3), c2(i2(e3));
    g2();
  };
}
function lo(e2, t2, n2) {
  if (!e2.shown || e2.tappable) return false;
  if (e2 instanceof I) {
    let r2 = e2.x + e2.w;
    for (let n3 = e2.parent; n3 && n3 !== t2; n3 = n3.parent) r2 += n3.x;
    return r2 > n2;
  }
  return e2.kids.some((e3) => lo(e3, t2, n2));
}
export { yi as $, tr as $t, wa as A, ai as At, Ci as B, Cr as Bt, Ha as C, si as Ct, va as D, ti as Dt, Sa as E, Dr as Et, xa as F, Hr as Ft, Fi as G, sr as Gt, Ti as H, vr as Ht, Gi as I, Fr as It, ji as J, or as Jt, hi as K, ur as Kt, ya as L, Lr as Lt, Ba as M, ri as Mt, Oa as N, Pr as Nt, _a as O, oi as Ot, Ki as P, Vr as Pt, bi as Q, Qn as Qt, ga as R, yr as Rt, La as S, Xr as St, Va as T, Ir as Tt, di as U, Sr as Ut, gi as V, wr as Vt, fi as W, br as Wt, Oi as X, er as Xt, zi as Y, $n as Yt, Mi as Z, rr as Zt, Xi as _, Er as _t, Xa as a, Y as an, ci as at, ca as b, Or as bt, la as c, Ii as ct, Ui as d, Ri as dt, nr as en, xi as et, Qi as f, Vi as ft, Yi as g, Yr as gt, ea as h, Gr as ht, Ga as i, Gn as in, $ as it, Ca as j, ni as jt, na as k, ei as kt, Wi as l, Li as lt, Ji as m, Ar as mt, ro as n, Yn as nn, li as nt, Ya as o, Un as on, ui as ot, Ua as p, Bi as pt, wi as q, dr as qt, co as r, Ln as rn, _i as rt, da as s, Vn as sn, Hi as st, no as t, ar as tn, Si as tt, Ia as u, vi as ut, ta as v, $r as vt, za as w, Rr as wt, fa as x, Ur as xt, ha as y, Tr as yt, Pi as z, Z as zt };
