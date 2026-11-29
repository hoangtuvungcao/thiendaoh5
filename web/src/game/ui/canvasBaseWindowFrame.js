// Thiên Kiếp Lục — src/game/ui/canvasBaseWindowFrame.js
import { adminWindow as localAdminWindow } from "../plugins/gameAdminNovember.js";
const __vite__mapDeps = () => [];
import { r as e } from "../core/rolldownRuntime.js";
import { U as t } from "../core/client.js";
import { wt as n } from "../data/nguyenThan.js";
import { Qa as r, Ud as i, Us as a, Xh as o, Yh as s, af as c, hc as l, ml as u, rf as d, zl as f } from "../data/maps.v2.js";
import { Ns as p, t as m } from "../core/preloadHelper.js";
import { C as h, _ as g, g as _ } from "../network/track.v2.js";
import { c as v, i as ee, l as y, n as b, o as x } from "../data/artIndex.v2.js";
import { f as S, p as C } from "../core/settings.js";
import { S as w, _ as T, d as E, s as te, v as D, y as O } from "../core/t.js";
import { r as k, t as A } from "../core/gameSessionStore.js";
import { c as ne, m as re, o as ie, p as ae } from "../core/uiScale.js";
import { d as oe, n as se, s as ce, t as le } from "../engine/tex.v2.js";
import { t as ue } from "../core/art.v2.js";
import { d as de, f as fe, i as pe, n as me } from "../core/windows.js";
import { t as he } from "../data/names.js";
import "../data/shared.v2.js";
import { An as ge, Fn as _e, In as ve, Ns as ye, ka as be } from "../network/net.v2.js";
import { l as xe } from "./copy.v2.js";
import { a as Se, c as Ce, d as we, f as j, l as Te, n as M, o as N, r as P } from "./theme.js";
import { n as Ee, t as De } from "../engine/motion.js";
import { D as Oe, G as ke, R as Ae, S as je, b as Me, c as Ne, f as Pe, i as Fe, n as Ie, s as F, tt as Le, u as Re } from "../core/assets.v2.js";
import { t as ze } from "../engine/phaser.js";
import { n as Be, r as Ve, t as He } from "../engine/headAxis.js";
import { F as Ue, H as We, I as Ge, N as Ke, O as qe, P as Je, R as Ye, a as Xe, d as Ze, f as Qe, g as $e, i as I, k as et, m as tt, n as L, o as nt, r as R, v as rt, y as it } from "./node.js";
import { r as z } from "./parts.v2.js";
import { l as at, o as ot, r as st } from "../core/art.v3.js";
import { E as ct, F as lt, M as ut, N as dt, P as ft, _ as pt, c as mt, g as ht, p as gt, t as _t } from "./layout.v2.js";
import { D as vt, F as B, M as yt, N as bt, O as xt, P as St, S as Ct, T as wt, d as Tt, g as Et, j as V, o as Dt, p as Ot, s as kt, x as H, y as At } from "./pop.v2.js";
import { a as U, c as jt, d as Mt, l as Nt, n as Pt, o as Ft, r as It, u as Lt } from "./scroll.v2.js";
import { t as Rt } from "./portrait.v2.js";
import { D as zt, E as Bt, O as Vt, S as Ht, T as Ut, b as Wt, c as Gt, d as Kt, f as qt, j as Jt, l as Yt, n as Xt, o as Zt, p as Qt, s as $t, t as W, v as en, y as tn } from "./controls.js";
import { a as nn, n as rn, o as an, r as on, t as G } from "../data/money.v2.js";
import { r as sn } from "../core/palette.js";
import { Dt as cn, M as ln, X as un, Y as dn, Z as fn, i as pn, kt as mn, mt as hn, q as gn, t as _n } from "../data/item.js";
import { touchFont, touchRoleFont, touchUnits } from "./touchUiMetrics.js";
var K = e(ze(), 1);
function vn(e2) {
  let t2 = [], n2 = (e3) => {
    for (let r2 of e3 instanceof It ? [...e3.kids, e3.content] : e3.kids) r2.shown && r2.c.visible && (r2.tappable && t2.push(r2), n2(r2));
  };
  return n2(e2), t2;
}
function yn(e2, t2, n2) {
  if (!e2.length) return null;
  let r2 = t2 === null ? -1 : e2.indexOf(t2);
  return r2 < 0 ? e2[n2 > 0 ? 0 : e2.length - 1] : e2[(r2 + n2 + e2.length) % e2.length];
}
var q = null, bn = null, xn = false, Sn = () => {
  xn = true;
}, Cn = () => {
  bn?.destroy(), bn = null, q = null;
}, wn = (e2) => !!e2 && !!e2.c.scene && e2.shown && e2.c.visible;
function Tn(e2) {
  bn?.destroy();
  let t2 = e2.k, n2 = e2.w * t2, r2 = e2.h * t2, i2 = e2.tapRound ? Math.min(n2, r2) / 2 : Math.min(8 * t2, r2 / 2), a2 = 2 * t2;
  bn = e2.scene.add.graphics();
  for (let [e3, o2] of [[11, 0.12], [8, 0.2], [5, 0.32]]) bn.lineStyle(e3 * t2, 16761405, o2).strokeRoundedRect(-a2, -a2, n2 + 2 * a2, r2 + 2 * a2, i2 + a2);
  bn.lineStyle(2.5 * t2, 16777215, 1).strokeRoundedRect(-a2, -a2, n2 + 2 * a2, r2 + 2 * a2, i2 + a2), e2.c.add(bn);
}
function En(e2) {
  let t2 = () => Ot()?.top ?? (xn ? e2() : null), n2 = (e3) => {
    if (e3.ctrlKey || e3.metaKey || e3.altKey || e3.isComposing) return;
    let n3 = document.activeElement;
    if (n3 instanceof HTMLInputElement || n3 instanceof HTMLTextAreaElement || n3 instanceof HTMLSelectElement) return;
    let r3 = t2();
    if (!r3) {
      q && Cn();
      return;
    }
    if (e3.key === `Tab`) {
      let t3 = vn(r3), n4 = yn(t3, wn(q) && t3.includes(q) ? q : null, e3.shiftKey ? -1 : 1);
      if (e3.preventDefault(), e3.stopPropagation(), !n4) return Cn();
      q = n4, Tn(n4), jt(n4);
    } else if ((e3.key === `Enter` || e3.key === ` `) && q) {
      if (!wn(q) || !vn(r3).includes(q)) return Cn();
      e3.preventDefault(), e3.stopPropagation();
      let t3 = q;
      t3.sound && h.sfx(`click`), t3.tapNow(), wn(t3) || Cn();
    }
  }, r2 = () => {
    xn = false, q && Cn();
  };
  return addEventListener(`keydown`, n2, { capture: true }), addEventListener(`pointerdown`, r2, { capture: true }), () => {
    removeEventListener(`keydown`, n2, { capture: true }), removeEventListener(`pointerdown`, r2, { capture: true }), Cn();
  };
}
var Dn = {}, On = {}, kn = (e2, t2) => e2 === `npc` ? On[t2 ?? ``] : Dn[e2], An = (e2) => `ui/window-${e2 === `topup` ? `treasure` : e2}`, jn = (e2, t2) => e2 && !t2 ? e2 === `notice` ? 84 : 48 : 38, Mn = { notice: { src: `studio/docs/art/design/shell-hd/notice.webp`, roof: { x: 488, y: 192, w: 2376, h: 194 }, capL: 740, P: 88, capR: 2518, plaque: { x: 1276, y: 208, w: 808, h: 144 }, body: { x: 556, y: 368, w: 2238, h: 1330 }, slice: { l: 90, r: 92, t: 44, b: 74 }, deco: { rect: { x: 630, y: 1462, w: 262, h: 200 }, mirror: 0.6 }, panel: { x0: 571, x1: 2775, y0: 184, paper: 384, inner: [630, 2716], bottom: 1683 }, innerR: 10, closeX: 2638, cut: { text: { x0: 1492, x1: 1860, y0: 240, y1: 326 }, close: { cx: 2638, cy: 304, r: 0, dx: 0 }, paper: { x0: 630, x1: 2716, y0: 412, y1: 1660, edge: 0, edgeRow: 1400, shadeCol: 1600, shadeRows: 0, sample: { x: 940, y: 1430, w: 280, h: 150 } }, seeds: [`blue`, `gold`, `wood`, `tileLight`], caps: [{ x: 556, y: 368, w: 114, h: 84 }, { x: 2676, y: 368, w: 118, h: 84 }, { x: 556, y: 1620, w: 114, h: 78 }, { x: 2676, y: 1620, w: 118, h: 78 }] } }, common: { src: `studio/docs/art/design/shell-hd/common-v2.webp`, roof: { x: 455, y: 146, w: 2930, h: 268 }, capL: 1270, P: 10, capR: 2559, plaque: { x: 1285, y: 32, w: 1270, h: 382 }, body: { x: 490, y: 388, w: 2861, h: 1677 }, slice: { l: 278, r: 277, t: 94, b: 204 }, panel: { x0: 524, x1: 3317, y0: 190, paper: 414, inner: [611, 3230], bottom: 2056 }, innerR: 58, titleW: 654, closeX: 3227, cut: { text: { x0: 1770, x1: 2070, y0: 257, y1: 346 }, close: { cx: 3227, cy: 304, r: 0, dx: 0 }, paper: { x0: 614, x1: 3227, y0: 418, y1: 1970, edge: 0, edgeRow: 1048, shadeCol: 1920, shadeRows: 0, sample: { x: 1420, y: 1941, w: 1e3, h: 26 } }, caps: [{ x: 611, y: 418, w: 161, h: 68 }, { x: 3071, y: 418, w: 160, h: 68 }, { x: 611, y: 1858, w: 161, h: 116 }, { x: 3071, y: 1858, w: 160, h: 116 }], seeds: [`gold`, `warm`, `navy`], wall: 0 } }, welfare: { src: `studio/docs/art/design/shell-hd/welfare-v2.webp`, roof: { x: 506, y: 181, w: 2827, h: 236 }, capL: 1122, P: 10, capR: 2708, plaque: { x: 1136, y: 17, w: 1568, h: 400 }, body: { x: 503, y: 391, w: 2833, h: 1648 }, slice: { l: 350, r: 348, t: 185, b: 186 }, panel: { x0: 550, x1: 3290, y0: 271, paper: 417, inner: [611, 3229], bottom: 2030 }, innerR: 78, titleW: 624, closeX: 3200, cut: { text: { x0: 1770, x1: 2070, y0: 296, y1: 391 }, close: { cx: 3200, cy: 346, r: 0, dx: 0 }, paper: { x0: 614, x1: 3226, y0: 421, y1: 1960, edge: 0, edgeRow: 1028, shadeCol: 1920, shadeRows: 0, sample: { x: 1420, y: 1931, w: 1e3, h: 26 } }, caps: [{ x: 611, y: 421, w: 246, h: 159 }, { x: 2985, y: 421, w: 245, h: 159 }, { x: 611, y: 1850, w: 246, h: 114 }, { x: 2985, y: 1850, w: 245, h: 114 }], seeds: [`red`, `gold`, `warm`, `pink`, `ivory`], wall: 0 } }, activity: { src: `studio/docs/art/design/shell-hd/activity-v2.webp`, roof: { x: 436, y: 181, w: 2967, h: 238 }, capL: 1368, P: 10, capR: 2461, plaque: { x: 1383, y: 45, w: 1074, h: 374 }, body: { x: 433, y: 393, w: 2973, h: 1626 }, slice: { l: 290, r: 290, t: 360, b: 216 }, panel: { x0: 529, x1: 3311, y0: 157, paper: 419, inner: [601, 3241], bottom: 2004 }, innerR: 58, titleW: 594, closeX: 3221, cut: { text: { x0: 1770, x1: 2070, y0: 272, y1: 303 }, close: { cx: 3221, cy: 290, r: 0, dx: 0 }, paper: { x0: 604, x1: 3238, y0: 423, y1: 1929, edge: 0, edgeRow: 1032, shadeCol: 1920, shadeRows: 0, sample: { x: 1420, y: 1900, w: 1e3, h: 26 } }, caps: [{ x: 601, y: 423, w: 176, h: 400 }, { x: 2834, y: 423, w: 408, h: 400 }, { x: 601, y: 1800, w: 176, h: 133 }, { x: 2834, y: 1800, w: 408, h: 133 }], seeds: [`wood`, `jade`, `gold`, `red`, `warm`], wall: 0 } }, treasure: { src: `studio/docs/art/design/shell-hd/treasure-v2.webp`, roof: { x: 491, y: 203, w: 2858, h: 248 }, capL: 1192, P: 10, capR: 2638, plaque: { x: 1206, y: 4, w: 1428, h: 447 }, body: { x: 492, y: 425, w: 2854, h: 1623 }, slice: { l: 277, r: 273, t: 297, b: 235 }, panel: { x0: 552, x1: 3288, y0: 245, paper: 451, inner: [626, 3213], bottom: 2038 }, innerR: 58, titleW: 656, closeX: 3198, cut: { text: { x0: 1770, x1: 2070, y0: 311, y1: 385 }, close: { cx: 3198, cy: 350, r: 0, dx: 0 }, paper: { x0: 629, x1: 3210, y0: 455, y1: 1967, edge: 0, edgeRow: 1026, shadeCol: 1920, shadeRows: 0, sample: { x: 1420, y: 1938, w: 1e3, h: 26 } }, caps: [{ x: 626, y: 455, w: 147, h: 271 }, { x: 3070, y: 455, w: 144, h: 271 }, { x: 626, y: 1810, w: 147, h: 161 }, { x: 3070, y: 1810, w: 144, h: 161 }], seeds: [`red`, `gold`], wall: 0 } }, cultivation: { src: `studio/docs/art/design/shell-hd/cultivation-v2.webp`, roof: { x: 245, y: 211, w: 3351, h: 195 }, capL: 1346, P: 10, capR: 2486, plaque: { x: 1360, y: 27, w: 1122, h: 379 }, body: { x: 243, y: 380, w: 3353, h: 1696 }, slice: { l: 349, r: 364, t: 111, b: 245 }, panel: { x0: 295, x1: 3545, y0: 238, paper: 406, inner: [362, 3478], bottom: 2062 }, innerR: 75, titleW: 581, closeX: 3455, cut: { text: { x0: 1771, x1: 2071, y0: 288, y1: 355 }, close: { cx: 3455, cy: 324, r: 0, dx: 0 }, paper: { x0: 365, x1: 3475, y0: 410, y1: 1984, edge: 0, edgeRow: 1051, shadeCol: 1921, shadeRows: 0, sample: { x: 1421, y: 1955, w: 1e3, h: 26 } }, caps: [{ x: 362, y: 410, w: 234, h: 85 }, { x: 3229, y: 410, w: 250, h: 85 }, { x: 362, y: 1828, w: 234, h: 160 }, { x: 3229, y: 1828, w: 250, h: 160 }], seeds: [`jade`, `gold`, `ivory`, `warm`], wall: 0 } }, workshop: { src: `studio/docs/art/design/shell-hd/workshop-v2.webp`, roof: { x: 512, y: 297, w: 2816, h: 204 }, capL: 1372, P: 10, capR: 2457, plaque: { x: 1387, y: 0, w: 1066, h: 501 }, body: { x: 518, y: 475, w: 2804, h: 1617 }, slice: { l: 276, r: 283, t: 251, b: 270 }, panel: { x0: 571, x1: 3269, y0: 295, paper: 501, inner: [657, 3183], bottom: 2081 }, innerR: 60, titleW: 688, closeX: 3179, cut: { text: { x0: 1770, x1: 2070, y0: 357, y1: 439 }, close: { cx: 3179, cy: 400, r: 0, dx: 0 }, paper: { x0: 660, x1: 3180, y0: 505, y1: 1987, edge: 0, edgeRow: 1046, shadeCol: 1920, shadeRows: 0, sample: { x: 1420, y: 1958, w: 1e3, h: 26 } }, caps: [{ x: 657, y: 505, w: 141, h: 225 }, { x: 3036, y: 505, w: 148, h: 225 }, { x: 657, y: 1819, w: 141, h: 172 }, { x: 3036, y: 1819, w: 148, h: 172 }], seeds: [`wood`, `bronze`, `gold`, `warm`], wipe: [{ cx: 1172, cy: 2036, r: 40, dx: 90 }, { cx: 1681, cy: 2036, r: 40, dx: 90 }, { cx: 2179, cy: 2036, r: 40, dx: 90 }, { cx: 2668, cy: 2036, r: 40, dx: -90 }], wall: 0 } }, battle: { src: `studio/docs/art/design/shell-hd/battle.webp`, roof: { x: 728, y: 280, w: 2388, h: 210 }, capL: 1038, P: 116, capR: 2662, plaque: { x: 1200, y: 280, w: 1454, h: 212 }, body: { x: 752, y: 472, w: 2364, h: 1482 }, slice: { l: 236, r: 256, t: 384, b: 234 }, panel: { x0: 822, x1: 3021, y0: 242, paper: 488, inner: [872, 2971], bottom: 1946 }, innerR: 65, closeX: 2884, cut: { text: { x0: 1382, x1: 2472, y0: 328, y1: 408 }, close: { cx: 2884, cy: 420, r: 0, dx: 0 }, paper: { x0: 872, x1: 2971, y0: 490, y1: 1900, edge: 0, edgeRow: 1400, shadeCol: 2200, shadeRows: 0, sample: { x: 2150, y: 1810, w: 200, h: 80 } }, seeds: [`navy`, `gold`, `red`], caps: [{ x: 752, y: 472, w: 480, h: 378 }, { x: 2611, y: 472, w: 505, h: 378 }, { x: 752, y: 1540, w: 480, h: 414 }, { x: 2611, y: 1540, w: 505, h: 414 }], wall: 0 } }, topup: { src: `studio/docs/art/design/shell-hd/topup.webp`, roof: { x: 780, y: 184, w: 2260, h: 172 }, capL: 1240, P: 60, capR: 2680, plaque: { x: 1344, y: 172, w: 1152, h: 198 }, body: { x: 770, y: 338, w: 2320, h: 1754 }, slice: { l: 310, r: 330, t: 270, b: 368 }, panel: { x0: 867, x1: 2970, y0: 234, paper: 354, inner: [912, 2925], bottom: 2067 }, innerR: 61, closeX: 2946, cut: { text: { x0: 1700, x1: 2144, y0: 248, y1: 344 }, close: { cx: 2946, cy: 288, r: 0, dx: 0 }, paper: { x0: 912, x1: 2925, y0: 370, y1: 2032, edge: 0, edgeRow: 1200, shadeCol: 1920, shadeRows: 0, sample: { x: 1120, y: 372, w: 1600, h: 24 } }, seeds: [`wood`, `warm`, `jade`], caps: [{ x: 770, y: 338, w: 502, h: 392 }, { x: 2565, y: 338, w: 525, h: 392 }, { x: 770, y: 1672, w: 502, h: 420 }, { x: 2565, y: 1672, w: 525, h: 420 }] } }, mystic: { src: `studio/docs/art/design/shell-hd/mystic.webp`, roof: { x: 620, y: 232, w: 2612, h: 158 }, capL: 1120, P: 60, capR: 2740, plaque: { x: 1392, y: 258, w: 1056, h: 124 }, body: { x: 620, y: 378, w: 2600, h: 1624 }, slice: { l: 356, r: 330, t: 180, b: 190 }, panel: { x0: 686, x1: 3156, y0: 262, paper: 388, inner: [730, 3113], bottom: 1978 }, innerR: 61, closeX: 3124, cut: { text: { x0: 1610, x1: 2230, y0: 276, y1: 382 }, close: { cx: 3124, cy: 322, r: 0, dx: 0 }, paper: { x0: 730, x1: 3113, y0: 408, y1: 1910, edge: 0, edgeRow: 460, shadeCol: 2600, shadeRows: 0, sample: { x: 1240, y: 408, w: 1e3, h: 16 } }, seeds: [`lavender`, `warm`, `ivory`, `bronze`], capSeeds: [`lavender`, `warm`, `ivory`], caps: [{ x: 620, y: 378, w: 470, h: 390 }, { x: 2753, y: 378, w: 467, h: 390 }, { x: 620, y: 1550, w: 470, h: 452 }, { x: 2753, y: 1550, w: 467, h: 452 }] } }, showcase: { src: `studio/docs/art/design/shell-hd/showcase.webp`, roof: { x: 568, y: 202, w: 2714, h: 208 }, capL: 1240, P: 10, capR: 2600, plaque: { x: 1250, y: 202, w: 1340, h: 194 }, body: { x: 600, y: 384, w: 2640, h: 1674 }, slice: { l: 200, r: 200, t: 464, b: 264 }, panel: { x0: 660, x1: 3182, y0: 222, paper: 396, inner: [702, 3138], bottom: 2038 }, innerR: 41, closeX: 3150, cut: { text: { x0: 1660, x1: 2180, y0: 260, y1: 366 }, close: { cx: 3150, cy: 320, r: 0, dx: 0 }, paper: { x0: 702, x1: 3138, y0: 412, y1: 1992, edge: 0, edgeRow: 1e3, shadeCol: 1920, shadeRows: 0, sample: { x: 1240, y: 1720, w: 500, h: 32 } }, seeds: [`teal`, `jade`, `ivory`, `gold`], caps: [{ x: 600, y: 384, w: 462, h: 388 }, { x: 2778, y: 384, w: 462, h: 388 }, { x: 600, y: 1632, w: 462, h: 426 }, { x: 2778, y: 1632, w: 462, h: 426 }], wall: 0 } }, character: { src: `studio/docs/art/design/shell-hd/character-v2.webp`, roof: { x: 356, y: 224, w: 3129, h: 187 }, capL: 1300, P: 10, capR: 2531, plaque: { x: 1315, y: 36, w: 1212, h: 375 }, body: { x: 360, y: 385, w: 3121, h: 1706 }, slice: { l: 304, r: 278, t: 554, b: 174 }, panel: { x0: 403, x1: 3438, y0: 249, paper: 411, inner: [493, 3349], bottom: 2075 }, innerR: 85, titleW: 486, closeX: 3348, cut: { text: { x0: 1771, x1: 2071, y0: 296, y1: 364 }, close: { cx: 3348, cy: 332, r: 0, dx: 0 }, paper: { x0: 496, x1: 3346, y0: 415, y1: 2e3, edge: 0, edgeRow: 1063, shadeCol: 1921, shadeRows: 0, sample: { x: 1421, y: 1971, w: 1e3, h: 26 } }, caps: [{ x: 493, y: 415, w: 175, h: 528 }, { x: 3200, y: 415, w: 150, h: 528 }, { x: 493, y: 1914, w: 175, h: 90 }, { x: 3200, y: 1914, w: 150, h: 90 }], seeds: [`blue`, `teal`, `gold`, `ivory`, `jade`], wall: 0 } }, inventory: { src: `studio/docs/art/design/shell-hd/inventory-v2.webp`, roof: { x: 517, y: 251, w: 2805, h: 208 }, capL: 1008, P: 10, capR: 2821, plaque: { x: 1023, y: 18, w: 1794, h: 441 }, body: { x: 557, y: 433, w: 2726, h: 1628 }, slice: { l: 243, r: 245, t: 271, b: 166 }, panel: { x0: 587, x1: 3252, y0: 279, paper: 459, inner: [651, 3188], bottom: 2057 }, innerR: 92, titleW: 650, closeX: 3162, cut: { text: { x0: 1770, x1: 2070, y0: 332, y1: 405 }, close: { cx: 3162, cy: 371, r: 0, dx: 0 }, paper: { x0: 654, x1: 3185, y0: 463, y1: 1990, edge: 0, edgeRow: 1039, shadeCol: 1920, shadeRows: 0, sample: { x: 1420, y: 1961, w: 1e3, h: 26 } }, caps: [{ x: 651, y: 463, w: 153, h: 245 }, { x: 3035, y: 463, w: 154, h: 245 }, { x: 651, y: 1892, w: 153, h: 102 }, { x: 3035, y: 1892, w: 154, h: 102 }], seeds: [`blue`, `navy`, `gold`, `red`, `warm`], wall: 0 } }, skills: { src: `studio/docs/art/design/shell-hd/skills-v2.webp`, roof: { x: 425, y: 95, w: 2989, h: 343 }, capL: 1338, P: 10, capR: 2491, plaque: { x: 1353, y: 20, w: 1134, h: 418 }, body: { x: 422, y: 412, w: 2995, h: 1657 }, slice: { l: 267, r: 267, t: 268, b: 171 }, panel: { x0: 475, x1: 3364, y0: 268, paper: 438, inner: [544, 3295], bottom: 2056 }, innerR: 85, titleW: 597, closeX: 3274, cut: { text: { x0: 1770, x1: 2070, y0: 318, y1: 387 }, close: { cx: 3274, cy: 355, r: 0, dx: 0 }, paper: { x0: 547, x1: 3292, y0: 442, y1: 1983, edge: 0, edgeRow: 1044, shadeCol: 1920, shadeRows: 0, sample: { x: 1420, y: 1954, w: 1e3, h: 26 } }, caps: [{ x: 544, y: 442, w: 149, h: 242 }, { x: 3147, y: 442, w: 149, h: 242 }, { x: 544, y: 1895, w: 149, h: 92 }, { x: 3147, y: 1895, w: 149, h: 92 }], seeds: [`teal`, `bronze`, `gold`, `red`, `warm`], wall: 0 } }, map: { src: `studio/docs/art/design/shell-hd/map-v2.webp`, roof: { x: 509, y: 262, w: 2819, h: 194 }, capL: 1282, P: 10, capR: 2546, plaque: { x: 1296, y: -1, w: 1246, h: 457 }, body: { x: 530, y: 430, w: 2777, h: 1604 }, slice: { l: 219, r: 218, t: 305, b: 162 }, panel: { x0: 588, x1: 3251, y0: 248, paper: 456, inner: [674, 3166], bottom: 2028 }, innerR: 38, titleW: 563, closeX: 3161, cut: { text: { x0: 1769, x1: 2069, y0: 317, y1: 387 }, close: { cx: 3161, cy: 354, r: 0, dx: 0 }, paper: { x0: 677, x1: 3163, y0: 460, y1: 1950, edge: 0, edgeRow: 1016, shadeCol: 1919, shadeRows: 0, sample: { x: 1419, y: 1921, w: 1e3, h: 26 } }, caps: [{ x: 674, y: 460, w: 79, h: 279 }, { x: 3086, y: 460, w: 81, h: 279 }, { x: 674, y: 1869, w: 79, h: 85 }, { x: 3086, y: 1869, w: 81, h: 85 }], seeds: [`teal`, `jade`, `gold`, `warm`, `red`, `bronze`], wall: 0 } }, market: { src: `studio/docs/art/design/shell-hd/market-v2.webp`, roof: { x: 496, y: 117, w: 2849, h: 210 }, capL: 1043, P: 258, capR: 2671, plaque: { x: 1396, y: 50, w: 1048, h: 292 }, body: { x: 517, y: 301, w: 2807, h: 1771 }, slice: { l: 240, r: 240, t: 293, b: 184 }, panel: { x0: 569, x1: 3272, y0: 85, paper: 327, inner: [656, 3185], bottom: 2059 }, innerR: 14, titleW: 543, closeX: 3182, cut: { text: { x0: 1771, x1: 2071, y0: 187, y1: 225 }, close: { cx: 3182, cy: 208, r: 0, dx: 0 }, paper: { x0: 659, x1: 3182, y0: 331, y1: 1975, edge: 0, edgeRow: 1061, shadeCol: 1921, shadeRows: 0, sample: { x: 1421, y: 1946, w: 1e3, h: 26 } }, caps: [{ x: 656, y: 331, w: 77, h: 267 }, { x: 3109, y: 331, w: 77, h: 267 }, { x: 656, y: 1885, w: 77, h: 94 }, { x: 3109, y: 1885, w: 77, h: 94 }], seeds: [`wood`, `red`, `gold`, `warm`, `bronze`], drop: [{ x: 1396, y: 190, w: 116, h: 152 }, { x: 2330, y: 190, w: 114, h: 152 }, { x: 1512, y: 327, w: 373, h: 15 }, { x: 1962, y: 327, w: 368, h: 15 }], wall: 0 } }, quests: { src: `studio/docs/art/design/shell-hd/quests-v2.webp`, roof: { x: 263, y: 77, w: 3315, h: 257 }, capL: 920, P: 10, capR: 2911, plaque: { x: 935, y: 42, w: 1972, h: 292 }, body: { x: 290, y: 308, w: 3260, h: 1752 }, slice: { l: 300, r: 299, t: 327, b: 269 }, panel: { x0: 365, x1: 3476, y0: 66, paper: 334, inner: [465, 3376], bottom: 2054 }, innerR: 58, titleW: 654, closeX: 3386, cut: { text: { x0: 1771, x1: 2071, y0: 137, y1: 263 }, close: { cx: 3386, cy: 202, r: 0, dx: 0 }, paper: { x0: 468, x1: 3373, y0: 338, y1: 1950, edge: 0, edgeRow: 1051, shadeCol: 1921, shadeRows: 0, sample: { x: 1421, y: 1921, w: 1e3, h: 26 } }, caps: [{ x: 465, y: 338, w: 129, h: 301 }, { x: 3248, y: 338, w: 129, h: 301 }, { x: 465, y: 1788, w: 129, h: 166 }, { x: 3248, y: 1788, w: 129, h: 166 }], seeds: [`wood`, `gold`, `warm`, `red`, `bronze`], wall: 0 } }, rank: { src: `studio/docs/art/design/shell-hd/rank-v2.webp`, roof: { x: 325, y: 215, w: 3190, h: 174 }, capL: 1160, P: 10, capR: 2669, plaque: { x: 1175, y: 39, w: 1490, h: 350 }, body: { x: 322, y: 363, w: 3196, h: 1726 }, slice: { l: 350, r: 350, t: 140, b: 202 }, panel: { x0: 375, x1: 3465, y0: 231, paper: 389, inner: [457, 3384], bottom: 2064 }, innerR: 99, titleW: 619, closeX: 3375, cut: { text: { x0: 1770, x1: 2070, y0: 273, y1: 347 }, close: { cx: 3375, cy: 312, r: 0, dx: 0 }, paper: { x0: 460, x1: 3381, y0: 393, y1: 1974, edge: 0, edgeRow: 1064, shadeCol: 1920, shadeRows: 0, sample: { x: 1420, y: 1945, w: 1e3, h: 26 } }, caps: [{ x: 457, y: 393, w: 618, h: 309 }, { x: 3006, y: 393, w: 379, h: 309 }, { x: 457, y: 1884, w: 618, h: 94 }, { x: 3006, y: 1884, w: 379, h: 94 }], seeds: [`gold`, `warm`, `red`, `ivory`], wall: 0 } }, guild: { src: `studio/docs/art/design/shell-hd/guild-v2.webp`, roof: { x: 522, y: 148, w: 2797, h: 324 }, capL: 1264, P: 10, capR: 2564, plaque: { x: 1278, y: 14, w: 1284, h: 458 }, body: { x: 551, y: 446, w: 2740, h: 1646 }, slice: { l: 260, r: 260, t: 343, b: 217 }, panel: { x0: 609, x1: 3233, y0: 272, paper: 472, inner: [674, 3168], bottom: 2075 }, innerR: 51, titleW: 1009, closeX: 3143, cut: { text: { x0: 1771, x1: 2071, y0: 351, y1: 393 }, close: { cx: 3143, cy: 374, r: 0, dx: 0 }, paper: { x0: 677, x1: 3165, y0: 476, y1: 2002, edge: 0, edgeRow: 1053, shadeCol: 1921, shadeRows: 0, sample: { x: 1421, y: 1973, w: 1e3, h: 26 } }, caps: [{ x: 674, y: 476, w: 598, h: 317 }, { x: 2908, y: 476, w: 261, h: 317 }, { x: 674, y: 1872, w: 598, h: 134 }, { x: 2908, y: 1872, w: 261, h: 134 }], seeds: [`wood`, `jade`, `gold`, `bronze`, `warm`], wall: 0 } }, social: { src: `studio/docs/art/design/shell-hd/social-v2.webp`, roof: { x: 508, y: 232, w: 2825, h: 219 }, capL: 1184, P: 10, capR: 2647, plaque: { x: 1199, y: 26, w: 1444, h: 425 }, body: { x: 511, y: 425, w: 2820, h: 1630 }, slice: { l: 299, r: 275, t: 125, b: 204 }, panel: { x0: 563, x1: 3278, y0: 261, paper: 451, inner: [644, 3197], bottom: 2035 }, innerR: 89, titleW: 724, closeX: 3188, cut: { text: { x0: 1771, x1: 2071, y0: 316, y1: 396 }, close: { cx: 3188, cy: 358, r: 0, dx: 0 }, paper: { x0: 647, x1: 3194, y0: 455, y1: 1954, edge: 0, edgeRow: 1040, shadeCol: 1921, shadeRows: 0, sample: { x: 1421, y: 1925, w: 1e3, h: 26 } }, caps: [{ x: 644, y: 455, w: 170, h: 99 }, { x: 3053, y: 455, w: 145, h: 99 }, { x: 644, y: 1848, w: 170, h: 110 }, { x: 3053, y: 1848, w: 145, h: 110 }], seeds: [`pink`, `jade`, `gold`, `warm`, `red`], wall: 0 } }, server: { src: `studio/docs/art/design/shell-hd/server-v2.webp`, roof: { x: 451, y: 136, w: 2939, h: 338 }, capL: 1160, P: 10, capR: 2672, plaque: { x: 1174, y: 14, w: 1494, h: 460 }, body: { x: 497, y: 448, w: 2847, h: 1627 }, slice: { l: 330, r: 326, t: 164, b: 262 }, panel: { x0: 605, x1: 3237, y0: 252, paper: 474, inner: [725, 3117], bottom: 2049 }, innerR: 0, titleW: 547, closeX: 3147, cut: { text: { x0: 1771, x1: 2071, y0: 318, y1: 408 }, close: { cx: 3147, cy: 365, r: 0, dx: 0 }, paper: { x0: 728, x1: 3114, y0: 478, y1: 1949, edge: 0, edgeRow: 1044, shadeCol: 1921, shadeRows: 0, sample: { x: 1421, y: 1920, w: 1e3, h: 26 } }, caps: [{ x: 725, y: 478, w: 106, h: 138 }, { x: 3015, y: 478, w: 103, h: 138 }, { x: 725, y: 1810, w: 106, h: 143 }, { x: 3015, y: 1810, w: 103, h: 143 }], seeds: [`jade`, `teal`, `ivory`, `gold`], wall: 0 } } };
function Nn(e2) {
  let t2 = 0 + e2.roof.h + 2, n2 = t2 + e2.plaque.h + 2, r2 = n2 + e2.body.h + 2;
  return { roof: 0, plaque: t2, body: n2, deco: r2, w: Math.max(e2.roof.w, e2.body.w, e2.plaque.w), h: r2 + (e2.deco?.rect.h ?? 0) };
}
function Pn(e2, t2, n2) {
  let { x0: r2, x1: i2, y0: a2, paper: o2 } = e2.panel;
  return Math.round(Math.min(n2 ? 46 : 96, (o2 - a2) * Math.min(t2 / (i2 - r2), Fn)));
}
var Fn = 0.275, In = (e2, t2) => {
  let n2 = e2.plaque.h * J(e2, t2);
  return n2 >= 48 ? `lg` : n2 >= 38 ? `md` : `sm`;
}, Ln = (e2, t2) => Math.max(0, (e2.panel.y0 - Math.min(e2.roof.y, e2.plaque.y)) * J(e2, t2)), Rn = (e2, t2) => (e2.titleW ?? e2.plaque.w * 0.8) * J(e2, t2), J = (e2, t2) => t2 / (e2.panel.paper - e2.panel.y0);
function zn(e2, t2) {
  let n2 = J(e2, t2), r2 = e2.panel;
  return [Math.round((r2.inner[0] - r2.x0) * n2), Math.round((r2.x1 - r2.inner[1]) * n2), Math.round((r2.bottom - e2.cut.paper.y1) * n2)];
}
var Bn = (e2, t2) => [Math.round(e2.slice.l * J(e2, t2)), Math.round(e2.slice.r * J(e2, t2))], Vn = (e2, t2) => Math.max(0, (e2.slice.b - (e2.body.y + e2.body.h - e2.cut.paper.y1)) * J(e2, t2)), Hn = (e2) => Mn[e2] ? `ui/shell-${e2}` : An(e2), Un = 2e4;
function Wn(e2, t2, n2) {
  let r2 = Object.assign(document.createElement(`canvas`), { width: t2, height: n2 }), i2 = r2.getContext(`2d`);
  return i2.imageSmoothingQuality = `high`, i2.drawImage(e2, 0, 0, r2.width, r2.height), r2;
}
var Gn = class extends I {
  art = null;
  key = ``;
  roof = null;
  paper = null;
  caps = [];
  identity;
  shell;
  requested = false;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, t2, n2, r2), this.identity = i2, this.shell = i2 ? Mn[i2] : void 0;
  }
  load(e2) {
    this.requested = true;
    let t2 = this.shell, n2 = Hn(e2), r2 = b(n2), i2 = this.scene, a2 = i2.textures, o2 = t2 && this.k * J(t2, Pn(t2, this.w, D.narrow || D.short)) <= 0.5 ? Nn(t2) : null, s2 = `ui:${n2.slice(3)}${o2 ? `:half` : ``}`, c2 = o2 ? o2.w >> 1 : 0, l2 = o2 ? o2.h >> 1 : 0, u2 = (e3) => {
      if (!a2.exists(s2)) {
        if (!e3) return false;
        let t3 = o2 && (e3.width !== c2 || e3.height !== l2) ? Wn(e3, c2, l2) : e3, n3 = a2.addImage(s2, t3);
        o2 && n3 && (n3.customData.tf = 0.5);
      }
      return this.key = s2, it(a2, s2), this.setSkin(`${s2}:ready`, null), true;
    };
    u2(o2 ? null : _(r2)) || (o2 ? le(r2, c2, l2) : ce(r2)).then((e3) => {
      e3 && this.c.active && i2.sys?.textures && (u2(e3), this.root.dirty());
    });
  }
  cloudInset() {
    let e2 = this.shell;
    if (!this.key) return super.cloudInset();
    if (!e2) return [12, 12];
    let t2 = Pn(e2, this.w, D.narrow || D.short), [, n2, r2] = zn(e2, t2);
    return [Math.max(n2, Bn(e2, t2)[1]) + 2, r2 + 2];
  }
  setSkin(e2, t2) {
    super.setSkin(this.key ? `${this.key}:ready` : e2, this.key ? null : t2);
  }
  paint() {
    if (super.paint(), this.w < 1 || this.h < 1) return;
    if (!this.key) {
      this.identity && !this.requested && this.c.visible && tt(this.c.parentContainer, /* @__PURE__ */ new Map()) && this.load(this.identity);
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
    let n2 = Nn(t2), r2 = t2.roof, i2 = t2.panel, a2 = t2.deco, o2 = e2.customData?.tf ?? 1, s2 = (e3) => Math.round(e3 * o2), c2 = (t3, n3, r3, i3, a3) => e2.add(t3, 0, s2(n3), s2(r3), s2(i3), s2(a3));
    e2.has(`paper`) || c2(`paper`, Math.round((i2.inner[0] + i2.inner[1]) / 2) - t2.body.x, n2.body + t2.cut.paper.y0 - t2.body.y + 8, 1 / o2, 1 / o2), e2.has(`body`) || (c2(`capL`, 0, n2.roof, t2.capL - r2.x, r2.h), c2(`tile`, t2.capL - r2.x, n2.roof, t2.P, r2.h), c2(`capR`, t2.capR - r2.x, n2.roof, r2.x + r2.w - t2.capR, r2.h), c2(`plaque`, 0, n2.plaque, t2.plaque.w, t2.plaque.h), c2(`body`, 0, n2.body, t2.body.w, t2.body.h), a2 && c2(`deco`, 0, n2.deco, a2.rect.w, a2.rect.h));
    let l2 = J(t2, Pn(t2, this.w, D.narrow || D.short)), u2 = this.k, d2 = this.scene, f2 = u2 * l2 / o2, p2 = (e3) => (e3 - i2.x0) * l2, m2 = (e3) => (e3 - i2.y0) * l2, h2 = p2(t2.body.x), g2 = m2(t2.body.y), _2 = this.w + (t2.body.x + t2.body.w - i2.x1) * l2 - h2, v2 = this.h + (t2.body.y + t2.body.h - i2.bottom) * l2 - g2;
    if (this.art) this.art.setSize(_2 / l2 * o2, v2 / l2 * o2);
    else {
      let e3 = t2.slice;
      this.paper = d2.add.image(0, 0, this.key, `paper`).setOrigin(0, 0), this.art = d2.add.nineslice(0, 0, this.key, `body`, _2 / l2 * o2, v2 / l2 * o2, s2(e3.l), s2(e3.r), s2(e3.t), s2(e3.b)).setOrigin(0, 0), this.roof = d2.add.tileSprite(0, 0, 1, 1, this.key, `tile`).setOrigin(0, 0);
      let n3 = a2 ? [d2.add.image(0, 0, this.key, `deco`).setOrigin(0, 0), d2.add.image(0, 0, this.key, `deco`).setOrigin(0, 0).setFlipX(true).setVisible(a2.mirror > 0)] : [];
      this.caps = [...[`capL`, `capR`, `plaque`].map((e4) => d2.add.image(0, 0, this.key, e4).setOrigin(0, 0)), ...n3], this.c.addAt([this.paper, this.art, ...n3, this.roof, ...this.caps.slice(0, 3)], 0);
    }
    let ee2 = Pn(t2, this.w, D.narrow || D.short) / 2, y2 = p2(i2.inner[0]), b2 = (i2.x1 - i2.inner[1]) * l2, x2 = (i2.bottom - t2.cut.paper.y1) * l2;
    this.paper.setPosition(y2 * u2, ee2 * u2).setDisplaySize(Math.max(1, (this.w - y2 - b2) * u2), Math.max(1, (this.h - ee2 - x2) * u2)), this.art.setPosition(h2 * u2, g2 * u2).setScale(f2);
    let S2 = p2(t2.capL), C2 = this.w + (r2.x + r2.w - i2.x1) * l2 - (r2.x + r2.w - t2.capR) * l2, w2 = C2 - S2, T2 = w2 / (Math.max(1, Math.round(w2 / (t2.P * l2))) * t2.P * l2);
    this.roof.setPosition(Math.floor(S2 * u2) - 1, m2(r2.y) * u2).setSize(Math.ceil(w2 * u2) + 2, r2.h * l2 * u2).setTileScale(f2 * T2, f2).setTilePosition(-1 / (f2 * T2), 0);
    let [E2, te2, O2, k2, A2] = this.caps;
    if (E2.setScale(f2).setPosition(p2(r2.x) * u2, m2(r2.y) * u2), te2.setScale(f2).setPosition(C2 * u2, m2(r2.y) * u2), O2.setScale(f2).setPosition((this.w - t2.plaque.w * l2) / 2 * u2, m2(t2.plaque.y) * u2), a2 && k2 && A2) {
      let e3 = a2.rect, t3 = this.h - (i2.bottom - (e3.y + e3.h)) * l2, n3 = this.w - (i2.x1 - i2.inner[1]) * l2;
      k2.setScale(f2).setPosition(p2(e3.x) * u2, (t3 - e3.h * l2) * u2), A2.setScale(f2 * a2.mirror).setPosition((n3 - e3.w * l2 * a2.mirror) * u2, (t3 - e3.h * l2 * a2.mirror) * u2);
    }
  }
  destroy() {
    let e2 = this.key, t2 = this.scene.textures;
    this.key = ``, super.destroy(), e2 && setTimeout(() => rt(t2, e2), Un);
  }
}, Kn = [[0, false], [2, false], [1, false], [2, true]];
function qn(e2, t2, n2, r2, i2 = false, a2 = false) {
  let o2 = t2 * r2 * Ve(e2), s2 = t2 / F.h;
  if (!e2.startsWith(`char/`)) return null;
  let c2 = e2.replace(/^char\//, `idle/`), l2 = x(c2) ? c2 : ``, u2 = l2 || e2.replace(/^char\//, `anim/`);
  if (!i2 && x(u2) && o2 <= F.h) {
    let e3 = y(u2) && o2 <= F.h * 0.5, t3 = e3 ? 0.5 : 1, r3 = l2 ? [Pe.down, Pe.up, Pe.side][n2] ?? 0 : ([Ie.walk.down, Ie.walk.up, Ie.walk.side][n2] ?? 0) + 1, i3 = r3 % 4 * Fe.w + (Fe.w - F.w) / 2, a3 = Math.floor(r3 / 4) * Fe.h + Fe.h - F.h, c3 = (Fe.w - F.w) / 2 - 6, d2 = Fe.h - F.h - 2;
    return { url: b(e3 ? `${u2}.s` : u2), sx: (i3 - c3) * t3, sy: (a3 - d2) * t3, sw: (F.w + c3 * 2) * t3, sh: (F.h + d2) * t3, dx: -c3 * s2, dy: -d2 * s2, dw: (F.w + c3 * 2) * s2, dh: (F.h + d2) * s2, kind: u2.slice(0, u2.indexOf(`/`)), set: u2.slice(u2.indexOf(`/`) + 1) };
  }
  return { url: b(o2 > F.h && !a2 && v(e2) ? `${e2}.big` : e2), sx: -n2, sy: 0, sw: -1, sh: -1, dx: 0, dy: 0, dw: F.w * s2, dh: t2, kind: `char`, set: e2.slice(5) };
}
var Jn = /* @__PURE__ */ new WeakSet(), Yn = { t: 0.18, b: 0.12 }, Xn = (e2, t2, n2 = 1) => Math.max(1, Math.floor(Math.min(t2, e2 / (1.18 + n2 - 1)))), Zn = (e2, t2, n2 = 380, r2 = 1) => Xn(t2, Math.min(n2, e2 / 0.95), r2 + Yn.t + Yn.b), Qn = (e2, t2 = 1) => Math.floor(0.78 * e2 / t2), $n = (e2) => e2.sect && e2.gender ? Be(je(e2.sect, e2.gender, e2.realm, e2.outfit)) : 1, er = (e2) => {
  let t2 = 0, n2 = 0;
  for (let r2 = e2; r2; r2 = r2.parent) t2 += r2.c.x, n2 += r2.c.y;
  return [t2, n2];
};
function tr(e2, t2, n2 = 26, r2 = 1) {
  let i2 = e2 * t2 / (F.h / 4), a2 = n2 * i2 / (Ae({ zoom: i2 / ke(e2) }) * t2);
  return Math.max(0, Math.ceil(a2 + 6 - 0.02 * e2 + (r2 - 1) * e2));
}
var nr = class extends R {
  fig;
  back = null;
  bh;
  breath = null;
  live = null;
  bodyFit = C ? null : new At();
  fitN = 0;
  filter = ``;
  wantLive = false;
  ready;
  constructor(e2, t2, r2, i2, a2 = 0, o2, s2, c2 = false) {
    super(e2, { ...t2, w: i2 * 0.95, h: i2 * 1.18 }), this.bh = i2;
    let [l2, d2] = Kn[(a2 % 4 + 4) % 4];
    this.add(new H(e2, { abs: { x: 0, y: 0 }, w: i2 * 0.95, h: i2 * 1.18 }, (e3, t3, n2) => {
      e3.fillStyle = `rgba(20,30,60,0.15)`, e3.beginPath(), e3.ellipse(n2 / 2, i2 * t3 * 1.02, n2 * 0.28, i2 * t3 * 0.045, 0, 0, Math.PI * 2), e3.fill();
    }, 0, () => `hero-shadow`));
    let f2 = r2.sect && r2.sect in n && r2.gender ? je(r2.sect, r2.gender, r2.realm, r2.outfit) : null, p2 = f2 ? qn(f2, i2, l2, e2.k, !!s2 || c2, !!s2?.noBig) : null, h2 = p2 ? Ve(`${p2.kind}/${p2.set}`) : 1;
    if (p2 && h2 !== 1) {
      let e3 = i2 * F.w / F.h / 2;
      p2.dx = e3 + (p2.dx - e3) * h2, p2.dy = i2 + (p2.dy - i2) * h2, p2.dw *= h2, p2.dh *= h2;
    }
    let g2 = r2.back ? u[r2.back] : void 0, _2 = ``;
    for (let e3 = r2.ml ?? 0; e3 > 0 && !_2; e3--) x(`ml/ring-${e3}`) && (_2 = `ml/ring-${e3}`);
    let v2 = r2.back && g2?.slot === `back` && x(`back/${r2.back}`) ? `back/${r2.back}` : ``, ee2 = f2 ? Me(f2) : ``, y2 = r2.outfit ? u[r2.outfit]?.fx : void 0, S2 = Le(!!v2, !!ee2 || !!y2?.aura, r2.realm, r2.ml ?? 0), C2 = S2 === `back` ? v2 : S2 === `outfit` ? ee2 : S2 === `ml` ? _2 : ``, w2 = C2.startsWith(`ml/`), T2 = l2 === 1 && !!C2 && !w2, E2 = i2 * F.w / F.h, te2 = (i2 * 0.95 - E2) / 2, D2 = i2 * 1.18 - 0.16 * i2 - i2, O2 = null, k2 = null, A2 = 0, ne2 = i2 * 0.95, re2 = i2 * 1.18, ie2 = () => {
      if (!k2) return null;
      let e3 = T2 && !g2?.wing, t3 = (w2 ? i2 * Ne.mlW : i2 * Ne.backW * (g2?.size ?? 1)) * (e3 ? Ne.frontK : 1), n2 = t3 * k2.height / k2.width, r3 = te2 + E2 / 2 - (l2 === 2 ? i2 * Ne.backSide : 0), a3 = D2 + i2 * (1 - (e3 ? Ne.frontY : Ne.backY + (w2 ? Ne.mlLift : g2?.lift ?? 0)));
      return { x: r3 - t3 / 2, y: a3 - n2 / 2, w: t3, h: n2 };
    };
    this.fig = this.add(new H(e2, { abs: { x: 0, y: 0 }, w: ne2, h: re2 }, (e3, t3) => {
      e3.save(), d2 && (e3.translate(ne2 * t3, 0), e3.scale(-1, 1)), e3.translate(A2 * t3, 0);
      let n2 = () => {
        let n3 = ie2();
        n3 && k2 && e3.drawImage(this.filter ? at(k2, this.filter) : k2, n3.x * t3, n3.y * t3, n3.w * t3, n3.h * t3);
      };
      if (T2 || n2(), O2 && p2) {
        let { sy: n3 } = p2, { sx: r3, sw: i3, sh: a3 } = p2;
        i3 < 0 && (i3 = O2.width / 3, a3 = O2.height, r3 = -r3 * i3);
        let o3 = (te2 + p2.dx) * t3, s3 = (D2 + p2.dy) * t3, c3 = p2.dw * t3, l3 = p2.dh * t3, u2 = !this.filter && this.bodyFit ? this.bodyFit.get(O2, c3 / i3, () => {
          this.c.active && this.fig.update(`fit${++this.fitN}`);
        }, [r3, n3, i3, a3]) : O2;
        u2 ? u2 === O2 ? e3.drawImage(this.filter ? at(O2, this.filter) : O2, r3, n3, i3, a3, o3, s3, c3, l3) : e3.drawImage(u2, o3, s3, c3, l3) : Ct.miss = true;
      }
      T2 && n2(), e3.restore();
    }, 0)), s2?.liveOnly && (this.fig.c.setAlpha(0), this.kids[0].shown = false), this.fig.blank = !!(p2 || C2);
    let ae2 = p2 ? Oe(p2.set) : ``, oe2 = () => Promise.all([p2 ? ce(p2.url) : null, C2 ? ce(b(C2)) : null, ae2 ? fetch(ae2).then((e3) => e3.ok ? e3.json() : null).catch(() => null) : null]).then(([e3, t3, n2]) => {
      if (!this.c.active) return;
      O2 = e3, k2 = t3, A2 = -He(n2?.[p2.kind], l2) * (i2 / F.h) * h2, this.fig.blank = false;
      let r3 = 0;
      for (let t4 of [e3 && p2 ? { x: te2 + p2.dx, y: D2 + p2.dy, w: p2.dw, h: p2.dh } : null, ie2()]) t4 && (r3 = Math.max(r3, -t4.x, t4.x + t4.w - ne2, -t4.y, t4.y + t4.h - re2));
      this.fig.out = r3 + Math.abs(A2) + 2, this.fig.update(`b${!!e3}|${+!!t3}`);
    });
    this.ready = c2 ? new Promise((e3) => Qe({ scene: this.scene, flushPend: (t3) => this.c.active ? !this.c.visible || !tt(this.c.parentContainer, t3) ? false : (e3(oe2()), true) : (e3(), true) })) : oe2(), this.wantLive = !!(s2 && f2), s2 && f2 && m(async () => {
      let { LiveHero: e3 } = await import("../shared/liveHero.v2.js");
      return { LiveHero: e3 };
    }, []).then(({ LiveHero: e3 }) => {
      if (!this.c.active) return;
      let t3 = this.live = new e3(this.scene.game, r2, i2, this.k, !!s2.mine, a2, !!s2.cosmeticsOnly);
      t3.titleK = s2.titleK ?? 1, t3.titleDrop = s2.titleDrop ?? 0, t3.noBig = !!s2.noBig, t3.stillRealm = !!s2.stillRealm, t3.shown = () => {
        for (let e4 = this.c; e4; e4 = e4.parentContainer) if (!e4.visible) return false;
        return this.scene.sys.isVisible();
      }, t3.frame = () => {
        let e4 = s2.frame?.();
        if (!e4) {
          if (!this.back?.c.active) {
            this.back = null;
            for (let e5 = this.parent; e5 && !this.back; e5 = e5.parent) this.back = e5.kids.find((e6) => Jn.has(e6)) ?? null;
          }
          this.back && (e4 = [this.back, 0, 0, this.back.w, this.back.h]);
        }
        if (!e4 || e4[3] <= 0 || e4[4] <= 0) return null;
        let [n3, r3, i3, a3, o3] = e4, [c3, l3] = er(n3), [u2, d3] = er(this), f3 = this.k;
        return [c3 - u2 + r3 * f3 + t3.ox, l3 - d3 + i3 * f3 + t3.oy, a3 * f3, o3 * f3];
      }, t3.ceil = () => {
        let e4 = s2.ceil?.();
        return !e4?.c.active || !e4.shown ? null : er(e4)[1] - er(this)[1] + e4.h * this.k + t3.oy;
      };
      let n2;
      t3.onBounds = ([e4, r3, i3, a3]) => {
        if (this.c.active) {
          if (!i3 || !a3) {
            n2?.setVisible(false);
            return;
          }
          n2 || (n2 = this.scene.add.image(0, 0, t3.key).setOrigin(0, 0), this.c.addAt(n2, this.c.getIndex(this.fig.c) + 1), this.fig.c.setAlpha(0)), n2.setTexture(t3.key).setPosition(e4 - t3.ox, r3 - t3.oy).setVisible(true);
        }
      };
    });
  }
  breathe(e2 = 0) {
    if (this.breath?.stop(), Ee() || this.wantLive) return;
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
function rr(e2, t2, n2, r2 = 0) {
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
var ir = String.raw`\d(?:[\d.,  ]*\d)?`, ar = new RegExp(String.raw`(${ir})\s*\/\s*(${ir})`);
function or(e2) {
  let t2 = ar.exec(e2);
  return t2 ? [`${e2.slice(0, t2.index)} ${e2.slice(t2.index + t2[0].length)}`.replace(/\s+/g, ` `).replace(/([·—–]) [·—–]/g, `$1`).replace(/^[\s:：—–·-]+|[\s:：—–·-]+$/g, ``), `${t2[1]} / ${t2[2]}`] : [e2, ``];
}
function sr(e2) {
  let t2 = e2.search(/\s*(?:[（(:：、，]|,(?=\s))/);
  return t2 > 0 ? e2.slice(0, t2) : e2;
}
var cr = () => D.touch && D.narrow, lr = typeof navigator > `u` ? null : navigator.virtualKeyboard ?? null, Y = null, ur = { position: `fixed`, left: `0px`, top: `0px`, width: `1px`, height: `1px`, opacity: `0`, border: `0`, padding: `0`, margin: `0`, outline: `none`, boxShadow: `none`, flex: ``, background: `transparent`, color: `transparent`, caretColor: `transparent`, fontSize: `16px`, pointerEvents: `none`, zIndex: `1`, borderRadius: `0` }, dr = { position: `static`, width: `auto`, height: `40px`, opacity: `1`, border: `1.5px solid ${M.gold500}`, padding: `0 10px`, margin: `0`, outline: `none`, flex: `1 1 0`, minWidth: `0`, background: `#ffffff`, color: M.ink900, caretColor: M.ink900, fontSize: `16px`, fontWeight: `700`, fontFamily: P, pointerEvents: `auto`, borderRadius: `${N.md}px`, boxShadow: `inset 0 2px 3px ${j(0.16)}` };
function fr() {
  if (Y) return Y;
  let e2 = document.createElement(`div`), t2 = document.createElement(`span`), n2 = document.createElement(`button`);
  Object.assign(e2.style, { position: `fixed`, left: `0`, right: `0`, top: `0`, display: `none`, alignItems: `center`, gap: `8px`, zIndex: `60`, boxSizing: `border-box`, padding: `8px max(10px, env(safe-area-inset-right)) 8px max(10px, env(safe-area-inset-left))`, background: `#ffffff`, borderRadius: `10px 10px 0 0`, boxShadow: `0 -4px 14px ${j(0.18)}`, fontFamily: P, touchAction: `manipulation` }), Object.assign(t2.style, { flex: `0 1 auto`, maxWidth: `38%`, height: `30px`, lineHeight: `30px`, padding: `0 11px`, borderRadius: `999px`, background: `#ffffff`, color: M.navy900, fontSize: `11.5px`, fontWeight: `700`, whiteSpace: `nowrap`, overflow: `hidden`, textOverflow: `ellipsis`, boxShadow: `0 2px 0 ${M.navy200}, 0 1px 5px ${j(0.14)}` }), Object.assign(n2.style, { flex: `0 0 auto`, height: `40px`, minWidth: `76px`, padding: `0 4px`, color: M.navy900, fontFamily: P, fontSize: `13px`, fontWeight: `800`, whiteSpace: `nowrap`, background: `transparent`, borderStyle: `solid`, borderWidth: `0 14px`, borderImage: `url(${b(`ui/btn-primary`)}) 0 40 fill / 0 14px`, cursor: `pointer` }), n2.type = `button`, e2.append(t2, n2);
  Object.assign(dr, { height: `44px`, minHeight: `44px`, boxSizing: `border-box`, minWidth: `min(160px, 42vw)` });
  Object.assign(t2.style, { height: `44px`, lineHeight: `44px`, fontSize: `14px` });
  Object.assign(n2.style, { height: `44px`, minHeight: `44px`, fontSize: `14px`, boxSizing: `border-box` });
  for (let t3 of [`pointerdown`, `mousedown`]) e2.addEventListener(t3, (e3) => {
    e3.target !== X && e3.preventDefault();
  });
  return n2.addEventListener(`click`, () => {
    if (!Z) return;
    let e3 = gr;
    Z.enter(), gr === e3 && X?.blur();
  }), document.body.appendChild(e2), Y = { box: e2, chip: t2, ok: n2 };
}
var pr = () => Y && Y.box.style.display !== `none` ? Y.box.offsetHeight : 0;
function mr() {
  if (!Y || Y.box.style.display === `none`) return;
  let e2 = typeof visualViewport > `u` || !visualViewport ? 0 : visualViewport.offsetTop;
  Y.box.style.top = `${Math.round(e2 + O.vv - Y.box.offsetHeight)}px`;
}
var X = null, Z = null;
function hr(e2) {
  Z !== e2 && (Z?.lose(), Z = e2);
}
var gr = 0, _r = /* @__PURE__ */ new Set();
function vr() {
  if (X) return X;
  X = document.createElement(`input`), X.type = `text`, X.setAttribute(`autocomplete`, `off`), X.setAttribute(`autocapitalize`, `off`), X.setAttribute(`autocorrect`, `off`), X.spellcheck = false, X.setAttribute(`enterkeyhint`, `done`), Object.assign(X.style, ur), X.addEventListener(`keydown`, (e3) => {
    e3.stopPropagation(), Z && !e3.isComposing && (e3.key === `Enter` ? (e3.preventDefault(), Z.enter()) : e3.key === `Escape` ? (e3.preventDefault(), X.blur()) : e3.key === `Tab` && (e3.preventDefault(), Z.tab(e3.shiftKey ? -1 : 1)));
  }), X.addEventListener(`blur`, () => {
    Z?.lose(), Y && (Y.box.style.display = `none`);
  }), X.addEventListener(`compositionstart`, () => Z?.compose(true)), X.addEventListener(`compositionend`, () => Z?.compose(false)), document.body.appendChild(X);
  let e2 = -1;
  addEventListener(`pointerdown`, (t3) => {
    if (e2 = -1, !Z || t3.target === X || !(t3.target instanceof HTMLCanvasElement)) return;
    let n2 = Z.cssRect();
    (t3.clientX < n2.x || t3.clientY < n2.y || t3.clientX > n2.x + n2.w || t3.clientY > n2.y + n2.h) && (e2 = gr);
  }, { capture: true });
  let t2 = () => {
    let t3 = e2;
    e2 = -1, t3 >= 0 && Z && gr === t3 && X.blur();
  };
  for (let e3 of [`touchend`, `touchcancel`, `mouseup`]) addEventListener(e3, t2);
  return X;
}
var yr = `ui:caret`, br = `ui:sel`, xr = `#8390ab`;
function Sr(e2) {
  for (let [t2, n2] of [[yr, M.ink900], [br, M.blue500]]) {
    if (e2.textures.exists(t2)) continue;
    let r2 = e2.textures.createCanvas(t2, 4, 4);
    r2.context.fillStyle = n2, r2.context.fillRect(0, 0, 4, 4), r2.refresh();
  }
}
var Cr = (e2, t2, n2, r2, i2, a2) => {
  e2.roundRect(t2, n2, r2, i2, Math.max(0, Math.min(a2, r2 / 2, i2 / 2)));
};
function wr(e2, t2, n2, r2, i2 = N.md) {
  let a2 = `ui:well2${n2 ? `F` : ``}${r2 ? `B` : ``}${i2 === N.md ? `` : `r${i2.toFixed(1)}`}@${t2.toFixed(3)}`, o2 = Math.max(8, i2), s2 = Math.ceil(2 * t2) + 1, c2 = s2 + Math.ceil(o2 * t2), l2 = Math.ceil(o2 * t2) * 2 + 4, u2 = l2 + s2 * 2;
  if (e2.textures.exists(a2)) return { key: a2, pad: s2, e: c2 };
  let d2 = e2.textures.createCanvas(a2, u2, u2), f2 = d2.context, p2 = i2 * t2;
  f2.clearRect(0, 0, u2, u2);
  let m2 = 1.5 * t2;
  f2.fillStyle = n2 ? M.gold500 : `#a9c0e2`, f2.beginPath(), Cr(f2, s2 - m2, s2 - m2, l2 + 2 * m2, l2 + 2 * m2, p2 + m2), f2.fill(), f2.fillStyle = r2 ? M.rose500 : `#ffffff`, f2.beginPath(), Cr(f2, s2, s2, l2, l2, p2), f2.fill();
  let h2 = s2 + t2, g2 = l2 - 2 * t2, _2 = p2 - t2;
  return r2 && (f2.fillStyle = `#ffffff`, f2.beginPath(), Cr(f2, h2, h2, g2, g2, _2), f2.fill()), f2.save(), f2.beginPath(), Cr(f2, h2, h2, g2, g2, _2), f2.clip(), f2.fillStyle = `rgba(20, 30, 60, 0.06)`, f2.beginPath(), Cr(f2, h2, h2, g2, g2, _2), Cr(f2, h2 + t2, h2 + t2, g2 - 2 * t2, g2 - 2 * t2, _2 - t2), f2.fill(`evenodd`), f2.shadowColor = `rgba(20, 30, 60, 0.16)`, f2.shadowBlur = 3 * t2, f2.shadowOffsetY = 2 * t2, f2.fillStyle = `#000`, f2.beginPath(), f2.rect(h2 - 40 * t2, h2 - 40 * t2, g2 + 80 * t2, g2 + 80 * t2), Cr(f2, h2, h2, g2, g2, _2), f2.fill(`evenodd`), f2.restore(), d2.refresh(), { key: a2, pad: s2, e: c2 };
}
var Tr = class extends R {
  ns = null;
  st = { focus: false, bad: false };
  set(e2, t2) {
    (e2 !== this.st.focus || t2 !== this.st.bad) && (this.st = { focus: e2, bad: t2 }, this.paint());
  }
  intrinsic() {
    return [this.lay.w ?? 0, this.lay.h ?? 0];
  }
  paint() {
    if (super.paint(), this.w <= 0 || this.h <= 0) return;
    let e2 = this.k, t2 = wr(this.scene, e2, this.st.focus, this.st.bad), n2 = Math.round(this.w * e2) + t2.pad * 2, r2 = Math.round(this.h * e2) + t2.pad * 2;
    this.ns?.texture.key === t2.key ? this.ns.setSize(n2, r2) : (this.ns?.destroy(), this.ns = this.scene.add.nineslice(-t2.pad, -t2.pad, t2.key, void 0, n2, r2, t2.e, t2.e, t2.e, t2.e).setOrigin(0, 0), this.c.addAt(this.ns, 0));
  }
}, Er = class extends R {
  o;
  face;
  txt;
  selTxt;
  caret;
  sel;
  under;
  v = ``;
  a = 0;
  b = 0;
  comp = null;
  dead = false;
  padL;
  padR;
  font;
  px;
  weight;
  tp;
  cnt = null;
  padEnd = 0;
  shift = 0;
  blink = null;
  dragFrom = -1;
  lifted = null;
  vvSeen = 0;
  onUpdate = () => {
    this.sync(), Y?.box.style.display === `flex` ? mr() : D.touch && O.vv !== this.vvSeen && (this.vvSeen = O.vv, this.lift());
  };
  onResize = () => {
    this.scene.time.delayedCall(150, () => this.lift());
  };
  constructor(e2, t2, n2 = {}) {
    let r2 = n2.size ?? `md`, i2 = D.touch, a2 = D.narrow, o2 = r2 === `sm`, s2 = o2 ? a2 ? 30 : 36 : a2 ? 34 : 40, c2 = n2.h ?? (i2 && r2 !== `lg` ? s2 * Ue() * e2.tz / e2.k : o2 ? 28 : r2 === `lg` ? 48 : 38);
    if (i2) c2 = touchUnits(e2, 44, Re, Math.max(c2, t2.h ?? 0));
    super(e2, { h: c2, minW: 40, ...t2, ...i2 ? { h: c2, minW: touchUnits(e2, 44, Re, t2.minW ?? 40), minH: touchUnits(e2, 44, Re, t2.minH ?? 0) } : {} }), this.o = n2, Sr(this.scene), this.face = this.add(new Tr(e2, { abs: { x: 0, y: 0 } })), n2.bare && (this.face.shown = false);
    let l2 = n2.icon ? this.add(new z(e2, gt(e2, o2 ? 13 : 16), n2.icon, M.navy400)) : null;
    if (this.padL = n2.padX ?? (l2 ? o2 ? i2 ? 30 : 28 : 34 : o2 ? i2 ? 10 : 8 : 12), this.padR = n2.padX ?? (o2 ? i2 ? 10 : 8 : 12), this.padEnd = this.padR, n2.count) {
      let t3 = n2.count.px ?? e2.fs(`xs`);
      this.cnt = this.scene.add.text(0, 0, ``, { fontFamily: P, fontSize: `${t3}px`, fontStyle: `700`, color: M.ink500 }).setOrigin(1, 0.5), this.padR += B(`700 ${t3}px ${P}`, `${n2.count.max}/${n2.count.max}`) / e2.k + 8;
    }
    l2 && (l2.lay.abs = { x: o2 ? 8 : 11, y: (c2 - l2.lay.h) / 2 }), this.px = n2.px ?? e2.fs(n2.fs ?? (o2 ? `sm` : r2 === `lg` ? `xl` : `md`)), this.weight = n2.weight ?? 700, this.font = `${this.weight} ${this.px}px ${P}`, this.tp = Math.ceil(2 * Ue());
    if (i2 && a2) this.px = touchFont(14, Re, this.px), this.font = `${this.weight} ${this.px}px ${P}`;
    let u2 = this.scene, d2 = { fontFamily: P, fontSize: `${this.px}px`, fontStyle: String(this.weight), color: M.ink900, padding: { x: this.tp, y: this.tp } };
    this.sel = u2.add.image(0, 0, br).setOrigin(0, 0).setVisible(false), this.under = u2.add.image(0, 0, yr).setOrigin(0, 0).setVisible(false), this.txt = u2.add.text(0, 0, ``, d2).setOrigin(0, 0), this.selTxt = u2.add.text(0, 0, ``, { ...d2, color: `#ffffff` }).setOrigin(0, 0).setVisible(false), this.caret = u2.add.image(0, 0, yr).setOrigin(0, 0).setVisible(false), n2.ink && this.caret.setTexture(`__WHITE`).setTint(K.Display.Color.HexStringToColor(n2.ink[0]).color), this.c.add([this.sel, this.under, this.txt, this.selTxt, this.caret]), this.cnt && this.c.add(this.cnt), this.v = n2.value ?? ``, this.face.set(false, !!n2.invalid), this.c.setInteractive(new K.Geom.Rectangle(0, 0, 1, 1), K.Geom.Rectangle.Contains), this.c.on(K.Input.Events.GAMEOBJECT_POINTER_DOWN, (e3, t3, n3, r3) => {
      if (this.root.onPointerDown?.(), r3.stopPropagation(), this.o.disabled) return;
      let i3 = this.indexAt(t3);
      this.o.selectAll && Z !== this ? this.focus(0, this.v.length) : this.focus(i3, i3), !e3.wasTouch && !this.o.selectAll && (this.dragFrom = i3), e3.wasTouch && this.scene.time.delayedCall(500, () => {
        e3.isDown && Z === this && this.paste();
      });
    }), this.c.on(K.Input.Events.GAMEOBJECT_POINTER_UP, () => {
      Z !== this && !this.o.disabled && this.focus(), this.dragFrom = -1;
    }), u2.input.on(K.Input.Events.POINTER_MOVE, this.onMove, this), _r.add(this), this.c.once(K.GameObjects.Events.DESTROY, () => {
      this.dead = true, _r.delete(this), u2.input?.off(K.Input.Events.POINTER_MOVE, this.onMove, this);
      let e3 = Z === this;
      this.lose(), e3 && X?.blur();
    }), this.draw();
  }
  get value() {
    return this.v;
  }
  set value(e2) {
    if (e2 !== this.v) {
      if (this.v = e2, this.a = this.b = Math.min(this.b, e2.length), Z === this && X && X.value !== e2) {
        X.value = e2;
        try {
          X.setSelectionRange(this.a, this.b);
        } catch {
        }
      }
      this.draw();
    }
  }
  set placeholder(e2) {
    this.o.placeholder = e2, this.draw();
  }
  setPx(e2) {
    if (D.touch && D.narrow) e2 = touchFont(14, Re, e2);
    if (!(Math.abs(e2 - this.px) < 0.05)) {
      this.px = e2, this.font = `${this.weight} ${e2}px ${P}`;
      for (let t2 of [this.txt, this.selTxt]) t2.setFontSize(`${e2}px`);
      this.draw();
    }
  }
  get invalid() {
    return !!this.o.invalid;
  }
  set invalid(e2) {
    this.o.invalid = e2, this.face.set(Z === this, e2);
  }
  get disabled() {
    return !!this.o.disabled;
  }
  set disabled(e2) {
    this.o.disabled = e2, e2 && this.blur();
  }
  get focused() {
    return Z === this;
  }
  set padRight(e2) {
    e2 !== this.padR && (this.padR = e2, this.draw());
  }
  focus(e2 = this.v.length, t2 = e2) {
    if (this.o.disabled) return;
    let n2 = vr();
    gr++, hr(this), n2.maxLength = this.o.maxlength ?? 524288, n2.inputMode = this.o.numeric ? `numeric` : `text`, n2.value !== this.v && (n2.value = this.v);
    let r2 = cr();
    this.dock(r2), this.place(), n2.focus({ preventScroll: true });
    try {
      n2.setSelectionRange(e2, t2);
    } catch {
    }
    if (this.face.set(true, !!this.o.invalid), this.scene.events.off(K.Scenes.Events.UPDATE, this.onUpdate), this.scene.events.on(K.Scenes.Events.UPDATE, this.onUpdate), this.blink?.remove(), this.blink = Ee() ? null : this.scene.time.addEvent({ delay: 530, loop: true, callback: () => this.caret.setVisible(!this.caret.visible && this.a === this.b) }), this.scene.scale.off(`resize`, this.onResize), D.touch && !r2) {
      for (let e3 of [350, 700]) this.scene.time.delayedCall(e3, () => this.lift());
      this.scene.scale.on(`resize`, this.onResize);
    }
    this.sync(true);
  }
  dock(e2) {
    let t2 = X;
    if (lr && (lr.overlaysContent = e2), !e2) {
      t2.parentElement !== document.body && document.body.appendChild(t2), Object.assign(t2.style, ur), Y && (Y.box.style.display = `none`);
      return;
    }
    let n2 = fr();
    t2.parentElement !== n2.box && n2.box.insertBefore(t2, n2.ok), Object.assign(t2.style, dr), t2.style.textAlign = this.o.align === `center` ? `center` : `left`, this.barLabel = this.o.barLabel ?? ``, n2.ok.textContent = this.o.barOk ?? T(`ui.kit.confirm`), n2.box.style.display = `flex`;
    let r2 = (this.o.placeholder ?? ``).split(` · `), i2 = t2.clientWidth - 20;
    for (; r2.length > 1 && i2 > 0 && B(`700 16px "M PLUS Rounded 1c", system-ui, sans-serif`, r2.join(` · `)) > i2; ) r2.pop();
    t2.placeholder = r2.join(` · `), mr();
  }
  set barLabel(e2) {
    this.o.barLabel = e2, Z === this && Y && (Y.chip.textContent = e2, Y.chip.style.display = e2 ? `` : `none`);
  }
  blur() {
    Z === this && X?.blur();
  }
  lose() {
    if (Z === this) {
      if (Z = null, this.scene?.events.off(K.Scenes.Events.UPDATE, this.onUpdate), this.scene?.scale?.off(`resize`, this.onResize), this.blink?.remove(), this.blink = null, this.comp = null, this.lifted) {
        let e2 = Pt.get(this.lifted.c);
        e2 ? e2(0) : this.lifted.c.y = this.lifted.y, this.lifted = null;
      }
      !this.dead && this.c.active && this.scene?.sys?.displayList && (this.face.set(false, !!this.o.invalid), this.caret.setVisible(false), this.a = this.b = this.v.length, this.draw(), this.o.onBlur?.(this.v));
    }
  }
  enter() {
    this.o.onEnter?.(this.v);
  }
  tab(e2) {
    let t2 = Lt(this), n2 = (e3) => {
      for (; e3; e3 = e3.parent) if (!e3.shown) return false;
      return true;
    }, r2 = [..._r].filter((e3) => e3 === this || !e3.o.disabled && e3.c.active && n2(e3) && Lt(e3) === t2 && Mt(e3).w > 0);
    if (r2.length < 2) return;
    let i2 = r2[(r2.indexOf(this) + e2 + r2.length) % r2.length];
    i2.focus(0, i2.v.length);
  }
  compose(e2) {
    this.comp = e2 ? [X?.selectionStart ?? this.a, X?.selectionStart ?? this.a] : null, this.sync(true);
  }
  async paste() {
    let e2 = await navigator.clipboard?.readText?.().catch(() => ``);
    e2 && Z === this && X && (X.setRangeText(e2.replace(/\s+/g, ` `), X.selectionStart ?? this.v.length, X.selectionEnd ?? this.v.length, `end`), X.dispatchEvent(new Event(`input`)));
  }
  cssRect() {
    let e2 = Mt(this), t2 = this.scene.game.canvas.getBoundingClientRect(), n2 = t2.width / this.scene.game.canvas.width;
    return { x: t2.left + e2.x * n2, y: t2.top + e2.y * n2, w: e2.w * n2, h: e2.h * n2 };
  }
  place() {
    if (!X || X.parentElement !== document.body) return;
    let e2 = this.cssRect();
    X.style.left = `${e2.x}px`, X.style.top = `${e2.y}px`, X.style.width = `${Math.max(1, e2.w)}px`, X.style.height = `${Math.max(1, e2.h)}px`;
  }
  sync(e2 = false) {
    if (Z !== this || !X) return;
    let t2 = X.value, n2 = X.selectionStart ?? t2.length, r2 = X.selectionEnd ?? n2;
    this.comp && X.selectionStart !== null && (this.comp = [Math.min(this.comp[0], n2), n2]);
    let i2 = t2 !== this.v;
    if (!e2 && !i2 && n2 === this.a && r2 === this.b) {
      this.place();
      return;
    }
    this.v = t2, this.a = n2, this.b = r2, this.caret.setVisible(n2 === r2), this.draw(), this.place(), i2 && this.o.onInput?.(t2);
  }
  onMove(e2) {
    if (this.dragFrom < 0 || !e2.isDown || Z !== this || !X) return;
    let t2 = this.c.getWorldTransformMatrix(), n2 = Mt(this), r2 = this.indexAt((e2.x - n2.x) / Math.max(0.01, t2.scaleX));
    try {
      X.setSelectionRange(Math.min(this.dragFrom, r2), Math.max(this.dragFrom, r2), r2 < this.dragFrom ? `backward` : `forward`);
    } catch {
    }
  }
  offX(e2, t2) {
    return this.o.align === `center` ? Math.max(0, (e2 - B(this.font, t2)) / 2) : 0;
  }
  indexAt(e2) {
    let t2 = (this.w - this.padL - this.padR) * this.k, n2 = this.v, r2 = e2 - this.padL * this.k - this.offX(t2, n2) + this.shift, i2 = 0, a2 = n2.length;
    for (; i2 < a2; ) {
      let e3 = i2 + a2 >> 1;
      B(this.font, n2.slice(0, e3 + 1)) - B(this.font, n2.slice(e3, e3 + 1)) / 2 < r2 ? i2 = e3 + 1 : a2 = e3;
    }
    return i2;
  }
  lift() {
    if (Z !== this || this.dead) return;
    jt(this);
    let e2 = this.cssRect(), t2 = Math.min(O.h, O.vv) - 8;
    if (e2.y + e2.h <= t2) return;
    let n2 = Lt(this), r2 = Pt.get(n2);
    this.lifted ??= { c: n2, y: n2.y, px: 0 }, this.lifted.px += Math.min(e2.y - 8, e2.y + e2.h - t2) * (this.scene.game.canvas.width / this.scene.game.canvas.getBoundingClientRect().width), r2 ? r2(this.lifted.px) : n2.y = this.lifted.y - this.lifted.px, this.place();
  }
  intrinsic() {
    for (let e2 of this.kids) e2.measure();
    return [this.lay.w ?? 120, this.lay.h];
  }
  arrange(e2, t2, n2, r2) {
    this.face.lay.w = n2, this.face.lay.h = r2, this.face.measure(), super.arrange(e2, t2, n2, r2), this.draw();
  }
  draw() {
    if (!this.w || this.dead) return;
    let e2 = this.k, t2 = Math.max(1, (this.w - this.padL - this.padR) * e2), n2 = !this.v, r2 = this.tp, i2 = Z === this, a2 = n2 ? this.o.placeholder ?? `` : this.v;
    if (this.cnt && this.o.count) {
      let t3 = [...this.v].length;
      this.cnt.setText(`${t3}/${this.o.count.max}`).setColor(t3 > this.o.count.max ? M.danger : M.ink500).setPosition(Math.round((this.w - this.padEnd) * e2), Math.round(this.h * e2 / 2));
    }
    this.txt.setText(a2).setColor(n2 ? this.o.ink?.[1] ?? xr : this.o.ink?.[0] ?? M.ink900).setFontStyle(String(n2 ? 600 : this.weight));
    let o2 = n2 ? 0 : B(this.font, this.v.slice(0, this.b));
    o2 - this.shift > t2 - 2 && (this.shift = o2 - t2 + 2), o2 - this.shift < 0 && (this.shift = Math.max(0, o2)), (n2 || B(this.font, a2) <= t2) && (this.shift = 0);
    let s2 = this.shift ? 0 : this.offX(t2, a2), c2 = Math.round(this.padL * e2 + s2), l2 = this.txt.height, u2 = Math.round((this.h * e2 - l2) / 2), d2 = this.shift ? this.shift + r2 : 0, f2 = t2 - s2 + (this.shift ? 0 : r2);
    this.txt.setPosition(c2 - this.shift - r2, u2).setCrop(d2, 0, f2, l2);
    let p2 = Math.round(this.px * 1.25), m2 = Math.round((this.h * e2 - p2) / 2);
    if (this.caret.setPosition(Math.round(c2 + o2 - this.shift), m2).setDisplaySize(Math.max(1, Math.round(Re)), p2), i2 || this.caret.setVisible(false), this.a !== this.b && i2) {
      let n3 = B(this.font, this.v.slice(0, this.a)) - this.shift, i3 = B(this.font, this.v.slice(0, this.b)) - this.shift, a3 = Math.max(0, n3), o3 = Math.min(t2 - s2, i3), d3 = Math.round(this.px * 1.45);
      this.sel.setVisible(o3 > a3).setPosition(c2 + a3, Math.round((this.h * e2 - d3) / 2)).setDisplaySize(Math.max(1, o3 - a3), d3), this.selTxt.setText(this.v).setVisible(o3 > a3).setPosition(this.txt.x, u2).setCrop(a3 + this.shift + r2, 0, Math.max(1, o3 - a3), l2);
    } else this.sel.setVisible(false), this.selTxt.setVisible(false);
    if (this.comp && i2 && this.comp[1] > this.comp[0]) {
      let n3 = B(this.font, this.v.slice(0, this.comp[0])) - this.shift, r3 = B(this.font, this.v.slice(0, this.comp[1])) - this.shift;
      this.under.setVisible(true).setPosition(c2 + Math.max(0, n3), Math.round((this.h * e2 + p2) / 2)).setDisplaySize(Math.max(1, Math.min(t2, r3) - Math.max(0, n3)), Math.max(1, Math.round(Re)));
    } else this.under.setVisible(false);
  }
}, Dr = (e2, t2, n2) => Math.min(n2, Math.max(t2, Math.round(e2))), Or = (e2) => parseInt(e2, 10), kr = (e2, t2, n2) => Math.min(1, Math.max(0, (e2 - t2) / (n2 - t2 || 1))), Ar = (e2, t2, n2, r2) => {
  let i2 = t2 + Math.round(Math.min(1, Math.max(0, e2)) * (n2 - t2) / (r2 || 1)) * (r2 || 1);
  return Math.min(n2, Math.max(t2, Number(i2.toFixed(6))));
}, jr = (e2, t2, n2, r2, i2, a2) => {
  e2.roundRect(t2, n2, r2, i2, Math.max(0, Math.min(a2, r2 / 2, i2 / 2)));
}, Mr = (e2, t2, n2, r2, i2, a2) => {
  e2.beginPath(), jr(e2, t2, n2, r2, i2, a2);
}, Nr = (e2, t2, n2, r2) => {
  e2.beginPath(), e2.arc(t2, n2, Math.max(0, r2), 0, Math.PI * 2);
};
function Pr(e2, t2, n2, r2, i2, a2) {
  e2.save(), e2.beginPath(), n2(), e2.clip(), e2.shadowColor = a2, e2.shadowBlur = i2 * t2, e2.shadowOffsetY = r2 * t2, e2.fillStyle = `#000`;
  let o2 = e2.canvas.width, s2 = e2.canvas.height;
  e2.beginPath(), e2.rect(-o2, -s2, o2 * 3, s2 * 3), n2(), e2.fill(`evenodd`), e2.restore();
}
function Fr(e2) {
  let { width: t2, height: n2 } = e2.canvas, r2 = e2.getImageData(0, 0, t2, n2);
  ot(r2.data, `saturate(0.2)`), e2.putImageData(r2, 0, 0);
}
function Ir(e2) {
  e2.root.dirty();
}
var Lr = class extends V {
  fs;
  font;
  ww = 0;
  lhe;
  constructor(e2, t2, n2, r2 = ``, i2 = 1.45) {
    super(e2, t2, n2, i2, 0, r2), this.fs = this.fontPx, this.font = `${n2.weight ?? 700} ${this.fs}px ${P}`, this.lhe = i2;
  }
  wrapTo(e2) {
    e2 > 0 && this.text.includes(` `) && this.text.split(/[ \t\n]+/).some((t2) => B(this.font, t2) / this.k > e2) && (this.text = this.text.replace(/\u00a0/g, ` `)), this.ww = e2, this.setWrap(e2), this.fix();
  }
  style(e2) {
    super.style(e2), this.fix();
  }
  get text() {
    return super.text;
  }
  set text(e2) {
    super.text = e2, this.fix();
  }
  fix() {
    if (!this.ww || !this.c.active) return;
    let e2 = this.t, t2 = e2.style, n2 = `${e2.lineSpacing}|${t2.wordWrapWidth}|${t2.wordWrapUseAdvanced}`, r2 = $e(this.text) ? 0 : B(this.font, ` `), i2 = Math.max(Math.round(this.ww) * this.k + r2, this.fs * 1.5);
    e2.lineSpacing = Math.max(0, this.lhe * this.fs - (t2.metrics?.fontSize ?? this.fs * 1.18)) - this.strokePx, t2.wordWrapWidth = i2, t2.wordWrapUseAdvanced = true;
    let a2 = e2.getWrappedText(this.text).map((e3) => e3.trim()).filter(Boolean), o2 = a2[a2.length - 1], s2 = a2[a2.length - 2];
    a2.length >= 2 && o2 && s2 && !o2.includes(` `) && s2.includes(` `) && (t2.wordWrapWidth = Math.max(B(this.font, s2.slice(0, s2.lastIndexOf(` `))) + r2 + 1, this.fs * 1.5), e2.getWrappedText(this.text).map((e3) => e3.trim()).filter(Boolean).length !== a2.length && (t2.wordWrapWidth = i2)), `${e2.lineSpacing}|${t2.wordWrapWidth}|${t2.wordWrapUseAdvanced}` !== n2 && e2.updateText();
  }
}, Rr = class extends Lr {
  at = -1;
  base;
  constructor(e2, t2, n2, r2, i2, a2 = 1.45) {
    super(e2, { shrink: 0 }, { px: t2, weight: n2, color: r2 }, i2, a2), this.base = t2;
  }
  fitPx(e2) {
    if (e2 <= 0 || $e(this.text)) return this.base;
    let t2 = this.font.replace(/[\d.]+px/, `${this.base}px`), n2 = Math.max(0, ...this.text.split(/\s+/).map((e3) => B(t2, e3) / this.k));
    return n2 > e2 ? Math.max(this.base * 0.8, this.base * e2 / n2) : this.base;
  }
  sizes() {
    let e2 = this.k;
    return [B(this.font, this.text) / e2, Math.max(...this.text.split(/\s+/).map((t2) => B(this.font, t2) / e2))];
  }
  flow(e2) {
    let t2 = nt(this.fitPx(e2)), n2 = t2 !== this.fs;
    n2 && (this.fs = t2, this.font = this.font.replace(/[\d.]+px/, `${t2}px`), this.style({ px: t2 }));
    let [r2, i2] = this.sizes(), a2 = r2 <= e2 + 0.5 ? 0 : Math.ceil(Math.max(e2, i2));
    return a2 === this.at && !n2 ? false : (this.at = a2, this.wrapTo(a2), true);
  }
};
function zr(e2, t2) {
  !D.touch && e2.c.input && (e2.c.on(`pointerover`, () => t2(true)), e2.c.on(`pointerout`, () => t2(false)));
}
function Br(e2, t2, n2 = {}) {
  return new L(e2, { shrink: 0, ...n2 }, { px: e2.fs(`xs`), weight: 700, color: M.ink700 }, t2);
}
function Vr(e2, t2, n2, r2, i2) {
  let a2 = r2 / 2;
  i2 && (e2.save(), e2.shadowColor = `rgba(76, 203, 138, 0.6)`, e2.shadowBlur = 8 * t2, e2.fillStyle = `#fff`, Mr(e2, 0, 0, n2, r2, a2), e2.fill(), e2.restore()), e2.fillStyle = `#fff`, Mr(e2, 0, 0, n2, r2, a2), e2.fill();
  let o2 = 2 * t2, s2 = e2.createLinearGradient(0, o2, 0, r2 - o2);
  s2.addColorStop(0, i2 ? M.jade400 : M.sky100), s2.addColorStop(1, i2 ? M.jade500 : M.sky200);
  let c2 = () => jr(e2, o2, o2, n2 - 2 * o2, r2 - 2 * o2, a2 - o2);
  e2.fillStyle = s2, e2.beginPath(), c2(), e2.fill(), Pr(e2, t2, c2, 2, 3, i2 ? `rgba(20, 30, 60, 0.2)` : `rgba(20, 30, 60, 0.18)`);
}
function Hr(e2, t2, n2, r2, i2) {
  let a2 = i2 / 2, o2 = n2 + a2, s2 = r2 + a2;
  e2.fillStyle = `rgba(20, 30, 60, 0.25)`, Nr(e2, o2, s2 + 2 * t2, a2), e2.fill(), e2.fillStyle = M.gold700, Nr(e2, o2, s2, a2 + t2), e2.fill();
  let c2 = e2.createRadialGradient(n2 + i2 * 0.35, r2 + i2 * 0.3, 0, n2 + i2 * 0.35, r2 + i2 * 0.3, i2 * 0.955);
  c2.addColorStop(0, M.gold100), c2.addColorStop(0.65, M.gold400), c2.addColorStop(1, M.gold600), e2.fillStyle = c2, Nr(e2, o2, s2, a2), e2.fill();
  let l2 = Math.max(2.5 * t2, i2 * 0.16);
  e2.fillStyle = M.navy700, e2.beginPath(), e2.moveTo(o2, s2 - l2), e2.lineTo(o2 + l2, s2), e2.lineTo(o2, s2 + l2), e2.lineTo(o2 - l2, s2), e2.closePath(), e2.fill();
}
var Ur = class extends R {
  offT;
  onT;
  knob;
  dis;
  tx;
  on;
  off;
  tw = [];
  fn;
  z;
  constructor(e2, t2, n2, r2 = () => {
  }) {
    super(e2, { dir: `row`, align: `center`, gap: 10, ...D.touch ? { minH: Jt(e2, 28, 32) } : {}, ...t2 }), this.tapMin = 26, this.on = !!n2.checked, this.off = !!n2.disabled, this.fn = r2;
    let i2 = this.z = n2.k ?? 1, a2 = 46 * i2, o2 = 24 * i2, s2 = 18 * i2, c2 = 3 * i2, l2 = this.add(new R(e2, { w: a2, h: o2 }));
    this.offT = l2.add(new H(e2, { abs: { x: 0, y: 0 }, w: a2, h: o2 }, (e3, t3, n3, r3) => Vr(e3, t3, n3, r3, false), 2)), this.onT = l2.add(new H(e2, { abs: { x: 0, y: 0 }, w: a2, h: o2 }, (e3, t3, n3, r3) => Vr(e3, t3, n3, r3, true), 10)), this.knob = l2.add(new H(e2, { abs: { x: c2, y: c2 }, w: s2, h: s2 }, (e3, t3, n3) => Hr(e3, t3, 0, 0, n3), 3)), this.dis = l2.add(new H(e2, { abs: { x: 0, y: 0 }, w: a2, h: o2 }, (e3, t3, n3, r3) => {
      Vr(e3, t3, n3, r3, this.on), Hr(e3, t3, (this.on ? 25 : 3) * i2 * t3, c2 * t3, s2 * t3), Fr(e3);
    }, 10)), this.tx = this.add(new Rr(e2, n2.px ?? e2.fs(`md`), 500, M.ink900, n2.text)), this.onTap(() => {
      this.off ? n2.reason && Et(this.scene, U(this), n2.reason) : (this.checked = !this.on, this.fn(this.on));
    }), this.c.once(K.GameObjects.Events.DESTROY, () => this.tw.forEach((e3) => e3.remove())), this.paintState(false);
  }
  get checked() {
    return this.on;
  }
  set checked(e2) {
    e2 !== this.on && (this.on = e2, this.paintState(!Ee() && !this.off));
  }
  get disabled() {
    return this.off;
  }
  set disabled(e2) {
    e2 !== this.off && (this.off = e2, this.paintState(false));
  }
  arrange(e2, t2, n2, r2) {
    this.tx.flow(n2 - 46 * this.z - 10) && Ir(this), super.arrange(e2, t2, n2, r2);
  }
  paintState(e2) {
    this.tw.forEach((e3) => e3.remove()), this.tw = [];
    let t2 = (this.on ? 25 : 3) * this.z, n2 = this.k, r2 = this.off;
    this.knob.lay.abs = { x: t2, y: 3 * this.z }, this.tx.style({ color: r2 ? M.ink500 : M.ink900 }), this.dis.shown = r2, this.dis.c.setAlpha(0.6), this.dis.update(`${this.on}`), this.offT.shown = this.onT.shown = this.knob.shown = !r2, e2 && this.knob.w ? (this.tw.push(this.scene.tweens.add({ targets: this.knob.c, x: Math.round(t2 * n2), duration: De.pop, ease: `Cubic.easeOut`, onComplete: () => this.root.dirty() })), this.tw.push(this.scene.tweens.add({ targets: this.onT.c, alpha: +!!this.on, duration: De.pop }))) : (this.onT.c.setAlpha(+!!this.on), this.root.dirty());
  }
}, Wr = (e2, t2) => (n2, r2, i2, a2) => {
  let o2 = a2 / 2, s2 = 2 * r2;
  n2.fillStyle = `#fff`, Mr(n2, 0, 0, i2, a2, o2), n2.fill();
  let c2 = i2 - 2 * s2, l2 = a2 - 2 * s2, u2 = Math.min(1, Math.max(0, e2)), d2 = () => jr(n2, s2, s2, c2, l2, o2 - s2), f2 = n2.createLinearGradient(0, s2, 0, s2 + l2);
  if (f2.addColorStop(0, M.sky100), f2.addColorStop(1, M.sky200), n2.fillStyle = f2, n2.beginPath(), d2(), n2.fill(), u2 > 0) {
    n2.save(), n2.beginPath(), n2.rect(0, 0, (2 + u2 * (i2 / r2 - 4 - t2) + t2 / 2) * r2, a2), n2.clip();
    let e3 = n2.createLinearGradient(0, s2, 0, s2 + l2);
    e3.addColorStop(0, M.gold200), e3.addColorStop(0.5, M.gold400), e3.addColorStop(1, M.gold600), n2.fillStyle = e3, n2.beginPath(), d2(), n2.fill(), n2.fillStyle = `rgba(255,255,255,0.45)`, n2.beginPath(), jr(n2, s2 + o2 * 0.4, s2 + l2 * 0.12, Math.max(0, c2 * u2 - o2 * 0.4), l2 * 0.3, l2 * 0.15), n2.fill(), n2.restore();
  }
  Pr(n2, r2, d2, 2, 2, `rgba(20, 30, 60, 0.2)`);
}, Gr = class extends R {
  rail;
  bead;
  hit;
  tx;
  sl;
  rw = 160;
  v;
  o;
  drag = null;
  fn;
  th;
  ts;
  constructor(e2, t2, n2, r2 = () => {
  }) {
    let i2 = D.touch;
    super(e2, { dir: `row`, align: `center`, justify: `between`, gap: 12, ...i2 ? { minH: Jt(e2, 28, 32) } : {}, ...t2 }), this.o = { min: n2.min ?? 0, max: n2.max ?? 100, step: n2.step ?? 1 }, this.v = n2.value ?? 0, this.fn = r2, this.th = i2 ? 18 : 14, this.ts = i2 ? 28 : 24, this.tx = this.add(new Rr(e2, e2.fs(`md`), 500, M.ink900, n2.text));
    let a2 = this.sl = this.add(new R(e2, { w: 160, h: this.th }));
    this.rail = a2.add(new H(e2, { abs: { x: 0, y: 0 }, w: 160, h: this.th }, Wr(this.frac, this.ts), 1)), this.bead = a2.add(new H(e2, { abs: { x: 0, y: 0 }, w: this.ts, h: this.ts }, (e3, t3, n3) => Hr(e3, t3, t3, 0, n3 - 2 * t3), 4));
    let o2 = Math.max(this.ts, this.th) + 8;
    this.hit = a2.add(new R(e2, { abs: { x: -4, y: (this.th - o2) / 2 }, w: 168, h: o2 })), this.hit.c.setInteractive(new K.Geom.Rectangle(0, 0, 1, 1), K.Geom.Rectangle.Contains), this.hit.c.on(K.Input.Events.GAMEOBJECT_POINTER_DOWN, (e3, t3, n3, r3) => {
      r3.stopPropagation();
      let i3 = this.hit.c.getWorldTransformMatrix().scaleX * (e3.camera?.zoom ?? 1);
      this.drag = { lx: t3 / this.k - 4, px: e3.x, s: i3 }, this.at(this.drag.lx);
    });
    let s2 = (e3) => {
      this.drag && e3.isDown && this.at(this.drag.lx + (e3.x - this.drag.px) / (this.drag.s * this.k));
    }, c2 = () => {
      this.drag = null;
    }, l2 = this.scene.input;
    l2.on(K.Input.Events.POINTER_MOVE, s2), l2.on(K.Input.Events.POINTER_UP, c2), l2.on(K.Input.Events.POINTER_UP_OUTSIDE, c2), this.c.once(K.GameObjects.Events.DESTROY, () => {
      l2.off(K.Input.Events.POINTER_MOVE, s2), l2.off(K.Input.Events.POINTER_UP, c2), l2.off(K.Input.Events.POINTER_UP_OUTSIDE, c2);
    }), this.place();
  }
  arrange(e2, t2, n2, r2) {
    let [i2, a2] = this.tx.sizes(), o2 = i2 + 12 + 160 - n2, s2 = i2, c2 = 160;
    o2 > 0 && (s2 = i2 - o2 * i2 / (i2 + 160), c2 = 160 - o2 * 160 / (i2 + 160), s2 < a2 && (s2 = a2, c2 = n2 - 12 - s2), c2 < 132 && (c2 = 132, s2 = Math.max(a2, n2 - 12 - c2)));
    let l2 = this.tx.flow(s2);
    Math.abs(c2 - this.rw) > 0.5 && (this.rw = c2, this.sl.lay.w = this.rail.lay.w = c2, this.hit.lay.w = c2 + 8, this.sl.measure(), this.place(), l2 = true), l2 && Ir(this), super.arrange(e2, t2, n2, r2);
  }
  get frac() {
    return kr(this.v, this.o.min, this.o.max);
  }
  get value() {
    return this.v;
  }
  set value(e2) {
    e2 !== this.v && (this.v = e2, this.place());
  }
  at(e2) {
    let t2 = Ar((e2 - 2 - this.ts / 2) / (this.rw - 4 - this.ts), this.o.min, this.o.max, this.o.step);
    t2 !== this.v && (this.v = t2, this.place(), this.fn(t2));
  }
  place() {
    let e2 = this.frac;
    this.rail.update(e2.toFixed(4), Wr(e2, this.ts)), this.bead.lay.abs = { x: 2 + e2 * (this.rw - 4 - this.ts), y: (this.th - this.ts) / 2 }, this.root.dirty();
  }
}, Kr = class extends R {
  o;
  v;
  less;
  more;
  top;
  num;
  fn;
  constructor(e2, t2, n2, r2 = () => {
  }) {
    super(e2, { dir: `row`, align: `center`, gap: 4, ...t2 }), this.o = { min: n2.min ?? 1, max: n2.max ?? 1 / 0, step: n2.step ?? 1, disabled: !!n2.disabled, maxWhy: n2.maxWhy }, this.v = n2.value ?? this.o.min, this.fn = r2;
    let i2 = D.ctl, a2 = Wt(e2, i2), o2 = (t3, n3) => {
      let r3 = this.add(new W(e2, { w: a2 }, { size: i2, text: t3, variant: `line`, round: true }, () => this.set(this.v + n3 * this.o.step)));
      return r3.label.style({ px: e2.fs(`xl`), weight: 800 }), r3;
    };
    this.less = o2(`−`, -1), this.num = this.add(new Er(e2, { w: 56 }, { h: a2, padX: 4, fs: `md`, weight: 800, align: `center`, numeric: true, selectAll: true, value: String(this.v), barLabel: T(`ui.kit.qty`), onInput: (e3) => {
      let t3 = Or(e3);
      Number.isFinite(t3) && (this.set(t3), t3 > this.o.max && (this.num.value = String(this.v)));
    }, onBlur: () => {
      this.num.value = String(this.v);
    } })), this.more = o2(`+`, 1), this.top = n2.showMax && Number.isFinite(this.o.max) ? this.add(new W(e2, {}, { size: i2, variant: `line`, text: T(`ui.kit.max`) }, () => this.set(this.o.max))) : null, this.sync();
  }
  get value() {
    return this.v;
  }
  refreshLocale() {
    this.top?.set({ text: T(`ui.kit.max`) });
  }
  set value(e2) {
    this.v = Dr(e2, this.o.min, this.o.max), this.sync();
  }
  set max(e2) {
    this.o.max = e2, this.v === Dr(this.v, this.o.min, e2) ? this.sync() : this.set(this.v);
  }
  set disabled(e2) {
    this.o.disabled = e2, this.sync();
  }
  set(e2) {
    let t2 = Dr(e2, this.o.min, this.o.max);
    if (t2 === this.v) {
      this.sync();
      return;
    }
    this.v = t2, this.sync(), this.fn(t2);
  }
  sync() {
    let e2 = this.o.disabled;
    this.num.focused || (this.num.value = String(this.v)), this.num.disabled = e2, this.num.c.setAlpha(e2 ? 0.5 : 1), this.less.set({ disabled: e2 || this.v <= this.o.min });
    let t2 = !e2 && this.v >= this.o.max ? this.o.maxWhy : void 0;
    this.more.set({ disabled: e2 || this.v >= this.o.max, reason: t2 }), this.top?.set({ disabled: e2 || this.v >= this.o.max, reason: t2 });
  }
}, qr = class extends H {
  n = [0, 0];
  big;
  constructor(e2, t2, n2, r2, i2 = false) {
    super(e2, { h: i2 ? 12 : 5, ...t2 }, (e3, t3, n3, r3) => {
      let [i3, a2] = this.n;
      if (this.big) {
        let o2 = 3 * t3, s2 = (n3 - o2 * (a2 - 1)) / a2, c2 = r3, l2 = 0.75 * t3;
        e3.lineWidth = 1.5 * t3;
        for (let n4 = 0; n4 < a2; n4++) Mr(e3, n4 * (s2 + o2) + l2, l2, s2 - 2 * l2, c2 - 2 * l2, N.sm * t3), e3.fillStyle = n4 < i3 ? M.gold400 : `#ffffff`, e3.fill(), e3.strokeStyle = n4 < i3 ? M.navy800 : Se, e3.globalAlpha = n4 < i3 ? 1 : 0.35, e3.stroke(), e3.globalAlpha = 1;
        return;
      }
      for (let n4 = 0; n4 < a2; n4++) e3.fillStyle = n4 < i3 ? M.jade500 : M.sky400, Mr(e3, n4 * 11 * t3, 0, 9 * t3, 5 * t3, N.sm * t3), e3.fill();
    }), this.big = i2, this.set(n2, r2);
  }
  set(e2, t2) {
    this.n = [e2, t2], this.big || (this.lay.w = Math.max(0, t2 * 9 + (t2 - 1) * 2)), this.update(`${e2}/${t2}`), this.root.dirty();
  }
}, Jr = class extends R {
  o;
  used = 1 / 0;
  fix = null;
  src;
  constructor(e2, t2, n2) {
    super(e2, t2), this.o = n2;
  }
  lines(e2) {
    let t2 = [], n2 = [], r2 = 0;
    for (let i2 of this.kids) {
      if (!i2.shown || i2.lay.abs) continue;
      let a2 = Math.min(i2.mw, e2);
      n2.length && r2 + this.o.gap + a2 > e2 + 0.5 && (t2.push(n2), n2 = [], r2 = 0), r2 += (n2.length ? this.o.gap : 0) + a2, n2.push(i2);
    }
    return n2.length && t2.push(n2), t2;
  }
  lineW(e2, t2) {
    return e2.reduce((e3, n2, r2) => e3 + Math.min(n2.mw, t2) + (r2 ? this.o.gap : 0), 0);
  }
  intrinsic() {
    let e2 = this.o.width?.() ?? this.lay.w;
    e2 !== this.src && (this.src = e2, this.fix = null);
    let t2 = this.used = this.fix ?? e2 ?? 1 / 0;
    for (let e3 of this.kids) e3.shown && e3.measure();
    let n2 = this.lines(t2), r2 = this.o.rowGap ?? this.o.gap, i2 = this.o.size ?? `fill`;
    return [!Number.isFinite(t2) || i2 === `fit` || i2 === `shrink` && n2.length <= 1 ? Math.max(0, ...n2.map((e3) => this.lineW(e3, t2))) : t2, n2.reduce((e3, t3, n3) => e3 + Math.max(...t3.map((e4) => e4.mh)) + (n3 ? r2 : 0), 0)];
  }
  arrange(e2, t2, n2, r2) {
    this.x = e2, this.y = t2, this.w = n2, this.h = r2;
    let i2 = this.k, a2 = this.o.gap, o2 = this.o.justify ?? `start`;
    this.c.setPosition(Math.round((e2 + (this.lay.dx ?? 0)) * i2), Math.round((t2 + (this.lay.dy ?? 0)) * i2)), Math.abs(n2 - this.used) > 0.5 && (this.fix = n2, Ir(this));
    let s2 = this.lines(n2), c2 = this.o.rowGap ?? a2, l2 = this.kids.filter((e3) => e3.shown && !e3.lay.abs).at(-1), u2 = 0;
    for (let e3 of s2) {
      let t3 = Math.max(...e3.map((e4) => e4.mh)), r3 = Math.max(0, n2 - this.lineW(e3, n2)), i3 = e3.reduce((e4, t4) => e4 + (t4.lay.grow ?? 0), 0), s3 = i3 ? 0 : o2 === `end` ? r3 : o2 === `center` ? r3 / 2 : 0, d2 = o2 === `between` && !i3 && e3.length > 1 ? r3 / (e3.length - 1) : 0;
      for (let o3 of e3) {
        let e4 = Math.min(o3.mw, n2) + (i3 ? r3 * (o3.lay.grow ?? 0) / i3 : 0), c3 = this.o.endLast && o3 === l2 && !i3 ? n2 - e4 : s3;
        o3.arrange(c3, u2 + (this.o.align === `start` ? 0 : (t3 - o3.mh) / 2), e4, o3.mh), s3 += e4 + a2 + d2;
      }
      u2 += t3 + c2;
    }
    for (let e3 of this.kids) {
      let t3 = e3.lay.abs;
      e3.shown && t3 && e3.arrange(t3.x ?? (t3.r === void 0 ? 0 : n2 - t3.r - e3.mw), t3.y ?? (t3.b === void 0 ? 0 : r2 - t3.b - e3.mh), e3.mw, e3.mh);
    }
    this.paint();
  }
}, Yr = class extends Jr {
  constructor(e2, t2, n2, r2 = n2, i2 = `start`) {
    super(e2, t2, { gap: n2, rowGap: r2, justify: i2, size: `fit` });
  }
}, Xr = null, Zr = (e2) => {
  Xr = e2;
}, Qr = 1, Q = class extends vt {
  constructor(e2, t2, n2, r2 = false) {
    super(e2, ue.sticker(t2) ? n2 : pt(n2), t2, void 0, r2 && ue.sticker(t2) ? Qr : 0);
  }
}, $r = { sm: `sm`, md: `md`, lg: `xl`, xl: `x2` }, ei = { sm: 2, md: 3, lg: 5, xl: 6 }, ti = { ...rn, xl: 30 }, ni = class extends R {
  o;
  pic;
  numL;
  key = ``;
  constructor(e2, t2, n2) {
    let r2 = n2.size ?? `md`;
    super(e2, { dir: `row`, align: `center`, gap: ei[r2], ...t2 }), this.o = n2, this.pic = this.add(new Q(e2, n2.glyph ?? G[n2.cur ?? `linhThach`], n2.pic ?? ti[r2])), this.numL = this.add(new V(e2, {}, { px: n2.px ?? e2.fs(D.short && r2 === `xl` ? `x3` : $r[r2]), weight: r2 === `xl` || n2.px ? 800 : 700, color: M.ink900 }, 1)), this.paintAll();
  }
  get title() {
    return on(this.o.cur ?? `linhThach`, this.o.label);
  }
  set(e2) {
    Object.assign(this.o, e2), this.paintAll();
  }
  paintAll() {
    let e2 = this.o, t2 = e2.glyph ?? G[e2.cur ?? `linhThach`];
    t2 !== this.key && (this.key = t2, this.pic.name(t2)), this.numL.text = an(e2.amount, e2.short), this.numL.style({ color: e2.have !== void 0 && e2.have < e2.amount ? M.danger : M.ink900 });
  }
}, ri = class extends R {
  tail;
  v;
  kL;
  o;
  constructor(e2, t2, n2) {
    super(e2, { dir: `row`, align: `center`, gap: n2.flat ? 4 : 6, ...t2 }), this.o = n2, this.add(new Q(e2, n2.glyph, n2.pic ?? 24));
    let r2 = this.add(new R(e2, { dir: `col`, align: `start`, shrink: 1 }));
    this.kL = r2.add(new V(e2, { shrink: 1 }, { px: e2.fs(`xs`), weight: 700, color: M.ink500 }, 1.1, 0, n2.label)), this.kL.shown = !n2.flat, this.v = r2.add(new V(e2, {}, { px: n2.px ?? e2.fs(`md`), weight: n2.px ? 800 : 700, color: n2.dim ? M.ink500 : M.ink900 }, 1.1, 0, E(n2.amount))), this.tail = this.add(new R(e2, { dir: `row`, align: `center`, gap: 4 })), (n2.flat || n2.tip) && this.onTap(() => Et(this.scene, U(this), this.o.tip?.[0] ?? ``, this.o.tip?.[1] ?? this.o.label));
  }
  set amount(e2) {
    this.v.text = E(e2);
  }
  set wait(e2) {
    e2 && (this.v.text = `…`);
  }
  set dim(e2) {
    this.v.style({ color: e2 ? M.ink500 : M.ink900 });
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
function ii(e2) {
  if (!e2.c.active || !e2.scene.sys.isActive() || !e2.scene.sys.settings.visible) return false;
  for (let t3 = e2; t3; t3 = t3.parent) if (!t3.shown) return false;
  let t2 = Mt(e2);
  return t2.w > 2 && t2.h > 2;
}
var ai = /* @__PURE__ */ new Set();
function oi(e2) {
  let t2 = null;
  for (let n2 of ai) r[n2.item] === e2 && ii(n2) && (!t2 || n2.lacking && !t2.lacking) && (t2 = n2);
  return t2 ? { node: t2, item: t2.item } : null;
}
var si = class extends I {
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
  constructor(e2, n2, i2) {
    let a2 = D.narrow, o2 = !!i2.compact, s2 = a2 ? 6 : o2 ? 5 : 8, c2 = a2 ? [3, 6, 3, 6] : o2 ? [3, 6, 3, 3] : [4, 6, 4, 6];
    if (super(e2, { dir: `row`, align: `center`, gap: s2, pad: c2.map((e3) => e3 + 1), ...n2 }, `mat-well`, { r: N.md, fill: `rgba(255,255,255,0.6)` }), this.o = i2, !(`go` in i2) && i2.cur === `linhThach`) this.o = i2 = { ...i2, go: () => void Xr?.lt(this.scene, U(this), this.o.have, this.o.need) };
    else if (!(`go` in i2) && i2.item) {
      let e3 = i2.item;
      this.o = i2 = { ...i2, go: () => void Xr?.item(this.scene, this, e3, Math.max(0, this.o.need - this.o.have)) };
    }
    let l2 = i2.cell ?? (D.short ? i2.size ?? (o2 ? 34 : 40) : i2.size !== void 0 && i2.size < 30 ? i2.size : _t.cost), u2 = i2.cell ? 1 : ct();
    if (i2.item) {
      let t2 = this.add(new _n(e2, {}, { size: l2, k: u2, compare: false, short: () => Math.max(0, this.o.need - this.o.have) }));
      if (t2.item = { uid: `need-${i2.item}`, id: i2.item, qty: 1 }, Object.hasOwn(r, i2.item)) {
        let t3 = l2 * u2;
        this.mark = this.add(new I(e2, { abs: { x: c2[3] + 1 + t3 - 14, y: -4 }, w: 20, h: 20, dir: `row`, align: `center`, justify: `center` }, `offer-mark`, We(N.pill, { face: [M.gold100, M.gold300], lip: M.gold400 }))), this.mark.add(new z(e2, 14, `tien-thuong-ganh`)), this.mark.shown = false, ai.add(this);
      }
    } else (i2.cur || i2.glyph) && (i2.glyphBare ? this.add(new Q(e2, i2.cur ? G[i2.cur] : i2.glyph, Math.round(l2 * 0.82))) : this.add(new xt(e2, { shrink: 0 }, l2, false, `plain`, u2)).setIcon(i2.cur ? G[i2.cur] : i2.glyph));
    let d2 = this.txt = this.add(new R(e2, i2.inline && !o2 ? { dir: `row`, align: `center`, gap: 6, grow: 1, shrink: 1 } : { dir: `col`, align: `stretch`, grow: +!o2, shrink: 1 }));
    if (!o2) {
      this.nm = d2.add(new V(e2, {}, { px: e2.fs(i2.fs ?? `sm`), weight: 700, color: M.ink900 }, 1.15, 2, this.title)), this.nm.setWrap(Math.max(40, (n2.w ?? 200) - c2[1] - c2[3] - 2 - l2 * u2 - s2));
      let t2 = this.nm.fontCtx(), r2 = this.title.split(/[^\S ]+/), a3 = (e3) => t2.measureText(e3).width, o3 = a3(this.title);
      for (let e3 = 1; e3 < r2.length; e3++) o3 = Math.min(o3, Math.max(a3(r2.slice(0, e3).join(` `) + ` `), a3(r2.slice(e3).join(` `))));
      d2.lay.minW = Math.ceil(o3 / this.nm.k) + 2;
    }
    let f2 = d2.add(new Yr(e2, {}, 3, 0)), p2 = !!(i2.fs || i2.qtyPx);
    this.haveL = f2.add(new V(e2, { shrink: 0 }, { px: i2.qtyPx ?? e2.fs(i2.fs ?? `sm`), weight: p2 ? 800 : 700, color: M.success }, 1.45)), this.needL = f2.add(new V(e2, { shrink: 0 }, { px: i2.qtyPx ?? e2.fs(i2.fs ?? `sm`), weight: p2 ? 700 : 500, color: M.ink700 }, 1.45)), this.paintAll(), this.mark ? this.stop = lt(() => {
      let e3 = !!_e(i2.item);
      t(() => {
        e3 !== this.live && (this.live = e3, this.paintAll());
      });
    }) : i2.cur === `linhThach` && i2.have === t(() => k.linhThach ?? 0) && (this.stop = lt(() => {
      let e3 = k.linhThach ?? 0;
      t(() => {
        e3 !== this.o.have && this.set({ have: e3 });
      });
    })), (this.mark || i2.go) && this.onTap(() => {
      this.lacking && ve(this.o.item, () => this.o.go?.(this));
    });
  }
  destroy() {
    ai.delete(this), this.stop?.(), super.destroy();
  }
  get title() {
    let e2 = this.o;
    return e2.label ?? (e2.item ? he.item(e2.item) : e2.cur ? on(e2.cur) : ``);
  }
  set(e2) {
    Object.assign(this.o, e2), this.paintAll();
  }
  paintAll() {
    let e2 = this.o, t2 = e2.have >= e2.need, n2 = e2.need <= 0;
    this.haveL.text = nn(e2.have), this.haveL.style({ color: n2 ? M.ink900 : t2 ? M.success : M.danger }), this.needL.text = `/ ${nn(e2.need)}`, this.needL.shown = !n2;
    let r2 = !!e2.go && !t2 && !e2.bare;
    if (r2 && !this.goBtn) {
      let t3 = e2.goLabel ?? (e2.compact ? `` : T(`ui.kit.goFind`)), n3 = D.row, r3 = n3 === `xs` ? D.touch ? 10 : 8 : D.narrow ? 9 : D.touch ? 12 : 10, i2 = t3 ? { shrink: 0 } : { shrink: 0, minW: r3 * 2 + pt(n3 === `xs` ? 12 : 14) + 6 + 2 };
      this.goBtn = this.add(new W(this.root, i2, { size: n3, variant: `soft`, icon: `compass`, text: t3, busy: e2.busy, tip: t3 ? void 0 : T(`ui.kit.goFind`) }, () => ve(this.o.item, () => this.o.go?.(this))));
    }
    this.goBtn && (this.goBtn.shown = r2, r2 && this.goBtn.set({ busy: !!e2.busy })), this.mark && (this.mark.shown = this.live && !t2), this.sound = !t2;
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2), this.nm && this.txt.w > 0 && Math.abs(this.txt.w - (this.wrapAt ?? 0)) > 0.5 && (this.wrapAt = this.txt.w, this.nm.setWrap(Math.max(40, Math.ceil(this.txt.w))), this.scene.events.once(`prerender`, () => this.root.dirty()));
  }
  wrapAt = null;
}, ci = class extends R {
  tail;
  nL;
  constructor(e2, t2, n2) {
    super(e2, { dir: `row`, align: `center`, gap: n2.big ? 6 : 5, ...t2 }), this.add(new vt(e2, pt(n2.big ? 16 : 14), `sparkles`, M.gold600)), this.add(new V(e2, {}, { px: e2.fs(`sm`), weight: 700, color: M.gold800 }, 1.45, 0, n2.label));
    let r2 = n2.big ? e2.fs(D.narrow ? `lg` : `xl`) : e2.fs(`md`);
    this.nL = this.add(new V(e2, {}, { px: r2, weight: 800, color: M.jade700 }, n2.big ? 1 : 1.45)), this.tail = this.add(new R(e2, { dir: `row`, align: `center`, gap: 5 })), this.n = n2.n;
  }
  set n(e2) {
    this.nL.text = E(e2);
    let t2 = e2 > 0;
    this.nL.style({ color: t2 ? M.gold700 : M.jade700 });
    let n2 = this.nL.t, r2 = Ue();
    t2 ? (n2.setPadding(Math.ceil(9 * r2)), n2.setShadow(0, 0, M.gold300, 8 * r2, false, true)) : n2.setShadow(0, 0, `rgba(0,0,0,0)`, 0, false, false), this.root.dirty();
  }
}, li = class extends Lr {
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
    i2 !== this.at && (this.at = i2, this.fit && (this.fitting = true, bt(this, this.px0, i2 || 1 / 0, this.fit), this.fitting = false), this.wrapTo(i2), Ir(this)), super.arrange(e2, t2, n2, r2);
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
}, ui = class extends Kt {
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
    let a2 = { px: e2.fs(this.big ? `lg` : `md`), weight: this.big ? 800 : 700, color: n2.titleColor ?? (n2.muted ? M.ink500 : M.ink900) }, o2 = { px: e2.fs(this.big ? `sm` : `xs`), weight: this.big ? 600 : 400, color: M.ink500 };
    this.ti = i2.add(n2.wrap ? Object.assign(new li(e2, {}, a2, n2.title ?? ``, 1.25), { fit: 0.75 }) : new L(e2, { shrink: 1 }, a2, n2.title ?? ``)), this.ti.shown = !!n2.title, n2.subNode ? (this.sb = null, i2.add(n2.subNode)) : n2.subParts ? (this.sb = null, this.subRow = i2.add(new R(e2, { dir: `row`, align: `center` })), this.parts(n2.subParts)) : (this.sb = i2.add(n2.wrap ? Object.assign(new li(e2, {}, o2, n2.sub ?? ``, 1.25), { fit: 0.75 }) : new L(e2, { shrink: 1 }, o2, n2.sub ?? ``)), this.sb.shown = !!n2.sub), n2.muted && (this.leadNode?.c.setAlpha(0.55), this.value.c.setAlpha(0.55)), this.value.lay.shrink = 0, this.tipFn = n2.tip, n2.tip && !r2 && (this.onTap(() => this.pinTip()), this.sound = false);
  }
  pinTip() {
    let e2 = this.tipFn?.();
    e2 && Et(this.scene, U(this.ti.shown ? this.ti : this), e2[0], e2[1]);
  }
  parts(e2) {
    let t2 = this.root, n2 = this.subRow;
    n2.clear();
    for (let [r2, i2, a2] of e2) n2.add(new L(t2, {}, { px: t2.fs(this.big ? `sm` : `xs`), weight: a2, color: i2 }, r2));
    n2.shown = e2.length > 0;
  }
  set(e2) {
    if (e2.title !== void 0 && (this.ti.text = e2.title, this.ti.shown = !!e2.title), e2.sub !== void 0 && this.sb && (this.sb.text = e2.sub, this.sb.shown = !!e2.sub), e2.subParts && this.subRow && this.parts(e2.subParts), e2.value !== void 0 && (this.value.text = e2.value, this.value.shown = e2.value !== ``), e2.valueColor !== void 0 && this.value.style({ color: e2.valueColor || M.navy800 }), e2.muted !== void 0) {
      let t2 = e2.muted ? 0.55 : 1;
      this.leadNode?.c.setAlpha(t2), this.value.c.setAlpha(t2), this.ti.style({ color: e2.muted ? M.ink500 : M.ink900 });
    }
    return e2.tip !== void 0 && (this.tipFn = e2.tip), e2.highlight !== void 0 && this.kids[0].setSkin(e2.highlight ? `row-hl` : ``, e2.highlight ? { r: N.lg, fill: we(M.gold300, 0.3) } : null), this;
  }
  measure() {
    this.trail.shown = this.trail.kids.some((e2) => e2.shown), super.measure();
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.value;
    i2.shown && this.trail.kids.some((e3) => e3.shown) && (i2.lay.minW = 3.6 * B(`700 ${this.root.fs(`lg`)}px ${P}`, `0`) / this.k, i2.style({ align: `right` })), super.arrange(e2, t2, n2, r2);
  }
}, di = (e2, t2 = false) => e2 === 2 && D.dev === `phone` && !t2 ? 1 : e2, fi = class extends R {
  cols;
  noSep = false;
  sep;
  constructor(e2, t2, n2, r2) {
    super(e2, t2), this.cols = n2, this.sep = r2?.sepColor ?? Te(M.sky700, 28, `#ffffff`);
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
}, pi = { success: M.jade500, danger: M.rose500, mid: M.gold500, warn: Te(M.gold500, 55, M.rose500), faint: M.ink400 }, mi = class extends H {
  constructor(e2, t2, n2) {
    super(e2, { w: 9, h: 9, ...t2 }, (e3, t3, r2) => {
      let i2 = r2 / 2;
      e3.fillStyle = `#ffffff`, e3.beginPath(), e3.arc(i2, i2, i2 + 2 * t3, 0, Math.PI * 2), e3.fill(), e3.fillStyle = pi[n2], e3.beginPath(), e3.arc(i2, i2, i2, 0, Math.PI * 2), e3.fill();
    }, 2);
  }
}, hi = [`patk`, `matk`, `crit`, `critDmg`, `aspdPct`, `dmgPct`, `lifesteal`, `hit`, `pen`, `pvpDmgPct`], gi = [`maxHp`, `def`, `res`, `dodge`, `dmgTakenPct`, `reflect`, `critRes`, `critDmgRes`, `pvpTakenPct`], _i = [`elemAtk`, `elemRes`, `effHit`, `effRes`, `dotPct`], vi = (e2) => typeof e2.value == `number` ? E(e2.value) : e2.value;
function yi(e2, t2, n2 = {}) {
  return new ui(e2, n2, { icon: cn[t2.key], title: t2.label, titleColor: M.ink700, wrap: true, value: vi(t2), valueColor: t2.color ?? (t2.tone === `warn` ? M.warn : t2.tone === `faint` ? M.ink500 : void 0), highlight: t2.tone === `warn`, tip: t2.title ? () => [t2.label, t2.title] : void 0 });
}
function bi(e2, t2, n2, r2, i2, a2, o2 = e2.fs(`xs`)) {
  n2 !== r2 && i2 && (a2 ? t2.set({ sub: r2 }) : t2.trail.add(new L(e2, {}, { px: o2, weight: 500, color: M.ink500 }, r2)), t2.trail.add(xi(e2, i2, o2)));
}
var xi = (e2, t2, n2 = e2.fs(`xs`)) => new L(e2, {}, { px: n2, weight: 800, color: t2 > 0 ? M.danger : M.sky700 }, t2 > 0 ? `▲` : `▼`), Si = (e2, t2) => new L(e2, {}, { px: e2.fs(`xs`), weight: 800, color: t2 > 0 ? M.jade600 : M.rose600 }, t2 > 0 ? `▲` : `▼`), Ci = (e2, t2) => t2 === `aspdPct` ? e2.aspd : t2 === `speedPct` ? e2.speed : e2[t2] ?? 0, wi = /* @__PURE__ */ new Set([`dmgTakenPct`, `pvpTakenPct`]);
function Ti(e2, t2, n2) {
  let r2 = new Map(mn(t2, n2, true).map((e3) => [e3.key, vi(e3)]));
  return (n3) => {
    let i2 = Ci(e2, n3.key) - Ci(t2, n3.key);
    return [r2.get(n3.key) ?? ``, wi.has(n3.key) ? -i2 : i2];
  };
}
function Ei(e2, t2) {
  let n2 = mn(e2, t2, true), r2 = new Set(hi), i2 = new Set(gi), a2 = new Set(_i);
  return [{ label: T(`ui.char.offense`), icon: `crossed-swords`, tone: M.rose500, rows: n2.filter((e3) => r2.has(e3.key)) }, { label: T(`ui.char.defense`), icon: `shield`, tone: M.sky700, rows: n2.filter((e3) => i2.has(e3.key)) }, { label: T(`ui.char.elemental`), icon: `yin-yang`, tone: M.jade700, rows: n2.filter((e3) => a2.has(e3.key)) }, { label: T(`ui.char.special`), icon: `sparkles`, tone: M.gold500, rows: n2.filter((e3) => !r2.has(e3.key) && !i2.has(e3.key) && !a2.has(e3.key)) }];
}
var Di = class extends R {
  constructor(e2, t2, n2) {
    super(e2, { dir: `col`, align: `stretch`, ...t2 });
    let r2 = Object.entries(p(n2)).map(([e3, t3]) => ({ set: l[e3], n: t3 }));
    if (this.shown = r2.length > 0, !r2.length) return;
    let i2 = this.add(new Qt(e2, {}, T(`ui.set.title`)));
    for (let { set: t3, n: s2 } of r2) {
      let r3 = i2.body.add(new R(e2, { dir: `row`, align: `start`, gap: 10 })), c2 = [`robe`, ...o].map((e3) => n2[e3]).find((e3) => !!e3 && a[e3.id]?.set === t3.id);
      if (c2) {
        let t4 = r3.add(new _n(e2, { shrink: 0 }, { size: D.narrow ? 38 : 46, still: true }));
        t4.item = c2;
      }
      let l2 = r3.add(new R(e2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1, w: 0 })), u2 = l2.add(new R(e2, { dir: `row`, align: `center`, gap: 4 }));
      u2.add(new L(e2, { shrink: 1 }, { px: e2.fs(`md`), weight: 700, color: M.warn }, he.set(t3.id))), u2.add(new L(e2, {}, { px: e2.fs(`md`), weight: 700, color: M.ink500 }, `(${s2}/6)`));
      for (let n3 of t3.bonuses) {
        let t4 = `(${n3.n}) ${Object.entries(n3.mods).map(([e3, t5]) => xe(e3, t5)).join(te())}`;
        l2.add(new li(e2, {}, { px: e2.fs(`xs`), weight: 500, color: s2 >= n3.n ? M.success : M.ink500 }, t4));
      }
    }
  }
}, Oi = { sm: [20, `md`], md: [26, `lg`], lg: [30, `xl`] }, ki = class extends R {
  constructor(e2, t2, n2) {
    super(e2, { dir: n2.stack ? `col` : `row`, align: `center`, gap: n2.stack ? D.short ? 0 : 2 : 6, ...t2 });
    let [r2, i2] = Oi[n2.size];
    this.add(new z(e2, n2.stack ? r2 + (n2.size === `sm` ? 12 : 18) : r2, n2.icon)).c.setAlpha(n2.on ? 1 : 0.55);
    let a2 = this.add(new R(e2, { dir: `col`, align: n2.stack ? `center` : `stretch`, gap: 0, shrink: 1 })), o2 = D.short, s2 = a2.add(new L(e2, {}, { px: e2.fs(n2.stack ? n2.size === `sm` ? o2 ? `x2` : `lg` : o2 ? `x3` : `xl` : i2), weight: 800, color: n2.on ? M.navy800 : M.ink500 }, n2.value)), c2 = a2.add(new Ai(e2, {}, { px: e2.fs(o2 && n2.stack ? `lg` : `xs`), weight: 500, color: M.ink500, ...n2.stack ? { align: `center` } : {} }, n2.label, o2 && n2.stack ? 2 : 0));
    n2.stack && (c2.t.setAlign(`center`), this.lb = c2, this.head = [this.kids[0], s2]);
  }
  lb = null;
  head = [];
  intrinsic() {
    let [e2, t2] = super.intrinsic();
    return this.lb ? [Math.min(e2, Math.max(...this.head.map((e3) => e3.mw))), t2] : [e2, t2];
  }
  arrange(e2, t2, n2, r2) {
    this.lb && Math.abs((this.lb.lay.maxW ?? -1) - n2) > 0.5 && (this.lb.lay.maxW = n2, Ir(this)), super.arrange(e2, t2, n2, r2);
  }
}, Ai = class extends li {
  raw;
  constructor(e2, t2, n2, r2, i2 = 0) {
    super(e2, t2, n2, r2, 1.2), this.raw = r2, this.max = i2;
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.raw.match(/\([^)]*\)/)?.[0], a2 = i2 && B(this.font, i2) <= n2 * this.k ? this.raw.replace(i2, i2.replace(/ /g, ` `)) : this.raw;
    a2 !== this.text && (this.text = a2), super.arrange(e2, t2, n2, r2);
  }
}, ji = class extends qt {
  constructor(e2, t2, n2) {
    super(e2, t2, { label: T(`ui.inspect.feats`), icon: `laurels`, tone: M.gold600, bare: true });
    let r2 = D.narrow, i2 = this.rows.add(new Da(e2, {}, { ...n2.columns || r2 && !D.short ? { cols: n2.columns ?? 3 } : { min: 92, fit: true }, even: true, gap: 8, rowGap: r2 ? 8 : 12 })), a2 = [[`crowned-skull`, T(`ui.rank.bosses`), n2.bosses, E(n2.bosses)], [`crossed-swords`, T(`ui.rank.pvp`), n2.pvp, E(n2.pvp)], [`castle`, T(`ui.rank.towerSolo`), n2.tower.solo, E(n2.tower.solo)], [`three-friends`, T(`ui.rank.towerParty`), n2.tower.party, E(n2.tower.party)], [`laurels`, T(`ui.char.titles`), n2.titles, `${n2.titles}/${hn().length}`, n2.onTitles], [`khung-lenh`, T(`ui.rank.cos`), n2.cos, E(n2.cos), n2.onCos], ...n2.dao ? [[`yin-yang`, T(`ui.dq.vi`), n2.dao, E(n2.dao)]] : []], o2 = n2.hideZero ? a2.filter((e3) => e3[2] > 0) : a2;
    n2.hideZero && o2.length < a2.length && (i2.opts = { ...i2.opts, cols: void 0, min: 120, fit: true });
    for (let [t3, n3, a3, s2, c2] of o2) {
      let o3 = i2.add(new ki(e2, {}, { icon: t3, label: n3, value: s2, on: a3 > 0, size: r2 ? `md` : `lg` }));
      c2 && (o3.onTap(c2), o3.add(new L(e2, {}, { px: e2.fs(`sm`), weight: 700, color: M.blue500 }, `›`)));
    }
    n2.hideZero && o2.length < a2.length && i2.add(new R(e2, { dir: `row`, align: `center`, minH: r2 ? 40 : 48 })).add(new L(e2, {}, { px: e2.fs(`sm`), weight: 500, color: M.ink500 }, T(`ui.inspect.featsMore`)));
  }
}, Mi = class extends R {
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
}, Ni = null, Pi = /* @__PURE__ */ new WeakSet();
function Fi(e2) {
  let t2 = e2.tweens, n2 = e2.time, r2 = (e3) => {
    let t3 = e3;
    return !!t3 && (t3.repeat === -1 || t3.loop === -1 || t3.loop === true);
  };
  if (t2 && !Pi.has(t2)) {
    Pi.add(t2);
    let e3 = t2.add.bind(t2), n3 = t2.addCounter.bind(t2), i2 = (e4) => Ni?.keep({ on: () => e4.isPlaying(), pause: () => e4.pause(), resume: () => e4.resume() });
    t2.add = ((t3) => {
      let n4 = e3(t3);
      return Ni && r2(t3) && i2(n4), n4;
    }), t2.addCounter = ((e4) => {
      let t3 = n3(e4);
      return Ni && r2(e4) && i2(t3), t3;
    });
  }
  if (n2 && !Pi.has(n2)) {
    Pi.add(n2);
    let e3 = n2.addEvent.bind(n2);
    n2.addEvent = ((t3) => {
      let n3 = e3(t3);
      return Ni && r2(t3) && Ni.keep({ on: () => !n3.paused && !n3.hasDispatched, pause: () => {
        n3.paused = true;
      }, resume: () => {
        n3.paused = false;
      } }), n3;
    });
  }
}
var Ii = class {
  off = false;
  dirty = /* @__PURE__ */ new Set();
  loops = /* @__PURE__ */ new Set();
  held = /* @__PURE__ */ new Set();
  kids = /* @__PURE__ */ new Set();
  up;
  constructor(e2, t2 = Ni) {
    this.up = t2, t2?.kids.add(this), Fi(e2);
  }
  get asleep() {
    return this.off || !!this.up?.asleep;
  }
  run(e2) {
    let t2 = Ni;
    Ni = this;
    try {
      return e2();
    } finally {
      Ni = t2;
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
function Li(e2, t2, n2) {
  let r2 = Ni, i2 = () => {
    try {
      t2();
    } catch (e3) {
      if (n2) n2(e3);
      else throw e3;
    }
  };
  if (!r2) {
    e2.c.once(`destroy`, lt(i2));
    return;
  }
  let a2 = false, o2 = () => {
  }, s2 = () => {
    a2 || (o2(), o2 = lt(c2));
  }, c2 = () => {
    r2.asleep ? r2.later(s2) : r2.run(i2);
  };
  o2 = lt(c2), e2.c.once(`destroy`, () => {
    a2 = true, o2(), r2.forget(s2);
  });
}
function Ri(e2, n2, r2, i2) {
  let a2 = null;
  Li(e2, () => {
    let i3 = n2();
    if (i3 !== a2) {
      let n3 = a2 !== null;
      a2 = i3, t(() => {
        e2.clear(), r2(), n3 && Ze(e2);
      });
    }
  }, i2);
}
var zi = () => C ? 3 : D.touch ? 5 : 12;
function Bi(e2, n2, r2, i2 = {}) {
  let a2 = /* @__PURE__ */ new Map(), o2 = i2.keep ?? zi(), s2 = (t2) => {
    e2.remove(t2.page), t2.nap.drop();
  }, c2 = null, l2 = w.locale, u2 = false;
  Li(e2, () => {
    let d2 = n2(), f2 = w.locale;
    f2 !== l2 && (l2 = f2, i2.relabel || t(() => {
      for (let e3 of a2.values()) s2(e3);
      a2.clear(), c2 = null;
    })), d2 !== c2 && t(() => {
      let t2 = c2 === null ? void 0 : a2.get(c2);
      t2 && (t2.pos = i2.sc?.pos ?? 0, t2.page.shown = false, t2.nap.sleep(), Vi.get(t2.page)?.forEach((e3) => e3(false))), c2 = d2;
      let n3 = a2.get(d2);
      if (n3) {
        a2.delete(d2), a2.set(d2, n3), n3.page.shown = true, Vi.get(n3.page)?.forEach((e3) => e3(true)), n3.nap.wake(), i2.sc?.restore(n3.pos);
        return;
      }
      let l3 = e2.add(new R(e2.root, { dir: e2.lay.dir ?? `col`, align: e2.lay.align ?? `stretch`, justify: e2.lay.justify, gap: e2.lay.gap, grow: 1 })), f3 = new Ii(e2.scene);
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
var Vi = /* @__PURE__ */ new WeakMap();
function Hi(e2, t2, n2) {
  e2.foot.add(n2);
  let r2 = Vi.get(t2) ?? [];
  return Vi.set(t2, r2), r2.push((t3) => {
    n2.shown = t3, e2.syncFoot();
  }), t2.c.once(`destroy`, () => {
    e2.foot.c.active && (n2.c.active && e2.foot.remove(n2), e2.syncFoot());
  }), n2;
}
function Ui(e2, t2) {
  e2.h > 0 ? t2() : e2.scene.events.once(`postupdate`, () => {
    e2.c.active && t2();
  });
}
var Wi = class extends R {
  current = null;
  pending = null;
  cancelPending() {
    this.pending &&= (this.remove(this.pending), null);
  }
  replace(e2, t2) {
    this.cancelPending();
    let n2 = this.add(new R(this.root, { abs: { x: 0, y: 0 }, dir: `col`, align: `stretch`, w: this.w, h: this.h }));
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
}, Gi = (e2, t2) => D.short ? t2 * Ue() * e2.tz : e2.fs(Ce(t2)), $ = (e2, t2) => t2 ? e2 * Ue() / t2.k * et() : e2 * ne() / ie(), Ki = (e2, t2) => D.short ? t2 * Ue() : e2.fs(Ce(t2, true)), qi = class extends Gt {
  constructor(e2, t2, n2, r2, i2 = 24, a2) {
    super(e2, { w: i2, h: i2, ...t2 }, n2, r2);
    let o2 = this.kids.find((e3) => e3 instanceof I);
    o2.setSkin(`mau-help-${i2}`, $t), o2.kids[0].style({ px: Gi(e2, i2 * 0.58), weight: 900, color: M.navy950 }), a2 && this.onTap(() => a2(this));
  }
}, Ji = { gold: { on: { ...Ge.goldSoft, r: N.lg }, off: { ...Ge.white, r: N.lg }, ink: [M.ink900, M.navy800] }, ink: { on: { ...Ge.goldSoft, r: N.lg }, off: { ...Ge.white, r: N.lg }, ink: [M.ink900, M.navy800] }, ring: { on: { r: 10, fill: [[0, `#ffffff`], [1, `#eaedf3`]], border: [2, `#f0b23c`], drop: [[0, 7, `rgba(255, 186, 60, 0.55)`]] }, off: { r: 10, fill: [[0, `#ffffff`], [1, `#e6eef7`]], drop: [[1, 0, j(0.1)], [2, 3, j(0.14)]] }, ink: [M.ink900, M.ink900] }, soft: { on: { r: N.pill, fill: [[0, `#ffe690`], [0.45, `#fdd873`], [1, `#f9ca5f`]], shade: [0.3, `rgba(226,168,60,0.5)`], drop: [[1.5, 3, j(0.2)]] }, off: { r: N.pill, fill: [[0, `#ffffff`], [0.45, `#f4f8fb`], [1, `#e9f0f9`]], shade: [0.3, `rgba(160,180,212,0.45)`], drop: [[1.5, 3, j(0.2)]] }, ink: [M.navy950, M.navy900] } }, Yi = { r: N.xl, fill: `rgba(255,255,255,0.6)`, border: [1.5, `rgba(255,255,255,0.9)`], drop: [[2, 8, j(0.18)]] };
function Xi(e2, t2) {
  let n2 = D.narrow, r2 = D.short;
  return t2 === `lg` ? { lay: { h: r2 ? 28 : n2 ? 30 : 40, minW: r2 ? 70 : n2 ? 72 : 104, pad: [0, n2 || r2 ? 12 : 16] }, px: e2.fs(`md`) } : t2 === `md` ? { lay: { shrink: 0, pad: n2 ? [5, 10] : [6, 16], minW: n2 ? 0 : 96, minH: D.touch ? Jt(e2, 28, 36) : 0 }, px: e2.fs(`sm`) } : { lay: { shrink: 0, h: r2 ? 24 : 26, pad: [0, n2 ? 9 : 12] }, px: e2.fs(r2 ? `sm` : `xs`) };
}
var Zi = class extends I {
  pills = [];
  cur;
  look;
  joined = false;
  rr;
  constructor(e2, t2, n2, r2, i2, a2 = {}) {
    let o2 = a2.size ?? `md`, s2 = a2.look ?? `gold`;
    super(e2, a2.scroll ? { dir: `col`, align: `stretch`, ...t2 } : { dir: `row`, align: `center`, gap: a2.track ? 4 : a2.joined ? 0 : 6, pad: a2.track ? 4 : 0, ...t2 }, a2.track ? `mau-pill-track` : a2.joined ? `mau-pill-join-${s2}` : ``, a2.track ? Yi : a2.joined ? { ...Ji[s2].off, r: N.pill } : null), this.cur = r2, this.look = s2, this.joined = !!a2.joined, this.rr = a2.r;
    let c2 = this;
    a2.scroll && (this.tablist = true, c2 = this.add(new It(e2, { shrink: 1 }, { axis: `x`, bar: false, content: { dir: `row`, gap: 6, pad: [2, 2, 9, 2], align: `center` } })).content);
    let l2 = a2.fit, { lay: u2, px: d2 } = Xi(e2, o2), f2 = l2?.px ?? d2, p2 = l2?.icon ?? Math.round(f2 * 1.25), m2 = l2 ? { ...u2, h: l2.h, minH: 0, ...l2.w && { minW: l2.w }, ...l2.pad !== void 0 && { pad: [0, l2.pad] }, ...l2.gap !== void 0 && { gap: l2.gap } } : u2;
    for (let [t3, r3, o3] of n2) {
      a2.bar && this.pills.length && c2.add(new I(e2, { w: 1.5, h: Math.round(f2 / e2.k * 0.95), dx: 3, shrink: 0 }, `mau-pill-bar`, { r: 1, fill: Ji[s2].ink[1] }));
      let n3 = c2.add(new I(e2, { dir: `row`, align: `center`, justify: `center`, gap: 4, ...m2 }, ``, null));
      o3 && n3.add(a2.iconNode?.(o3, p2) ?? new z(e2, p2, o3));
      let l3 = n3.add(new L(e2, {}, { px: f2, weight: 800, color: Ji[s2].ink[1] }, r3));
      n3.tapMin = D.narrow ? 40 : 26, n3.onTap(() => {
        this.cur !== t3 && (this.value = t3, i2(t3));
      }), this.pills.push([t3, n3, l3]);
    }
    this.showSel(), a2.rule && this.add(new I(e2, { h: 1 }, `mau-pill-rule`, { r: 0, fill: M.sky300 }));
  }
  showSel() {
    let e2 = Ji[this.look];
    for (let [t2, n2, r2] of this.pills) {
      let i2 = t2 === this.cur;
      this.joined ? n2.setSkin(i2 ? `mau-pill-${this.look}-on-pill` : ``, i2 ? { ...e2.on, r: N.pill } : null) : n2.setSkin(`mau-pill-${this.look}-${i2 ? `on` : `off`}${this.rr === void 0 ? `` : `-r${this.rr}`}`, this.rr === void 0 ? i2 ? e2.on : e2.off : { ...i2 ? e2.on : e2.off, r: this.rr }), r2.style({ color: e2.ink[+!i2] });
    }
  }
  get value() {
    return this.cur;
  }
  set value(e2) {
    e2 !== this.cur && (this.cur = e2, this.showSel());
  }
}, Qi = { ...Ge.white, r: N.lg };
function $i(e2, t2, n2, r2 = {}, i2 = `md`, a2) {
  let o2 = D.narrow, s2 = D.short, c2 = i2 === `sm` || o2, l2 = new I(e2, { dir: `row`, align: `center`, gap: a2?.gap ?? (i2 === `sm` && !o2 ? 4 : 6), pad: a2?.pad ?? (c2 ? [3, 9, 3, 4] : [4, 14, 4, 6]), ...a2 && { h: a2.h }, ...r2 }, `mau-chip`, Qi);
  return l2.add(new z(e2, a2?.icon ?? (s2 ? 18 : c2 ? 22 : 28), t2)), l2.add(new li(e2, { shrink: 1 }, { px: a2?.px ?? (o2 ? e2.fs(`sm`) : Gi(e2, c2 ? 12.5 : 15)), weight: 700, color: M.ink900 }, n2, 1.3)), l2;
}
function ea(e2, t2, n2, r2, i2) {
  let a2 = e2.root, o2 = D.narrow, s2 = D.short, c2 = i2?.between ?? (o2 ? 6 : 10), l2 = e2.add(new Jr(a2, {}, { width: r2, gap: c2, rowGap: i2?.rowGap ?? 8, align: `center` }));
  t2.slice(0, -1).forEach(([e3, t3]) => l2.add($i(a2, e3, t3, {}, `md`, i2)));
  let u2 = t2.length ? l2.add(new R(a2, { dir: `row`, align: `center`, gap: c2 })) : l2, d2 = t2[t2.length - 1];
  return d2 && u2.add($i(a2, d2[0], d2[1], {}, `md`, i2)), u2.add(new qi(a2, {}, n2[0], n2[1], i2?.coin ?? (s2 ? 28 : o2 ? 30 : 34))), l2;
}
var ta = (e2, t2, n2) => new H(e2, { w: t2, h: t2, shrink: 0 }, (e3, t3, r2, i2) => {
  let a2 = e3.createLinearGradient(0, 0, r2, i2);
  a2.addColorStop(0, n2 ?? M.blue500), a2.addColorStop(1, n2 ?? Te(M.blue500, 72, M.navy900)), e3.fillStyle = a2, e3.beginPath(), e3.moveTo(r2 / 2, 0), e3.lineTo(r2, i2 / 2), e3.lineTo(r2 / 2, i2), e3.lineTo(0, i2 / 2), e3.closePath(), e3.fill();
});
function na(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = D.narrow, o2 = Te(M.blue500, 72, M.navy900), s2 = r2?.pip ?? (n2 ? Math.round(n2 * 0.8) : 12), c2 = e2.add(new R(i2, { dir: `row`, align: `center`, gap: 7 }));
  return c2.add(ta(i2, s2)), c2.add(new L(i2, { shrink: 1 }, { px: r2?.px ?? (n2 ? Ki(i2, n2) : a2 ? i2.fs(`lg`) : Gi(i2, 19)), weight: 800, color: o2 }, t2)), c2.add(new H(i2, { grow: 1, h: 2, minW: 12 }, (e3, t3, n3, r3) => {
    let i3 = e3.createLinearGradient(0, 0, n3, 0);
    i3.addColorStop(0, M.sky400), i3.addColorStop(1, `rgba(181,195,223,0)`), e3.fillStyle = i3, e3.fillRect(0, 0, n3, r3);
  })), c2;
}
function ra(e2, t2, n2, r2 = D.narrow ? 14 : 20, i2 = 6, a2 = false) {
  let o2 = Math.max(1, Math.min(n2, i2));
  return new H(e2, { w: o2 * r2 + (o2 - 1) * 3, h: r2 }, (e3, n3, i3, s2) => {
    let c2 = s2 / 2;
    for (let i4 = 0; i4 < o2; i4++) {
      let o3 = c2 + i4 * (r2 + 3) * n3, s3 = i4 < t2, l2 = e3.createRadialGradient(o3 - c2 * 0.3, c2 * 0.65, c2 * 0.1, o3, c2, c2), [u2, d2, f2] = a2 ? [M.gold200, M.gold400, M.gold600] : [M.jade300, M.jade500, M.jade600];
      l2.addColorStop(0, s3 ? u2 : `#ffffff`), l2.addColorStop(0.65, s3 ? d2 : M.sky300), l2.addColorStop(1, s3 ? f2 : M.sky500), e3.fillStyle = l2, e3.beginPath(), e3.arc(o3, c2, c2 - 0.75 * n3, 0, Math.PI * 2), e3.fill(), e3.strokeStyle = s3 ? f2 : M.sky500, e3.lineWidth = 1.2 * n3, e3.stroke(), e3.fillStyle = `rgba(255,255,255,0.75)`, e3.beginPath(), e3.ellipse(o3 - c2 * 0.28, c2 * 0.5, c2 * 0.32, c2 * 0.2, -0.5, 0, Math.PI * 2), e3.fill();
    }
  });
}
function ia(e2, t2 = 2, n2 = M.sky400) {
  for (let r2 of e2) r2.add(new I(r2.root, { abs: { x: 0, y: 0 }, w: r2.lay.w, h: r2.lay.h }, `mau-cell-${t2}-${n2}`, { r: N.md, border: [t2, n2] }));
}
function aa(...e2) {
  let t2 = (e3) => {
    e3 instanceof xt ? e3.glass = true : e3.kids.forEach(t2);
  };
  e2.forEach(t2);
}
function oa(...e2) {
  let t2 = (e3) => {
    e3 instanceof xt ? e3.bare = true : e3.kids.forEach(t2);
  };
  e2.forEach(t2);
}
var sa = `#f3d888`, ca = `#a38f55`, la = { key: `mau-gold-rect`, spec: { r: 8, lipCurve: true, inset: [[1, `rgba(255,240,170,0.9)`]], fill: [[0, `#feeb7f`], [0.5, `#ffc839`], [1, `#fcb01c`]], lip: [3, [[0, `#f09e1c`], [1, `#c07312`]]], drop: [[2, 3, j(0.16)]] } }, ua = { r: 8, fill: `#ffffff`, border: [1, `#e4e9f1`], drop: [[1, 0, j(0.07)], [2, 7, j(0.09)]] }, da = { r: 9, fill: [[0, `#ffffff`], [0.55, `#f5f9fc`], [1, `#e6eefa`]], border: [1.5, `#c9d2e2`], lip: [2, `#b8c1d1`], drop: [[2, 3, j(0.1)]] };
function fa(e2, t2 = `plain`) {
  e2.setSkin(t2 === `sky` ? `mau-cost-sky` : `mau-cost`, t2 === `sky` ? da : ua), D.narrow || (e2.lay.pad = [4, 14, 4, 4]);
  let n2 = e2.kids.find((e3) => e3 instanceof xt);
  return n2 && ia([n2], 1.5), e2;
}
var pa = { gold: [`#fff1a8`, `#f4c13c`, `#c98a14`, `#8a5a00`], silver: [`#ffffff`, `#d7deea`, `#a7b2c6`, `#6f7c95`], blue: [`#e9f3ff`, `#8fc0f4`, `#4d86d6`, `#2c4474`] }, ma = { sky: [`#ffffff`, `#cfe2f8`], gold: [`#fff6d8`, `#ffd77a`], none: null }, ha = class extends R {
  o;
  disc;
  pic;
  lockN;
  pill;
  pillL;
  constructor(e2, t2, n2) {
    let r2 = n2.size;
    super(e2, { dir: `col`, align: `center`, gap: -Math.round(r2 * 0.16), shrink: 0, ...t2 }), this.o = n2;
    let i2 = this.add(new R(e2, { w: r2, h: r2, dir: `row`, align: `center`, justify: `center` }));
    this.disc = i2.add(new H(e2, { abs: { x: 0, y: 0 }, w: r2, h: r2 }, (e3, t3, n3) => this.draw(e3, t3, n3), Math.ceil(r2 * 0.25))), this.pic = n2.node ? i2.add(n2.node) : n2.icon ? i2.add(n2.glyph ? new Q(e2, n2.icon, Math.round(r2 * 0.62)) : new z(e2, Math.round(r2 * 0.62), n2.icon)) : null;
    let a2 = Math.round(r2 * 0.34);
    this.lockN = i2.add(new I(e2, { abs: { r: -3, y: -3 }, w: a2, h: a2, dir: `row`, align: `center`, justify: `center` }, `mau-medal-lock`, { r: N.pill, fill: M.navy800, border: [1.5, `#ffffff`] })), this.lockN.add(new z(e2, Math.round(a2 * 0.66), `padlock`, `#ffffff`, true)), this.pill = this.add(new I(e2, { dir: `row`, align: `center`, justify: `center`, pad: n2.labelPad ?? [1, 8] }, ``, null)), this.pillL = this.pill.add(new L(e2, {}, { px: n2.labelPx ?? e2.fs(D.narrow ? `xs` : `sm`), weight: 800, color: `#ffffff` }, ``)), this.set({});
  }
  set(e2) {
    this.o = { ...this.o, ...e2 };
    let { lock: t2, label: n2, labelOn: r2 } = this.o;
    return this.disc.update(JSON.stringify([this.o.ring, this.o.face, t2, this.o.done, this.o.sel])), this.pic && this.pic.c.setAlpha(t2 ? 0.5 : 1), this.lockN.shown = !!t2, this.pill.shown = !!n2, n2 && (this.pillL.text = n2, this.pill.setSkin(r2 ? `mau-medal-pill-on` : `mau-medal-pill`, r2 ? { r: N.pill, fill: [[0, M.gold200], [1, M.gold400]], border: [1.5, M.gold700] } : { r: N.pill, fill: M.navy800, border: [1.5, `rgba(255,255,255,0.85)`] }), this.pillL.style({ color: r2 ? M.ink900 : `#ffffff` })), this;
  }
  draw(e2, t2, n2) {
    let { ring: r2 = `gold`, face: i2 = `sky`, lock: a2, done: o2, sel: s2 } = this.o, c2 = n2 / 2, l2 = n2 * 0.09, [u2, d2, f2, p2] = pa[a2 ? `silver` : r2];
    if (s2) {
      let t3 = e2.createRadialGradient(c2, c2, c2 * 0.8, c2, c2, c2 * 1.25);
      t3.addColorStop(0, `rgba(255,214,90,0.75)`), t3.addColorStop(1, `rgba(255,214,90,0)`), e2.fillStyle = t3, e2.fillRect(-n2 * 0.25, -n2 * 0.25, n2 * 1.5, n2 * 1.5);
    }
    let m2 = e2.createLinearGradient(0, 0, 0, n2);
    m2.addColorStop(0, u2), m2.addColorStop(0.45, d2), m2.addColorStop(1, f2), e2.fillStyle = m2, e2.beginPath(), e2.arc(c2, c2, c2 - 0.75 * t2, 0, Math.PI * 2), e2.fill(), e2.strokeStyle = p2, e2.lineWidth = 1.5 * t2, e2.stroke();
    let h2 = ma[a2 ? `sky` : i2];
    if (h2) {
      let n3 = e2.createRadialGradient(c2, c2 * 0.7, 0, c2, c2, c2 - l2);
      n3.addColorStop(0, h2[0]), n3.addColorStop(1, a2 ? `#c9d0dc` : h2[1]), e2.fillStyle = n3, e2.beginPath(), e2.arc(c2, c2, c2 - l2, 0, Math.PI * 2), e2.fill(), e2.strokeStyle = p2, e2.lineWidth = 1 * t2, e2.stroke();
    }
    if (e2.strokeStyle = `rgba(255,255,255,0.7)`, e2.lineWidth = 1.2 * t2, e2.beginPath(), e2.arc(c2, c2, c2 - 2.2 * t2, Math.PI * 1.1, Math.PI * 1.75), e2.stroke(), o2 && !a2) {
      let r3 = n2 * 0.3, i3 = n2 - r3 * 0.55, a3 = r3 * 0.55;
      e2.fillStyle = M.jade500, e2.strokeStyle = `#ffffff`, e2.lineWidth = 1.5 * t2, e2.beginPath(), e2.arc(i3, a3, r3 / 2, 0, Math.PI * 2), e2.fill(), e2.stroke(), e2.lineWidth = r3 * 0.14, e2.lineCap = `round`, e2.lineJoin = `round`, e2.beginPath(), e2.moveTo(i3 - r3 * 0.22, a3), e2.lineTo(i3 - r3 * 0.05, a3 + r3 * 0.17), e2.lineTo(i3 + r3 * 0.24, a3 - r3 * 0.16), e2.stroke();
    }
  }
};
function ga(e2, t2) {
  let n2 = e2.root, r2 = D.narrow, i2 = r2 ? 40 : 48, a2 = t2.fit, o2 = e2.add(new R(n2, { dir: `row`, align: `center`, gap: a2?.gap ?? (r2 ? 8 : 10) })), s2 = typeof t2.lead == `string` ? o2.add(new ha(n2, {}, { size: i2, icon: t2.lead, glyph: t2.glyph })) : t2.lead ? o2.add(t2.lead) : null, c2 = o2.add(new R(n2, { dir: `col`, align: `stretch`, gap: 0, grow: 1, shrink: 1 })), l2 = t2.cap === void 0 ? null : c2.add(new li(n2, {}, { px: a2?.cap ?? n2.fs(r2 ? `xs` : `sm`), weight: 700, color: M.ink500 }, t2.cap, 1.25)), u2 = c2.add(new li(n2, {}, { px: a2?.name ?? n2.fs(D.short ? `x2` : `xl`), weight: 800, color: t2.color ?? M.ink900 }, t2.name, 1.15)), d2 = t2.sub === void 0 ? null : c2.add(new li(n2, {}, { px: a2?.sub ?? n2.fs(r2 ? `xs` : `sm`), weight: a2?.subWeight ?? 500, color: M.ink500 }, t2.sub, 1.3));
  return t2.help && o2.add(new qi(n2, { shrink: 0 }, t2.help[0], t2.help[1], a2?.coin)), { row: o2, lead: s2, cap: l2, name: u2, sub: d2 };
}
var _a = { white: { r: N.pill, fill: [[0, `#ffffff`], [1, M.sky200]], border: [1.5, M.sky400], drop: [[2, 0, j(0.14)]] }, gold: { r: N.pill, fill: [[0, M.gold200], [0.55, M.gold300], [1, M.gold400]], border: [1.5, M.gold600], inset: [[1.5, `rgba(255,255,255,0.6)`]], drop: [[2, 0, j(0.16)]] }, cream: { r: N.pill, fill: [[0, `#fffbe6`], [0.6, `#f8eed6`], [1, `#f1dcb0`]], border: [2.5, `#d09a3c`], drop: [[2, 0, j(0.22)]] }, sq: { r: N.md, fill: [[0, `#ffffff`], [1, `#e9f0f9`]], border: [1.5, `#d3deec`], drop: [[2, 0, j(0.16)]] } }, va = class extends I {
  on = true;
  tone;
  constructor(e2, t2, n2, r2, i2 = {}) {
    let a2 = i2.size ?? (D.narrow ? 30 : 32), o2 = i2.tone === `sq` ? Math.round(a2 * (D.narrow ? 1.55 : 1.15)) : a2;
    super(e2, { w: o2, h: a2, shrink: 0, ...t2 }, ``, null), this.tone = i2.tone ?? `white`, this.add(new H(e2, { abs: { x: 0, y: 0 }, w: o2, h: a2 }, (e3, t3, r3, a3) => {
      if (i2.glyph === `block`) {
        let i3 = r3 / 2, o4 = a3 / 2, s3 = a3 * 0.36, c3 = a3 * 0.27, l2 = a3 * 0.11, u2 = a3 * 0.17, d2 = n2 === `left` ? -1 : 1;
        e3.beginPath(), e3.moveTo(i3 + d2 * s3, o4), e3.lineTo(i3 + d2 * (s3 - u2 * 1.9), o4 - c3), e3.lineTo(i3 + d2 * (s3 - u2 * 1.9), o4 - l2), e3.lineTo(i3 - d2 * s3, o4 - l2), e3.lineTo(i3 - d2 * s3, o4 + l2), e3.lineTo(i3 + d2 * (s3 - u2 * 1.9), o4 + l2), e3.lineTo(i3 + d2 * (s3 - u2 * 1.9), o4 + c3), e3.closePath();
        let f2 = e3.createLinearGradient(0, o4 - c3, 0, o4 + c3);
        f2.addColorStop(0, `#ffe680`), f2.addColorStop(1, M.gold500), e3.fillStyle = f2, e3.fill(), e3.lineJoin = `round`, e3.strokeStyle = M.gold800, e3.lineWidth = 1.4 * t3, e3.stroke();
        return;
      }
      let o3 = r3 / 2, s2 = r3 * 0.13, c2 = n2 === `left` ? 1 : -1;
      if (i2.glyph === `tri`) {
        let t4 = r3 * 0.2, n3 = -c2 * r3 * 0.03;
        e3.fillStyle = `#1c2c59`, e3.beginPath(), e3.moveTo(o3 + n3 - c2 * t4, o3), e3.lineTo(o3 + n3 + c2 * t4 * 0.75, o3 - t4), e3.lineTo(o3 + n3 + c2 * t4 * 0.75, o3 + t4), e3.closePath(), e3.fill();
        return;
      }
      e3.strokeStyle = this.tone === `gold` ? M.ink900 : M.navy800, e3.lineWidth = r3 * 0.12, e3.lineCap = `round`, e3.lineJoin = `round`, e3.beginPath(), e3.moveTo(o3 + s2 * c2 * 0.6, o3 - s2 * 1.3), e3.lineTo(o3 - s2 * c2 * 0.8, o3), e3.lineTo(o3 + s2 * c2 * 0.6, o3 + s2 * 1.3), e3.stroke();
    })), this.tapMin = D.narrow ? 40 : 30, this.onTap(() => {
      this.on && r2();
    }), this.look();
  }
  look() {
    this.setSkin(`mau-arrow-${this.tone}`, _a[this.tone]), this.kids[0].update(this.tone), this.c.setAlpha(this.on ? 1 : 0.5), this.sound = this.on;
  }
  state(e2, t2 = this.tone) {
    (e2 !== this.on || t2 !== this.tone) && (this.on = e2, this.tone = t2, this.look());
  }
}, ya = class extends R {
  prev;
  next;
  l;
  page = 1;
  pages = 1;
  sq;
  constructor(e2, t2, n2) {
    super(e2, { dir: `row`, align: `center`, gap: D.narrow ? 8 : 12, ...t2 });
    let r2 = n2.text ?? ((e3, t3) => `${e3}/${t3}`), i2 = this.sq = n2.look === `sq`, a2 = i2 ? { tone: `sq`, glyph: `block`, size: n2.size } : {};
    this.prev = this.add(new va(e2, {}, `left`, () => n2.turn(this.page - 1), a2));
    let o2 = { px: n2.px ?? e2.fs(D.narrow ? `md` : `lg`), weight: 800, color: i2 ? M.ink900 : M.ink700 }, s2 = i2 && D.narrow ? this.add(new I(e2, { pad: [2, 14] }, `mau-pager-pill`, _a.sq)) : this;
    this.l = s2.add(new L(e2, {}, o2, ``)), this.next = this.add(new va(e2, {}, `right`, () => n2.turn(this.page + 1), a2)), this.fmt = r2, this.set(n2.page, n2.pages);
  }
  fmt;
  set(e2, t2) {
    this.page = e2, this.pages = Math.max(1, t2), this.l.text = this.fmt(e2, this.pages);
    let n2 = e2 > 1, r2 = e2 < this.pages;
    return this.sq ? (this.prev.state(n2), this.next.state(r2)) : (this.prev.state(n2, n2 ? `gold` : `white`), this.next.state(r2, r2 ? `gold` : `white`)), this;
  }
};
function ba(e2, t2, n2, r2, i2, a2 = [0.5, 0.6]) {
  let o2 = t2.add(new R(e2, { w: n2, h: r2, shrink: 0 })), s2 = Math.round(r2 * 0.22);
  return o2.add(new st(e2, { abs: { x: 0, y: 0 }, w: n2, h: r2 }, i2, { corners: [N.lg, N.lg, 0, 0], focus: a2 })), o2.add(new I(e2, { abs: { x: 0, y: r2 - s2 }, w: n2, h: s2 }, `kd-pop-fade`, { r: 0, fill: [[0, `rgba(255,255,255,0)`], [1, `#ffffff`]] })), o2;
}
function xa(e2, t2, n2, r2, i2 = ``) {
  let a2 = D.narrow, o2 = t2.add(new R(e2, { abs: { x: 0, y: 0 }, w: n2, dir: `col`, align: `start`, gap: 2, pad: [a2 ? 8 : 12, a2 ? 40 : 48, 0, 14] }));
  return o2.add(new V(e2, {}, St(D.short ? Math.round(e2.fs(`x2`) * 1.1) : e2.fs(`x2`), `#ffffff`, a2 ? 4 : 5), 1.2, 1, r2)), o2.add(new V(e2, {}, St(e2.fs(a2 ? `sm` : `md`), M.gold200, 3.5), 1.3, 1, i2));
}
function Sa(e2, t2, n2 = {}) {
  let r2 = t2 === `live` ? M.rose600 : t2 === `soon` ? M.sky700 : M.ink500, i2 = D.short || D.narrow, a2 = new I(e2, { dir: `row`, align: `center`, gap: 5, pad: [3, 12, 3, 10], shrink: 0, ...n2.lay }, `ev-seal-${t2}`, { r: N.pill, fill: r2, drop: [[2, 3, `rgba(20,30,60,0.25)`]] });
  return a2.add(new z(e2, n2.icon ?? (i2 ? 14 : 18), `hourglass`, `#ffffff`)), { seal: a2, text: a2.add(new L(e2, {}, { px: e2.fs(n2.fs ?? (i2 ? `xs` : `sm`)), weight: 700, color: `#ffffff` }, ``)) };
}
function Ca(e2, t2) {
  let n2 = e2.root, r2 = D.narrow, i2 = t2.size === `lg`, a2 = e2.add(new R(n2, { dir: `col`, align: t2.align ?? `start`, gap: 0, shrink: 0 })), o2 = t2.top ? a2.add(new L(n2, {}, St(r2 ? n2.fs(`xs`) : Gi(n2, 15), `#ffffff`, 3.5), t2.top)) : null, s2 = a2.add(new R(n2, { dir: `row`, align: `center`, gap: 6 })), c2 = D.short ? n2.fs(i2 ? `x3` : `x2`) : n2.fs(i2 ? `x2` : `xl`);
  return t2.icon && s2.add(t2.glyph ? new Q(n2, t2.icon, Math.round(c2 * 1.05)) : new z(n2, Math.round(c2 * 0.95), t2.icon)), { col: a2, top: o2, value: s2.add(new L(n2, {}, { ...St(c2, t2.color ?? `#ffffff`, r2 ? 4 : 5), weight: 900 }, t2.value)), cap: t2.cap ? a2.add(new L(n2, {}, St(r2 ? n2.fs(`xs`) : Gi(n2, 14), `#ffffff`, 3.5), t2.cap)) : null };
}
var wa = (e2, t2) => new H(e2, { w: t2, h: t2, shrink: 0 }, (e3, t3, n2) => {
  let r2 = 2 * t3, i2 = e3.createLinearGradient(0, 0, 0, n2);
  i2.addColorStop(0, `#ff6b5e`), i2.addColorStop(1, `#d42d24`), e3.fillStyle = i2, e3.lineJoin = `round`, e3.strokeStyle = i2, e3.lineWidth = 3 * t3, e3.beginPath(), e3.moveTo(n2 / 2, r2 + n2 * 0.06), e3.lineTo(n2 - r2, n2 - r2 - n2 * 0.08), e3.lineTo(r2, n2 - r2 - n2 * 0.08), e3.closePath(), e3.fill(), e3.stroke(), e3.fillStyle = `#ffffff`, e3.beginPath(), e3.roundRect(n2 / 2 - n2 * 0.055, n2 * 0.34, n2 * 0.11, n2 * 0.3, n2 * 0.05), e3.fill(), e3.beginPath(), e3.arc(n2 / 2, n2 * 0.74, n2 * 0.065, 0, Math.PI * 2), e3.fill();
});
function Ta(e2, t2 = {}, n2 = {}) {
  let r2 = D.narrow, i2 = n2.px ?? (r2 ? e2.fs(`sm`) : Gi(e2, 16)), a2 = new I(e2, { dir: `row`, align: `center`, gap: r2 ? 6 : 8, pad: r2 ? [5, 10, 5, 8] : [7, 16, 7, 12], ...t2 }, `mau-warn`, { r: N.lg, fill: [[0, `#ffffff`], [1, `#ffe4e2`]], border: [1.5, `#f2b3ad`], drop: [[2, 4, j(0.14)]] });
  a2.add(wa(e2, Math.round(i2 * 1.45)));
  let o2 = a2.add(new V(e2, { shrink: 1 }, { px: i2, weight: 800, color: `#b3261e` }, 1.3, n2.lines ?? 2, ``));
  return n2.wrap && o2.setWrap(n2.wrap), { chip: a2, text: o2 };
}
function Ea(e2, t2, n2) {
  return new H(e2, { w: n2, h: n2, shrink: 0 }, (e3, n3, r2) => {
    let i2 = r2 / 2;
    if (!t2) {
      e3.fillStyle = `#ffffff`, e3.strokeStyle = `#b9c3d6`, e3.lineWidth = 2 * n3, e3.beginPath(), e3.arc(i2, i2, i2 - 1.5 * n3, 0, Math.PI * 2), e3.fill(), e3.stroke();
      return;
    }
    let a2 = e3.createRadialGradient(i2 * 0.7, i2 * 0.6, 0, i2, i2, i2);
    a2.addColorStop(0, `#fff3b8`), a2.addColorStop(0.55, `#f6c445`), a2.addColorStop(1, `#d4901a`), e3.fillStyle = a2, e3.beginPath(), e3.arc(i2, i2, i2 - 0.5 * n3, 0, Math.PI * 2), e3.fill(), e3.strokeStyle = `#ffffff`, e3.lineWidth = 2.6 * n3, e3.lineCap = `round`, e3.lineJoin = `round`, e3.beginPath(), e3.moveTo(r2 * 0.28, r2 * 0.52), e3.lineTo(r2 * 0.44, r2 * 0.68), e3.lineTo(r2 * 0.73, r2 * 0.36), e3.stroke();
  }, 1, () => `mau-coin|${t2}|${n2}`);
}
var Da = class extends R {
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
    this.c.setPosition(Math.round((e2 + (this.lay.dx ?? 0)) * i2), Math.round((t2 + (this.lay.dy ?? 0)) * i2)), Math.abs(n2 - this.used) > 0.5 && (this.fix = n2, Ir(this));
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
}, Oa = class extends Jr {
  constructor(e2, t2, n2 = {}) {
    super(e2, t2, { gap: n2.gap ?? 4, rowGap: n2.rowGap ?? n2.gap ?? 4, width: n2.width, justify: n2.justify, align: n2.align, size: `shrink` });
  }
}, ka = (e2) => {
  let t2 = `quality/stage-${e2}`;
  return x(t2) ? b(t2) : ``;
}, Aa = (e2) => {
  let t2 = `quality/shelf-${e2}`;
  return x(t2) ? b(t2) : ka(e2);
}, ja = (e2, t2, n2) => {
  e2.fillStyle = M.sky100, e2.fillRect(0, 0, t2, n2);
}, Ma = class extends H {
  pic = null;
  url = ``;
  constructor(e2, t2, n2 = {}) {
    super(e2, t2, (e3, t3, r2, i2) => {
      if (n2.r) {
        let a3 = Math.min(n2.r * t3, r2 / 2, i2 / 2), o2 = n2.flat, s2 = o2 === `top` ? [0, 0, a3, a3] : o2 === `bottom` ? [a3, a3, 0, 0] : o2 === `right` ? [a3, 0, 0, a3] : [a3, a3, a3, a3];
        e3.beginPath(), e3.roundRect(0, 0, r2, i2, s2), e3.clip();
      }
      (n2.under ?? ja)(e3, r2, i2, t3);
      let a2 = this.pic;
      a2 && se(e3, a2, r2, i2, n2.focus ?? [0.5, 0.62]), n2.over?.(e3, r2, i2, t3);
    }, 0, () => (n2.under || n2.over) && n2.key === void 0 ? `` : `stage|${n2.key ?? ``}|${this.url}|${+!!this.pic}|${n2.r ?? 0}|${n2.flat ?? ``}|${n2.focus ?? ``}`), this.src(n2.url ?? ``), this.haloSiblings = !!n2.over;
  }
  src(e2) {
    return e2 === this.url ? this : (this.url = e2, this.pic = e2 ? wt(e2) : null, this.blank = !!e2 && !this.pic, this.pic ? (this.update(`${e2}|1`), this) : (this.update(`${e2}|0`), e2 && ce(e2).then((t2) => {
      this.url === e2 && this.c.active && (this.pic = t2, this.blank = false, this.update(`${e2}|1`));
    }), this));
  }
}, Na = class extends R {
  l;
  bar;
  constructor(e2, t2, n2) {
    super(e2, { dir: `row` });
    let r2 = n2 ?? { px: e2.fs(`xs`), weight: 500, color: M.ink700 };
    this.l = this.add(new V(e2, {}, r2, n2 ? 1.2 : 1.45, 0, t2)), this.bar = this.add(new I(e2, { abs: { x: 0, y: 0 }, h: n2 ? 1.5 : 1 }, n2 ? `tbc-strike-${r2.color}` : `tbc-strike-in`, { r: 0, fill: r2.color }));
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = this.l, a2 = this.bar.lay.h ?? 1;
    this.bar.lay.w = i2.w, this.bar.measure(), this.bar.arrange(i2.x, Math.round(r2 / 2), i2.w, a2);
  }
}, Pa = class extends I {
  tx;
  constructor(e2, t2, n2, r2) {
    super(e2, { dir: `row`, align: `center`, pad: [1, 8], ...t2 }, `tagflag-${n2}`, n2 === `gold` ? { r: N.sm, fill: [[0, M.gold200], [0.6, M.gold400], [1, M.gold500]], drop: [[2, 0, j(0.25)]] } : { r: N.sm, fill: [[0, M.rose500], [1, M.rose700]], drop: [[2, 0, j(0.25)]] }), this.tx = this.add(new V(e2, {}, { px: e2.fs(`xs`), weight: 800, color: n2 === `gold` ? M.gold900 : `#ffffff` }, 1.5, 0, r2));
  }
}, Fa = { blue: { r: N.pill, inset: [[2, `#ffffff`]], radial: { cx: 0.5, cy: 0.32, stops: [[0, `#ffffff`], [1, Te(M.sky300, 82, `#ffffff`)]] }, drop: [[3, 0, j(0.3)]] }, gold: { r: N.pill, inset: [[2, `#ffffff`]], radial: { cx: 0.5, cy: 0.32, stops: [[0, M.gold100], [1, Te(M.gold400, 79, M.gold100)]] }, drop: [[3, 0, `rgba(120,80,0,0.35)`]] }, navy: { r: N.pill, inset: [[2, `#ffffff`]], radial: { cx: 0.5, cy: 0.32, stops: [[0, M.navy400], [1, Te(M.navy900, 74, M.navy400)]] }, drop: [[3, 0, j(0.3)]] } }, Ia = class extends R {
  icon;
  num;
  numL;
  constructor(e2, t2, n2) {
    let r2 = n2.size, i2 = n2.tone ?? `blue`, a2 = n2.iconSize ?? pt(r2 * 0.55);
    super(e2, { w: r2, h: r2, dir: `row`, align: `center`, justify: `center`, shrink: 0, ...t2 }), this.add(new I(e2, { abs: { x: -1, y: -1 }, w: r2 + 2, h: r2 + 2 }, `medal-${i2}`, Fa[i2])), this.icon = this.add(n2.glyph ? new Q(e2, n2.icon ?? ``, a2) : new z(e2, a2, n2.icon ?? ``, n2.color ?? (i2 === `navy` ? `#ffffff` : void 0))), this.num = this.add(new I(e2, { abs: { r: -6, b: -4 }, minW: 22, h: 20, pad: [0, 5], dir: `row`, align: `center`, justify: `center` }, `medal-num`, { r: N.pill, border: [2, `#ffffff`], inset: [[1, M.gold700]], fill: [[0, M.gold200], [1, M.gold500]] })), this.numL = this.num.add(new L(e2, {}, { px: e2.fs(`xs`), weight: 800, color: M.gold900 }, ``)), this.badge = n2.badge;
  }
  set badge(e2) {
    let t2 = e2 !== void 0 && e2 !== ``;
    this.num.shown = t2, t2 && (this.numL.text = String(e2));
  }
}, La = null, Ra = class extends H {
  text;
  xs;
  constructor(e2, t2, n2, r2 = `sm`) {
    super(e2, t2, (e3, t3, n3, r3) => {
      let i2 = this.root.fs(`xs`), a2 = 2 * t3, o2 = (this.xs ? -8 : -6) * Math.PI / 180;
      e3.translate(n3 / 2, r3 / 2), e3.rotate(o2), e3.translate(-n3 / 2, -r3 / 2), e3.beginPath(), e3.roundRect(a2 / 2, a2 / 2, n3 - a2, r3 - a2, N.md * t3), e3.fillStyle = `rgba(255,255,255,0.85)`, e3.fill(), e3.lineWidth = a2, e3.strokeStyle = M.rose600, e3.stroke(), e3.fillStyle = M.rose600, e3.font = `800 ${i2}px ${P}`, e3.textAlign = `center`, e3.textBaseline = `middle`, e3.fillText(this.text, n3 / 2, r3 / 2 + i2 * 0.05);
    }, 4), this.text = n2, this.xs = r2 === `xs`, this.update(n2);
  }
  intrinsic() {
    return La ??= document.createElement(`canvas`).getContext(`2d`), La.font = `800 ${this.root.fs(`xs`)}px ${P}`, [La.measureText(this.text).width / this.k + (this.xs ? 12 : 16) + 4, this.xs ? 24 : 26];
  }
}, za = class extends R {
  constructor(e2, t2, n2 = {}) {
    super(e2, { dir: `row`, align: `center`, gap: D.narrow ? 8 : 16, shrink: 0, ...t2 });
    let r2 = this.add(new ri(e2, {}, { flat: !n2.named, glyph: G.ngoc, label: T(`ui.money.ngoc`), amount: 0, tip: [T(`ui.money.ngoc`), T(`ui.money.ngocTip`)] }));
    n2.plus && (r2.tail.add(new W(e2, {}, { size: D.row, variant: `primary`, text: `+`, ...typeof n2.plus == `object` ? n2.plus : {} }, () => de(`topup`, true))).tapMin = 26);
    let i2 = n2.khoa === false ? null : this.add(new ri(e2, {}, { flat: !n2.named, glyph: G.khoa, label: T(`ui.money.khoa`), amount: 0, tip: [T(`ui.money.khoa`), T(`ui.money.khoaTip`)] })), a2 = n2.phieu ? this.add(new ri(e2, {}, { flat: !n2.named, glyph: G.phieu, label: T(`ui.money.phieu`), amount: 0 })) : null;
    for (let e3 of [r2, i2, a2]) e3 && n2.numPx && e3.numPx(n2.numPx), e3 && n2.gapIn !== void 0 && (e3.lay.gap = n2.gapIn);
    let o2 = lt(() => {
      let e3 = ye.wallet, t3 = !ye.walletLoaded;
      r2.set({ amount: e3.ngoc, label: T(`ui.money.ngoc`), tip: [T(`ui.money.ngoc`), T(`ui.money.ngocTip`)], wait: t3 }), i2?.set({ amount: e3.khoa, label: T(`ui.money.khoa`), tip: [T(`ui.money.khoa`), T(`ui.money.khoaTip`)], wait: t3 }), a2?.set({ amount: e3.phieu ?? 0, label: T(`ui.money.phieu`), wait: t3 });
    });
    this.c.once(K.GameObjects.Events.DESTROY, o2);
  }
};
function Ba(e2, t2, n2, r2 = M.ink500, i2 = {}) {
  let a2 = new V(e2, {}, { px: i2.px ?? e2.fs(`xs`), weight: i2.weight ?? 500, color: r2 }, 1.45, i2.max ?? 0, n2);
  return a2.setWrap(t2), a2;
}
var Va = class extends R {
  step;
  constructor(e2, t2, n2, r2) {
    if (super(e2, { dir: `row`, align: `center`, justify: n2.bare ? `center` : `between`, gap: 8 }), n2.bare) {
      this.step = this.add(new Kr(e2, {}, { value: n2.value, min: 1, max: n2.max, maxWhy: n2.maxWhy }, r2));
      return;
    }
    let i2 = this.add(lo(e2, T(`ui.kit.qty`))), a2 = this.add(new R(e2, { dir: `row`, align: `center`, justify: `end`, grow: 1, shrink: 1 }));
    this.step = a2.add(new Kr(e2, {}, { value: n2.value, min: 1, max: n2.max, showMax: true, maxWhy: n2.maxWhy }, r2)), i2.measure(), this.step.measure();
    let o2 = i2.mw + 8 + this.step.mw;
    o2 > t2 && (this.lay.gap = 4, o2 = i2.mw + 4 + this.step.mw), o2 > t2 && (this.lay.dir = `col`, this.lay.align = `stretch`, this.lay.justify = `start`, this.lay.gap = 6);
  }
  get value() {
    return this.step.value;
  }
  set value(e2) {
    this.step.value = e2;
  }
}, Ha = () => D.narrow ? 70 : 64, Ua = { r: N.pill, border: [2.5, `#d5dbe7`], fill: [[0, `#ffffff`], [1, `#eceff8`]], drop: [[1, 0, j(0.08)], [2, 6, j(0.12)]] }, Wa = `ui/paper-cloud`, Ga = () => D.narrow ? `xl` : `lg`;
function Ka(e2, t2) {
  let n2 = new R(e2, { dir: `row`, align: `center`, justify: `center`, gap: 8, pad: [4, 0, 0, 0] }), r2 = (t3) => {
    x(Wa) && n2.add(new Xe(e2, { w: 30, h: 19, shrink: 0 }).src(`ui:${Wa}`, b(Wa))).img.setFlipX(t3).setAlpha(0.7);
  };
  return r2(true), n2.add(new L(e2, { shrink: 1 }, { px: e2.fs(Ga()), weight: 700, color: M.ink700 }, t2)), r2(false), n2;
}
var qa = class extends R {
  constructor(e2, t2, n2) {
    super(e2, { dir: `col`, align: `stretch`, gap: 6, ...t2 });
    let r2 = n2.have < n2.need, i2 = this.add(new R(e2, { dir: `row`, align: `center`, gap: 10, pad: [2, 2] }));
    n2.item ? i2.add(new _n(e2, { shrink: 0 }, { size: 32, compare: false, still: true })).item = { uid: `cost-${n2.item}`, id: n2.item, qty: 1 } : i2.add(new Q(e2, n2.cur ? G[n2.cur] : n2.glyph ?? ``, 28));
    let a2 = e2.fs(Ga()), o2 = n2.label ?? (n2.item ? he.item(n2.item) : on(n2.cur ?? `linhThach`));
    i2.add(new L(e2, { grow: 1, shrink: 1 }, { px: a2, weight: 700, color: M.ink900 }, o2));
    let s2 = i2.add(new R(e2, { dir: `row`, align: `center`, gap: 4, shrink: 0 }));
    if (s2.add(new L(e2, {}, { px: a2, weight: 800, color: r2 ? M.danger : M.ink900 }, nn(n2.have))), s2.add(new L(e2, {}, { px: a2, weight: 600, color: M.ink500 }, `/ ${nn(n2.need)}`)), !r2) return;
    let c2 = n2.go ? null : n2.cur === `linhThach` ? un() : n2.item ? dn(n2.item) : null;
    if (!c2) {
      n2.go && i2.onTap(() => n2.go(this));
      return;
    }
    let l2 = this.add(new R(e2, { dir: `row`, align: `center`, justify: `center`, gap: 6 }));
    l2.add(new I(e2, { w: 18, h: 18, shrink: 0, dir: `row`, align: `center`, justify: `center` }, `lack-dot`, { r: N.pill, fill: M.danger })).add(new L(e2, {}, { px: e2.fs(`xs`), weight: 900, color: `#ffffff` }, `!`)), l2.add(Ba(e2, Ut(e2.scene, 300) - 28 - 24, T(`ui.why.need`, { item: o2, n: E(n2.need), have: E(n2.have) }), M.danger, { px: e2.fs(`lg`), weight: 700 })), this.add(to(e2, c2));
  }
}, Ja = { r: N.pill, border: [1, `#dbe2ec`], fill: [[0, `#ffffff`], [1, `#eef2f8`]], drop: [[1, 0, j(0.07)], [2, 6, j(0.1)]] }, Ya = class extends I {
  constructor(e2, t2, n2) {
    super(e2, { dir: `row`, align: `center`, justify: `center`, gap: 6, pad: [5, 10, 5, 8], ...t2 }, `cost-chip`, Ja);
    let r2 = n2.have < n2.need;
    n2.item ? this.add(new _n(e2, { shrink: 0 }, { size: 32, compare: false, still: true })).item = { uid: `cost-${n2.item}`, id: n2.item, qty: 1 } : this.add(new Q(e2, n2.cur ? G[n2.cur] : n2.glyph ?? ``, 30));
    let i2 = e2.fs(Ga());
    if (this.add(new L(e2, { shrink: 0 }, { px: i2, weight: 800, color: r2 ? M.danger : M.ink900 }, nn(n2.have))), this.add(new L(e2, { shrink: 0 }, { px: i2, weight: 600, color: M.ink500 }, `/ ${nn(n2.need)}`)), !r2) return;
    let a2 = n2.go ?? (n2.cur === `linhThach` ? () => co(this.scene, U(this), n2.have, n2.need) : n2.item ? () => oo(this.scene, this, n2.item, n2.need - n2.have) : void 0);
    a2 && this.onTap(() => a2(this));
  }
};
function Xa(e2, t2, n2, r2, i2, a2) {
  let o2 = e2.add(new R(t2, { dir: `row`, align: `center`, gap: 12, pad: [0, 22, 2, 0] })), s2 = r2.size ?? (D.narrow ? 56 : 48), c2 = r2.item ? o2.add(new _n(t2, {}, { size: s2, compare: true, noPin: r2.noPin })) : null, l2 = r2.medal ? $(D.narrow ? 60 : 82) : Ha();
  c2 ? c2.item = r2.item : r2.icon && r2.medal ? o2.add(new ha(t2, { shrink: 0 }, { size: l2, icon: r2.icon, glyph: true })) : r2.icon && o2.add(new I(t2, { w: l2, h: l2, shrink: 0, dir: `row`, align: `center`, justify: `center` }, `ask-disc`, Ua)).add(new Q(t2, r2.icon, Math.round(l2 * 0.72)));
  let u2 = o2.add(new R(t2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1 })), d2 = n2 - 22 - (c2 ? s2 * ct() + 12 : r2.icon ? l2 + 12 : 0), f2 = u2.add(new V(t2, {}, { px: a2 ?? t2.fs(D.short ? `x3` : `xl`), weight: 800, color: M.ink900 }, 1.25, 0, i2));
  return tn(f2, d2), { head: o2, col: u2, cell: c2, title: f2, tw: d2 };
}
var Za = class extends Jr {
  add(e2) {
    let t2 = D.narrow && !D.short;
    return e2 instanceof W && (e2.variant === `primary` && e2.set({ variant: `gold` }), D.short ? e2.set({ size: D.ctl }) : (e2.set({ size: `lg` }), e2.label.style({ px: e2.root.fs(Ga()) }), e2.lay.minW = Math.max(e2.lay.minW ?? 0, t2 ? 108 : 104))), super.add(e2);
  }
}, Qa = class extends ni {
  have;
  amount;
  haveL;
  constructor(e2, t2, n2) {
    super(e2, {}, { ...n2, have: void 0, size: `lg` }), this.haveL = t2, this.have = n2.have, this.amount = n2.amount, this.sync();
  }
  set(e2) {
    `have` in e2 && (this.have = e2.have), e2.amount !== void 0 && (this.amount = e2.amount), super.set({ ...e2, have: void 0 }), this.sync();
  }
  sync() {
    let e2 = this.have !== void 0 && this.have < this.amount;
    this.haveL.shown = e2, e2 && (this.haveL.text = `${E(this.have)} /`);
  }
};
function $a(e2, t2, n2, r2, i2) {
  let a2 = D.short;
  e2.parent instanceof I && (e2.parent.cloudIf = () => D.narrow && !D.short);
  let o2 = e2.add(new R(t2, { dir: a2 ? `row` : `col`, align: a2 ? `center` : `stretch`, gap: a2 ? 8 : 4, grow: 1 })), s2 = null;
  if (n2) {
    let e3 = o2.add(new R(t2, { dir: `row`, align: `center`, gap: 6, pad: [2, 0], ...a2 ? { grow: 1, shrink: 1, w: 0 } : {} }));
    e3.add(new L(t2, { shrink: 0 }, { px: t2.fs(Ga()), weight: 700, color: M.ink700 }, T(`ui.kit.total`))), e3.add(new R(t2, { grow: 1 }));
    let r3 = e3.add(new V(t2, { shrink: 0 }, { px: t2.fs(`xl`), weight: 700, color: M.danger }, 1));
    s2 = e3.add(new Qa(t2, r3, n2));
  } else a2 && o2.add(new R(t2, { grow: 1 }));
  let c2 = o2.add(new Za(t2, { ...n2 || a2 ? {} : { grow: 1 } }, { gap: 10, rowGap: 8, justify: D.narrow && !a2 ? `center` : `end`, size: `shrink` }));
  return r2 && c2.add(new W(t2, {}, { size: D.ctl, variant: `line`, text: T(`ui.kit.cancel`), ...i2 && { icon: i2 } }, r2)), { acts: c2, sum: s2 };
}
function eo(e2, t2) {
  let n2 = (e3) => () => {
    kt(), e3();
  }, r2 = new Set((t2.go ?? []).map((e3) => e3.icon)), i2 = t2.item && ln(t2.item) ? t2.item : ``, a2 = i2 ? [{ icon: `treasure-pavilion`, title: `${T(`ui.kit.quickBuy`)} · ${T(`ui.win.treasure`)}`, run: (n3) => so(e2.scene, U(n3), i2, t2.short) }] : [], o2 = (e3) => !i2 || e3 !== `treasure-pavilion`;
  for (let e3 of t2.go ?? []) o2(e3.icon) && a2.push({ icon: e3.icon, title: e3.label, run: n2(e3.run) });
  for (let e3 of t2.src) {
    if (!o2(e3.icon)) continue;
    let t3 = r2.has(e3.icon) ? void 0 : e3.run;
    a2.push({ icon: e3.icon, title: e3.text, run: t3 ? n2(t3) : void 0 });
  }
  return a2;
}
function to(e2, t2, n2 = [], r2) {
  let i2 = new R(e2, { dir: `col`, align: `stretch`, gap: 6 }), a2 = (r2 ?? Ut(e2.scene, 300) - 28) - 26 - 12 - 12 - 24;
  for (let r3 of eo(e2, t2)) {
    if (n2.includes(r3.title)) continue;
    let t3 = i2.add(new I(e2, { dir: `row`, align: `center`, gap: 10, pad: r3.run ? [7, 12] : [2, 4], minH: r3.run ? 40 : 0 }, r3.run ? `way` : ``, r3.run ? We(N.md, Ye) : null));
    r3.icon && t3.add(new z(e2, 26, r3.icon));
    let o2 = r3.run ? sr(r3.title) : r3.title;
    if (t3.add(new V(e2, { grow: 1, shrink: 1 }, { px: e2.fs(Ga()), weight: r3.run ? 700 : 500, color: r3.run ? M.ink900 : M.ink700 }, 1.3, 0, o2)).setWrap(a2), r3.run) {
      let n3 = r3.run;
      t3.add(new Yt(e2, { w: 12, h: 12, shrink: 0 }, Ht(e2.scene, Te(M.sky700, 70, M.navy800), e2.k))), t3.onTap(() => n3(t3), o2 === r3.title ? void 0 : () => Et(e2.scene, U(t3), o2, r3.title));
    }
  }
  return i2;
}
function no(e2, t2, n2 = 2, r2 = {}, i2) {
  let a2 = new R(e2, { dir: `row`, align: `center`, gap: 4, ...r2 });
  for (let r3 of eo(e2, t2).filter((e3) => e3.run).slice(0, n2)) {
    let t3 = sr(r3.title), n3 = r3.run;
    if (i2) {
      let o3 = a2.add(new W(e2, { shrink: 0 }, { variant: `line`, text: t3, tip: t3 === r3.title ? void 0 : r3.title, ...i2 }, () => n3(o3)));
      continue;
    }
    let o2 = a2.add(new Xt(e2, { shrink: 0 }, { text: t3, icon: r3.icon, size: `sm` }, () => n3(o2)));
    t3 !== r3.title && o2.onTap(() => n3(o2), () => Et(e2.scene, U(o2), t3, r3.title));
  }
  return a2;
}
function ro(e2, t2, n2) {
  let r2 = e2.scene, i2 = U(e2);
  Vt(r2, i2, (e3, i3, a2) => {
    e3.lay.gap = 8, e3.add(new R(a2, { pad: [0, 22, 0, 0] })).add(Ba(a2, Ut(r2, 300) - 28 - 22, t2, M.ink900, { px: a2.fs(`lg`), weight: 800 })), e3.add(to(a2, n2));
  }, { width: 300, place: `side`, over: Tt(r2, i2) });
}
var io = (e2) => e2.charAt(0).toLocaleLowerCase() + e2.slice(1);
function ao(e2, t2, n2) {
  let r2 = n2.price === void 0 || n2.onlack ? void 0 : n2.cur ?? (n2.glyph || n2.label ? void 0 : `linhThach`);
  r2 === `linhThach` ? n2.lackSrc || (n2 = { ...n2, lackSrc: un() }) : r2 === `ltThuong` ? n2.lackSrc || (n2 = { ...n2, lackSrc: fn() }) : r2 && (n2 = { ...n2, lackLabel: n2.lackLabel ?? T(r2 === `khoa` ? `ui.win.welfare` : `ui.liveops.topup`), onlack: () => {
    kt(), de(r2 === `khoa` ? `welfare` : `topup`, true);
  } });
  let i2 = (n2.cur === `ngoc` || n2.cur === `khoa` || n2.cur === `phieu`) && n2.price !== void 0 && !ye.walletLoaded;
  i2 && (n2 = { ...n2, blocked: true, why: T(`ui.kit.loading`) });
  let a2 = Math.max(1, n2.qty ?? 1), o2 = n2.max ?? 1, s2 = n2.r2 ? n2.r2.zoom ?? zt() : 1;
  return Vt(e2, t2, (t3, r3, c2) => {
    let l2 = Bt(e2, n2.width ?? 300, s2) - 28;
    t3.lay.gap = 8;
    let u2 = n2.r2 && !D.short ? n2.r2 : void 0, { col: d2, cell: f2, tw: p2 } = Xa(t3, c2, l2, { item: n2.inst ?? (n2.item ? { uid: `confirm-${n2.item}`, id: n2.item, qty: a2 } : void 0), icon: n2.icon, ...u2 && { size: $(u2.head ?? (D.narrow ? 60 : 72)) } }, n2.title);
    if (u2?.sub && u2.subLite) {
      let [e3, t4] = u2.sub(), n3 = c2.fs(D.narrow ? `xs` : `sm`);
      yt(d2.add(new L(c2, {}, { px: n3, weight: 500, color: t4 }, e3)), n3, p2, 0.8);
    } else if (u2?.sub) {
      let [e3, t4] = u2.sub();
      d2.add(new V(c2, {}, { px: c2.fs(D.narrow ? `md` : `lg`), weight: 800, color: t4 }, 1.25, 2, e3)).setWrap(p2);
    }
    if (u2?.qtyHead && f2?.parent) {
      let e3 = f2.parent, t4 = e3.add(new I(c2, { w: 1.5, h: $(D.narrow ? 46 : 58), shrink: 0 }, `ask-vsep`, { r: 1, fill: `#dcdee5` }));
      e3.kids.splice(e3.kids.indexOf(t4), 1), e3.kids.splice(e3.kids.indexOf(f2) + 1, 0, t4);
    }
    let m2 = (n2.wide ? t3 : d2).add(new R(c2, { dir: `col`, align: `stretch`, gap: 4 })), h2 = () => n2.price !== void 0 && n2.have !== void 0 && Math.floor(n2.have / Math.max(1, n2.price)) === o2 ? T(`ui.kit.maxMoney`, { n: o2 }) : T(`ui.kit.maxCap`, { n: o2 });
    (o2 > 1 || n2.stepper) && (u2?.qtyHead ? d2.add(new R(c2, { dir: `row`, align: `center` })).add(new Kr(c2, {}, { value: a2, min: 1, max: o2, showMax: true, maxWhy: h2 }, (e3) => {
      a2 = e3, n2.onqty?.(e3), A2();
    })) : t3.add(new Va(c2, l2, { value: a2, max: o2, maxWhy: h2, bare: n2.bareQty }, (e3) => {
      a2 = e3, n2.onqty?.(e3), A2();
    })));
    let g2 = n2.below ? t3.add(new R(c2, { dir: `col`, align: `stretch`, gap: 4 })) : null, _2 = t3.add(new R(c2, { dir: `col`, align: `stretch`, gap: 3 })), { acts: v2, sum: ee2 } = $a(r3, c2, n2.price !== void 0 && !u2?.okPrice && !u2?.okInline ? { amount: n2.price, cur: n2.cur, glyph: n2.glyph, label: n2.label, have: n2.have } : void 0, u2?.cancel === false ? null : () => Dt(c2), n2.icons ? `ui/ic-cancel` : void 0), y2 = null, b2 = v2.add(new W(c2, {}, { size: D.ctl, variant: n2.danger ? `danger` : `gold`, text: n2.confirmLabel ?? T(`ui.kit.confirm`) }, () => {
      y2?.run ? y2.run(b2) : O2() && n2.onlack && !n2.blocked ? n2.onlack() : n2.onconfirm(a2);
    })), x2 = null, S2 = null, C2 = 0;
    if (u2 && (u2.okPrice || u2.okInline || u2.parts || u2.cancel === false)) {
      v2.lay.grow = 1, v2.lay.justify = `center`;
      let e3 = $(u2.okPrice || u2.parts ? D.narrow ? 46 : 54 : D.narrow ? 36 : 44);
      if (C2 = u2.cancel === false ? Math.round(l2 * (u2.okW ?? 1)) : Math.round(l2 * (u2.okW ?? 0.6)), b2.set({ dims: { h: e3, minW: C2 } }), u2.parts) {
        let t4 = u2.cancel === false ? l2 : Math.round(l2 * 0.6), n3 = b2.add(new R(c2, { abs: { x: 0, y: e3 * 0.5 }, w: t4, dir: `row`, align: `center`, justify: `center`, gap: 4 }));
        u2.parts().forEach(([e4, t5, r4], i3) => {
          i3 && n3.add(new L(c2, {}, { px: c2.fs(`md`), weight: 800, color: M.navy900 }, `·`)), n3.add(new Q(c2, e4, Math.round($(D.narrow ? 14 : 18)))), n3.add(new L(c2, {}, { px: c2.fs(D.narrow ? `sm` : `md`), weight: 800, color: r4 ? M.danger : M.navy900 }, nn(t5)));
        }), b2.label.lay.dy = -e3 * 0.2;
      }
      if (u2.okInline && n2.price !== void 0) {
        let e4 = n2.glyph ?? G[n2.cur ?? `linhThach`] ?? `gems`, t4 = $(D.narrow ? 36 : 44);
        b2.set({ text: ` `, dims: { h: t4, minW: C2 } }), x2 = b2.add(new R(c2, { abs: { x: 0, y: 0 }, w: C2, h: t4, dir: `row`, align: `center`, justify: `center`, gap: 6 })), x2.add(new L(c2, {}, { px: c2.fs(`lg`), weight: 900, color: M.navy900 }, n2.confirmLabel ?? T(`ui.kit.confirm`))), x2.add(new Q(c2, e4, Math.round($(D.narrow ? 18 : 22)))), S2 = x2.add(new L(c2, {}, { px: c2.fs(`lg`), weight: 900, color: M.navy900 }, ``));
      } else if (u2.okPrice && n2.price !== void 0) {
        let t4 = n2.glyph ?? G[n2.cur ?? `linhThach`] ?? `gems`;
        x2 = b2.add(new R(c2, { abs: { x: 0, y: e3 * 0.52 }, w: C2, dir: `row`, align: `center`, justify: `center`, gap: 4 })), x2.add(new Q(c2, t4, Math.round($(D.narrow ? 16 : 20)))), S2 = x2.add(new L(c2, {}, { px: c2.fs(D.narrow ? `md` : `lg`), weight: 800, color: M.navy900 }, ``)), b2.label.lay.dy = -e3 * 0.2;
      }
    }
    let w2 = n2.label ?? (n2.cur === `ltThuong` ? io(on(`ltThuong`)) : on(n2.cur ?? `linhThach`)), te2 = () => n2.price === void 0 ? void 0 : n2.price * a2, O2 = () => {
      let e3 = te2();
      return e3 !== void 0 && n2.have !== void 0 && n2.have < e3;
    }, k2 = ``, A2 = () => {
      m2.clear(), n2.body?.(m2, c2, a2, n2.wide ? l2 : p2), m2.shown = m2.kids.length > 0, g2 && (g2.clear(), n2.below(g2, c2, a2, l2), g2.shown = g2.kids.length > 0), n2.item && !n2.inst && f2 && (f2.item = { uid: `confirm-${n2.item}`, id: n2.item, qty: a2 });
      let e3 = te2(), t4 = O2();
      ee2?.set({ amount: e3 ?? 0 });
      let r4 = t4 ? T(`ui.why.need`, { item: w2, n: E(e3), have: E(n2.have) }) : ``, o3 = t4 && !!n2.onlack && !n2.blocked, s3 = (t4 || !!n2.blocked) && !i2 && !!n2.lackSrc, d3 = s3 ? eo(c2, n2.lackSrc) : [];
      if (y2 = s3 && !o3 ? d3.find((e4) => e4.run) ?? null : null, x2 && S2 && u2?.okInline) x2.shown = !y2 && !o3, S2.text = E(e3 ?? 0), S2.style({ color: t4 || n2.blocked ? M.danger : M.navy900 });
      else if (x2 && S2) {
        x2.shown = !y2 && !o3, S2.text = E(e3 ?? 0), S2.style({ color: t4 ? M.danger : M.navy900 });
        let n3 = $(D.narrow ? 46 : 54);
        b2.set({ dims: { minW: C2, h: x2.shown ? n3 : $(D.narrow ? 35 : 44) } }), b2.label.lay.dy = x2.shown ? -n3 * 0.2 : 0;
      }
      u2?.icon && !y2 && b2.set({ icon: u2.icon }), b2.set({ ...n2.icons && { icon: y2?.icon ?? `` }, text: y2 ? y2.title : o3 ? n2.lackLabel ?? T(`ui.kit.confirm`) : u2?.okInline && x2?.shown ? ` ` : u2?.okText ? u2.okText(a2) : n2.confirmLabel ?? T(`ui.kit.confirm`), variant: y2 || o3 ? `gold` : n2.danger ? `danger` : `gold`, disabled: !y2 && !o3 && (t4 || !!n2.blocked || a2 < 1), reason: n2.blocked && n2.why ? n2.why : r4 });
      let h3 = [y2?.title ?? ``, o3 ? n2.lackLabel ?? `` : ``].filter(Boolean), v3 = d3.filter((e4) => !h3.includes(e4.title)), A3 = `${o3}|${t4 || !!n2.blocked}|${r4}|${h3.join(`|`)}|${v3.length}`;
      if (A3 !== k2) {
        if (k2 = A3, _2.clear(), t4 && r4 && !n2.blocked && _2.add(Ba(c2, l2, r4, M.danger, { px: c2.fs(Ga()), weight: 700 })), s3) {
          let e4 = n2.blocked && n2.why ? n2.why : ``;
          e4 ? _2.add(Ba(c2, l2, e4, M.ink900, { px: c2.fs(Ga()), weight: 700 })) : v3.length && (u2 ? na(_2, T(`ui.kit.goFind`)) : _2.add(Ka(c2, T(`ui.kit.goFind`)))), ge(n2.lackSrc.item, () => Dt(c2)), v3.length && _2.add(to(c2, n2.lackSrc, h3));
        }
        _2.shown = _2.kids.length > 0;
      }
    };
    A2();
  }, { width: n2.width ?? 300, place: `side`, over: Tt(e2, t2), ...s2 !== 1 && { zoom: s2 }, ...n2.r2 && { cloud: false } });
}
Zr({ lt: co, item: oo });
function oo(e2, t2, n2, r2 = 0) {
  if (ln(n2)) {
    so(e2, U(t2), n2, r2);
    return;
  }
  gn(n2, () => pn(e2, t2, { item: { uid: `find-${n2}`, id: n2, qty: 1 }, actions: be(n2) }));
}
var so = (e2, t2, n2, r2 = 0) => void m(() => import("../shared/shopAsk.js").then((i2) => i2.quickBuy(e2, t2, n2, r2)), []);
function co(e2, t2, n2, r2) {
  Vt(e2, t2, (t3, i2, a2) => {
    t3.lay.gap = 8, t3.add(Ba(a2, Ut(e2, 300) - 28, T(`ui.why.need`, { item: T(`ui.money.linhThach`), n: E(r2), have: E(n2) }), M.danger, { weight: 700 })), t3.add(to(a2, un()));
  }, { width: 300, place: `side`, over: Tt(e2, t2) });
}
function lo(e2, t2) {
  return new L(e2, { shrink: 0 }, { px: e2.fs(`sm`), weight: 600, color: M.ink700 }, t2);
}
var uo = (e2) => {
  let t2 = Te(e2, 60, M.navy900);
  return (e3, n2, r2, i2) => {
    e3.fillStyle = t2, e3.fillRect(0, r2 - 2 * i2, n2, 2 * i2);
  };
};
function fo(e2, t2) {
  return new Ma(e2, { abs: { x: 0, y: 0 } }, { url: t2.url, r: N.lg, flat: `bottom`, key: t2.key, under: t2.under, over: uo(t2.color) });
}
function po(e2, t2, n2, r2, i2) {
  let a2 = i2.split ? n2.indexOf(` · `) : -1, o2 = r2 === `ware`;
  return { kd: a2 > 0 || i2.hold ? t2.add(new V(e2, {}, { px: e2.fs(`xs`), weight: 500, color: M.ink700, align: `center` }, 1.2, 1, a2 > 0 ? n2.slice(0, a2) : ` `)) : null, nm: t2.add(new R(e2, o2 ? { dir: `col`, align: `center`, minH: (a2 > 0 ? 1.2 : 2.4) * e2.fs(`sm`) / e2.k } : { dir: `col`, align: `center`, justify: `center`, grow: 1, minH: 2.4 * e2.fs(`sm`) / e2.k })).add(new V(e2, {}, { px: e2.fs(`sm`), weight: 700, color: M.ink900, align: `center` }, 1.2, o2 ? 2 : 3, a2 > 0 ? n2.slice(a2 + 3) : n2)) };
}
var mo = (e2) => D.narrow && !D.short ? Math.round($(52, e2)) : 66, ho = { r: N.lg, fill: [[0, `#f6fbff`], [1, `#dcecfc`]], drop: [[1, 0, j(0.12)], [2, 6, j(0.08)]] }, go = { r: N.lg, fill: [[0, `#f3f4f7`], [1, `#e1e4ea`]], drop: [[1, 0, j(0.1)]] }, _o = { r: N.md, fill: [[0, `#ffffff`], [1, `#e3f0fd`]], border: [2, M.sky400], drop: [[1, 0, j(0.12)]] }, vo = { r: N.pill, fill: [[0, `#fff7d6`], [1, `#f7dd8a`]], drop: [[1, 0, j(0.14)]] }, yo = { r: N.pill, fill: [[0, `#f1f2f5`], [1, `#dfe2e8`]], drop: [[1, 0, j(0.1)]] }, bo = (e2) => Math.round(Math.min(104, Math.max(72, e2 * 0.46))), xo = class extends R {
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
  constructor(e2, t2, n2, r2) {
    super(e2, n2.mau && n2.row ? { dir: `row`, align: `center`, gap: 10, pad: [5, 10, 5, 6], ...t2 } : { dir: `col`, align: `stretch`, ...t2 }), this.mau = !!n2.mau, this.row = !!(n2.mau && n2.row), this.gc = n2.cell ?? mo(e2);
    let o2 = n2.cos ? u[n2.cos] : void 0, l2 = a[n2.id], p2 = o2 ? `${T(`ui.cos.tab.${o2.slot}`)} · ${he.cos(o2.id)}` : he.item(n2.id);
    this.add(new I(e2, { abs: { x: 0, y: 0 } }, n2.mau ? n2.held ? `good-face-mau-off` : n2.face?.[0] ?? `good-face-mau` : `good-face`, n2.mau ? n2.held ? go : n2.face?.[1] ?? ho : { r: N.lg, fill: `#ffffff`, drop: [[2, 0, j(0.22)], [2, 8, j(0.1)]] }));
    let m2 = d(n2.id), h2 = c(n2.id), g2 = m2 && i[m2] ? { src: `prop/${i[m2].art}`, wide: false } : h2 ? { src: `art/gv-theme-${h2}`, wide: true } : null, _2 = o2 ? o2.tier : l2 ? l2.kind === `gear` && l2.fixedRarity !== void 0 ? l2.fixedRarity : sn[l2.kind] ?? 0 : 0, v2 = this.pic = this.add(new R(e2, { h: 72, dir: `row`, align: `center`, justify: `center`, pad: n2.mau ? [8, 0, 0, 0] : [0, 0, 6, 0], ...this.row && { w: this.gc, shrink: 0, pad: [4, 0, 0, 0] } }));
    n2.mau ? n2.bare || (this.cell = v2.add(new I(e2, { abs: { x: 0, y: 8 }, w: this.gc, h: this.gc }, `good-cell-mau`, _o))) : v2.add(fo(e2, { url: Aa(_2), key: `good-${_2}`, color: s[_2]?.color ?? M.sky400 })), this.art = v2.add(new R(e2, { dir: `row`, align: `center`, justify: `center` }));
    let ee2 = g2 ? void 0 : o2 ?? u[f(n2.id) ?? ``];
    if (this.mk = (t3, n3) => g2 ? new Co(e2, g2.wide ? { w: n3 - 12, h: t3 - 6 } : { w: t3 - 10, h: t3 - 10 }, b(g2.src), g2.wide) : So(e2, ee2, t3, n3) ?? new Q(e2, l2?.icon ?? `present`, Math.round(48 * (t3 + 6) / 72)), n2.count && n2.count > 1) {
      let t3 = this.cnt = v2.add(new L(e2, { abs: { r: 6, b: 4 } }, { px: e2.fs(n2.mau ? `sm` : `xs`), weight: 900, color: `#ffffff`, halo: M.navy900, stroke: 3, shadowY: 0 }, `×${n2.count}`));
      t3.lay.abs = { r: 6, b: 4 };
    }
    v2.onTap(() => r2(this), l2 ? () => pn(this.scene, v2, { item: { uid: `shop-${n2.id}`, id: n2.id, qty: 1 }, compare: true }, { shop: true }) : void 0);
    let y2 = this.add(new R(e2, this.row ? { dir: `col`, align: `start`, gap: 2, grow: 1, shrink: 1, w: 0 } : { dir: `col`, align: `center`, gap: 4, pad: [4, 4, 0, 4], grow: 1 }));
    this.splitName = !n2.id.startsWith(`gem_`);
    let x2 = po(e2, y2, p2, `good`, { split: this.splitName, hold: !n2.mau && n2.kindRow });
    if (this.kd = x2.kd, this.nm = x2.nm, n2.mau) {
      let t3 = D.narrow && !D.short, r3 = { weight: 800, px: n2.px?.[0] ?? (t3 ? Ki(e2, 13) : e2.fs(`md`)), color: M.ink900, ...this.row && { align: `left` } };
      x2.nm.style(r3), x2.kd?.style(r3);
      let i2 = x2.nm.parent;
      i2.lay.minH = void 0, this.row && (i2.lay.align = `start`), n2.sub && y2.add(new V(e2, {}, { px: n2.px?.[1] ?? (t3 ? Ki(e2, 10.5) : e2.fs(`xs`)), weight: 600, color: M.ink500, align: this.row ? `left` : `center` }, 1.2, 1, n2.sub)), y2.lay.pad = this.row ? [0, 0, 0, 0] : [2, 6, 10, 6];
    }
    this.priceBox = (this.row ? this : y2).add(n2.mau ? new I(e2, { dir: `col`, align: `center`, justify: `center`, minH: 34, gap: 1, pad: [3, 10], ...this.row && { shrink: 0 } }, n2.held ? `good-price-mau-off` : `good-price-mau`, n2.held ? yo : vo) : new I(e2, { dir: `col`, align: `center`, justify: `center`, minH: 28, gap: 1, pad: [2, 0] }, `good-price`, { r: N.lg, flat: `top`, fill: M.gold100 })), n2.price(this.priceBox), y2.onTap(() => r2(this)), n2.held ? this.c.setAlpha(0.55) : n2.lack && this.c.setAlpha(0.82);
  }
  refreshName(e2) {
    let t2 = this.splitName ? e2.indexOf(` · `) : -1;
    this.kd && (this.kd.text = t2 > 0 ? e2.slice(0, t2) : ` `), this.nm.text = this.kd && t2 > 0 ? e2.slice(t2 + 3) : e2;
  }
  intrinsic() {
    let e2 = this.lay.w ?? 140;
    e2 !== this.aw && (this.aw = e2, this.ph = this.pic.lay.h = this.mau ? this.gc + 10 : bo(e2), this.art.clear(), this.art.add(this.mau ? this.mk(this.gc + 4, this.gc) : this.mk(this.ph - 6, e2)));
    let t2 = this.row ? Math.round(Math.max(96, e2 * 0.32)) : 0, n2 = this.row ? e2 - this.gc - t2 - 36 : e2 - 8;
    tn(this.nm, n2), this.kd?.setWrap(n2), this.priceBox.lay.w = this.row ? t2 : this.mau ? Math.round(e2 * 0.82) : e2;
    let r2 = this.priceBox.lay.w - 4;
    if (!this.mau && !this.row) for (let e3 of this.priceBox.kids) {
      if (!e3.shown || e3.lay.abs) continue;
      e3.measure();
      let t3 = e3 instanceof L ? e3 : e3.kids.find((e4) => e4 instanceof L && e4.shown);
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
function So(e2, t2, n2, r2) {
  if (!t2) return null;
  if (t2.slot === `frame`) {
    if (!x(`frame/${t2.id}`)) return null;
    let r3 = Math.round(n2 * 34 / 66), i2 = new R(e2, { w: r3, h: r3 });
    return i2.add(new Rt(e2, { abs: { x: 0, y: 0 } }, { name: k.name, sect: k.sect, gender: k.appearance?.gender, realm: k.realm ?? 0, size: r3, noFrame: true })), i2.add(new Xe(e2, { abs: { x: -0.45 * r3, y: -0.45 * r3 }, w: r3 * 1.9, h: r3 * 1.9 }).src(`ui:frame/${t2.id}`, b(`frame/${t2.id}`))), i2;
  }
  return t2.slot === `bg` ? x(`bg/${t2.id}`) ? new Co(e2, { w: r2 - 12, h: n2 - 6 }, ee(`bg/${t2.id}`), true) : null : t2.slot === `back` || t2.slot === `spirit` ? x(`${t2.slot}/${t2.id}`) ? new Co(e2, { w: n2 - 8, h: n2 - 8 }, b(`${t2.slot}/${t2.id}`), false) : null : x(`char/fit-${t2.artOf ?? t2.id}-${k.appearance?.gender ?? `nam`}`) ? new nr(e2, {}, { sect: k.sect, gender: k.appearance?.gender, realm: k.realm ?? 0, layer: k.layer ?? 1, outfit: t2.id }, Math.round(n2 * 54 / 66), 0, void 0, void 0, true) : null;
}
var Co = class extends H {
  im = null;
  constructor(e2, t2, n2, r2) {
    super(e2, t2, (e3, t3, n3, i2) => {
      let a2 = this.im;
      if (!a2) return;
      let o2 = r2 ? Math.max(n3 / a2.width, i2 / a2.height) : Math.min(n3 / a2.width, i2 / a2.height), s2 = a2.width * o2, c2 = a2.height * o2;
      r2 && (e3.beginPath(), e3.roundRect(0, 0, n3, i2, N.sm * t3), e3.clip()), e3.drawImage(a2, (n3 - s2) / 2, (i2 - c2) / 2, s2, c2);
    }), oe(n2, (e3) => {
      this.c.active && (this.im = e3, this.update(n2));
    });
  }
};
function wo(e2, t2, n2, r2 = 0.04) {
  e2.save(), e2.globalCompositeOperation = `destination-in`;
  let i2 = e2.createLinearGradient(0, 0, 0, n2);
  i2.addColorStop(0, `#000`), i2.addColorStop(1 - r2, `#000`), i2.addColorStop(1, `rgba(0,0,0,0)`), e2.fillStyle = i2, e2.fillRect(0, 0, t2, n2), e2.restore();
}
function To(e2, t2, n2) {
  Do(e2, t2, n2, [true, true, true]);
}
var Eo = (e2) => (e2.root.innerR ?? 0) * e2.k;
function Do(e2, t2, n2, r2, i2 = 0) {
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
var Oo = class extends R {
  content;
  bg = null;
  im = null;
  out = [0, 0, 0];
  baseH;
  fill;
  constructor(e2, t2, n2) {
    let r2 = !!n2.url;
    super(e2, { dir: `col`, justify: `end`, align: n2.align ?? `start`, ...r2 ? { minH: n2.minH, pad: n2.pad } : {}, ...t2 }), this.baseH = n2.minH, r2 && (this.bg = this.add(new H(e2, { abs: { x: 0, y: 0 } }, (e3, t3, r3, i2) => {
      let a2 = this.im;
      if (a2) {
        if (n2.crisp !== void 0) {
          e3.save(), e3.beginPath(), e3.roundRect(0, 0, r3, i2, n2.crisp * t3), e3.clip(), se(e3, a2, r3, i2, n2.focus), e3.restore();
          return;
        }
        se(e3, a2, r3, i2, n2.focus), Do(e3, r3, i2, [!this.out[0], !this.out[1], !this.out[2]], Eo(this));
      }
    })), oe(n2.url, (e3) => {
      this.c.active && (this.im = e3, this.bg?.update(`1`));
    })), this.content = this.add(new R(e2, { dir: `col`, align: `stretch` }));
  }
  measure() {
    this.bg && (this.lay.minH = this.fill ? Math.max(this.baseH, Math.floor(this.fill())) : this.baseH), super.measure();
  }
  arrange(e2, t2, n2, r2) {
    if (this.bg) {
      let [i2, a2, o2] = this.out = Vo(this, e2, t2, n2);
      this.bg.lay.abs = { x: -i2, y: -a2 }, this.bg.lay.w = n2 + i2 + o2, this.bg.lay.h = r2 + a2, this.bg.measure(), this.im && this.bg.update(`1|${i2}|${a2}|${o2}`);
    }
    super.arrange(e2, t2, n2, r2);
  }
}, ko = { h: 41, medal: 33, icon: 26, px: 13.5 }, Ao = { ...en, r: N.xl, border: [5, M.navy800] }, jo = { r: N.xl, flat: `bottom`, h: 38, fill: [[0, M.navy700], [1, M.navy800]], gloss: [0.45, `rgba(255,255,255,0.14)`, `rgba(255,255,255,0)`] }, Mo = (e2, t2, n2 = 20, r2 = 30, i2 = 38) => {
  let a2 = new R(e2, { w: r2, h: i2 });
  return a2.add(new I(e2, { abs: { x: 0, y: (i2 - r2) / 2 }, w: r2, h: r2, dir: `row`, align: `center`, justify: `center` }, `medal`, { r: N.pill, inset: [[2, `#ffffff`]], radial: { cx: 0.5, cy: 0.32, stops: [[0, `#ffffff`], [0.72, M.sky300], [1, M.sky300]] }, drop: [[3, 0, j(0.3)]] })).add(new z(e2, n2, t2)), a2;
}, No = (e2) => ({ px: e2.fs(`xl`), weight: 800, color: `#ffffff`, halo: M.navy950, stroke: 3, shadowY: 1, align: `left` }), Po = class extends I {
  tl;
  plaque = null;
  fitKey = ``;
  constructor(e2, t2, n2) {
    let r2 = D.narrow || D.short, i2 = n2.identity ? Mn[n2.identity] : void 0, a2 = !!i2, o2 = i2 ? Pn(i2, 960, r2) : jn(n2.identity, r2);
    super(e2, { dir: `row`, align: `center`, gap: 8, h: o2, pad: n2.identity ? [0, 10, 0, 12] : [0, 6, 0, 8], ...t2 }, n2.identity ? `win-title` : `win-hub-title`, n2.identity ? null : jo);
    if (D.touch && !a2) this.lay.h = touchUnits(e2, 48, Re, this.lay.h ?? 0), this.lay.minH = touchUnits(e2, 48, Re, this.lay.minH ?? 0);
    let s2 = n2.identity ? this.add(new R(e2, { w: 30 })) : null;
    if (i2 && (this.plaque = { shell: i2, gap: s2, close: n2.onClose ? r2 ? `sm` : In(i2, o2) : null }), n2.icon && !n2.identity && this.add(Mo(e2, n2.icon)), this.tl = this.add(new L(e2, { grow: 1, shrink: 1 }, n2.identity ? { px: e2.fs(a2 ? r2 ? `xl` : `x2` : o2 > 38 ? `xl` : `lg`), weight: 900, color: M.gold100, halo: M.navy950, stroke: 2.5, shadowY: 0, align: `center` } : No(e2), n2.title)), this.tl.setLetterSpacing((n2.identity ? 0.04 : 0.01) * e2.fs(`lg`)), n2.onClose) {
      let t3 = this.add(new W(e2, {}, { variant: `seal`, size: this.plaque?.close ?? `xs`, icon: `cross-mark`, round: true, disc: a2 }, n2.onClose)).kids.find((e3) => e3 instanceof z);
      t3 && !a2 && (t3.lay.w = t3.lay.h = 12);
    }
  }
  set title(e2) {
    this.tl.text = e2;
  }
  fitPlaque(e2) {
    let t2 = this.plaque;
    if (!t2) return;
    let n2 = t2.shell, r2 = Pn(n2, e2, D.narrow || D.short), i2 = t2.close ? Wt(this.root, t2.close) : 0, a2 = Math.max(6, Math.round((n2.panel.x1 - n2.closeX) * J(n2, r2) - i2 / 2));
    this.lay.h = r2, this.lay.pad = [0, a2, 0, 12], t2.gap.lay.w = Math.max(0, a2 + (i2 ? i2 + 8 : 0) - 20);
    let o2 = Rn(n2, r2), s2 = [`x2`, `xl`, `lg`, `md`, `sm`].slice(D.narrow || D.short ? 1 : 0), c2 = `${o2}|${this.tl.text}`;
    if (c2 !== this.fitKey) {
      this.fitKey = c2;
      for (let e3 of s2) if (this.tl.style({ px: this.root.fs(e3) }), this.tl.measure(), this.tl.mw <= o2) break;
    }
  }
};
function Fo() {
  let e2 = getComputedStyle(document.documentElement), t2 = (t3) => parseFloat(e2.getPropertyValue(t3)) || 0;
  return { t: t2(`--safe-top`), b: t2(`--safe-bottom`), l: t2(`--safe-left`), r: t2(`--safe-right`) };
}
var Io = class {
  k = qe() * re();
  tz = re();
  shell;
  framed = true;
  scene;
  top;
  body;
  bad = true;
  pos = null;
  moved = false;
  py = null;
  locked = false;
  tabH = 0;
  tabFor = ``;
  maxH = 0;
  f = 1;
  lift = 0;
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
    let font = Je(e2) * this.tz;
    return D.touch && D.narrow ? touchRoleFont(e2, Re, font) : font;
  }
  onPointerDown() {
    pe(this.o.id), this.locked = true, Sn();
  }
  dirty() {
    this.bad = true;
  }
  layout() {
    if (this.bad) {
      try {
        for (let e2 = 0; this.bad && e2 < 8; e2++) this.bad = false, this.place();
      } catch (e2) {
        this.onFail(e2);
      }
      this.bad ? ++this.stuck === 30 && console.error(`[ui-bố cục] cửa sổ ${this.o.id} không lắng sau 8 lượt xếp, 30 khung liền`) : this.stuck = 0;
    }
  }
  stuck = 0;
  frameW() {
    let e2 = this.k, t2 = this.scene.scale.width / e2, n2 = ie() * this.tz, r2 = Fo(), i2 = this.o.width ?? 420;
    return D.short ? Math.min(Math.max(i2, t2 * 0.7), t2 - 2 * (16 + Math.max(r2.l, r2.r) / n2)) : D.narrow ? D.short ? t2 - 16 / n2 : (t2 - 16 / n2) * (this.o.phoneK ?? 1) : Math.min(Ke(i2), t2 - (D.dev === `tablet` ? 2 * (24 + Math.max(r2.l, r2.r)) / n2 : 16));
  }
  hasTabs(e2) {
    return e2.tablist || e2.kids.some((e3) => this.hasTabs(e3)) || e2 instanceof It && this.hasTabs(e2.content);
  }
  place() {
    let e2 = this.k, t2 = this.scene.scale.width / e2, n2 = this.scene.scale.height / e2, r2 = ie() * this.tz, i2 = Fo(), a2 = this.top, o2 = this.o.width ?? 420, s2, c2, l2, u2, d2 = false, f2 = this.o.placement === `hud` && !D.touch && !D.narrow && t2 >= Math.min(o2, t2 - 16) + ht().cornerL + ht().sideW + 40, p2 = f2 ? Math.max(76, mt() + 12) : D.touch ? 8 : 76, m2 = f2 ? 60 : 10;
    if (D.short) {
      let e3 = 16 + Math.max(i2.l, i2.r) / r2;
      s2 = Math.min(Math.max(o2, t2 * 0.7), t2 - 2 * e3), c2 = (t2 - s2) / 2, l2 = 10 + i2.t / r2, u2 = n2 - 20 - (i2.t + i2.b) / r2;
    } else if (D.narrow) s2 = (t2 - 16 / r2) * (this.o.phoneK ?? 1), c2 = (t2 - s2) / 2, l2 = i2.t / r2, u2 = Math.min(n2 - (24 + i2.t + i2.b) / r2, Math.max(n2 * (this.o.phoneH ?? 0.78), (this.o.phoneFrame ?? 0) / r2));
    else {
      s2 = this.frameW();
      let e3 = D.touch;
      ({ x: c2, y: l2 } = this.moved && this.pos ? this.pos : { x: f2 ? Math.max(this.homeX(t2, s2), ht().cornerL + ht().sideW + 24) : this.homeX(t2, s2), y: p2 }), u2 = this.o.tall ? e3 ? n2 - 18 : n2 - p2 - m2 : n2 - l2 - m2;
    }
    if (this.shell) {
      let e3 = Math.ceil(Ln(this.shell, Pn(this.shell, s2, D.narrow || D.short))) + 2 + i2.t / r2 - l2;
      e3 > 0 && (l2 += e3, u2 -= e3);
    }
    let h2 = D.dev === `tablet` && n2 > t2, g2 = D.dev === `phone` || h2 && !this.o.tall;
    d2 = !!this.o.tall && D.touch && !g2;
    let _2 = this.hasTabs(this.body.content);
    if (D.dev === `tablet` && (u2 = Math.min(u2, this.o.maxHeight ?? (this.o.tall || h2 ? Math.max(680, n2 * 0.78) : 580))), _2 && !d2 && !h2 && (t2 >= n2 || !D.narrow) && (u2 = Math.min(u2, 680)), !D.touch && !D.narrow && this.o.maxHeight && (u2 = Math.min(u2, this.o.maxHeight)), this.maxH = u2, this.fitShell(s2), this.body.parent) for (let e3 of this.body.parent.kids) e3 !== this.body && e3.shown && e3.measure();
    this.body.hintW = s2 - this.insetX, a2.lay.w = s2, a2.lay.h = void 0, a2.measure();
    let v2 = d2 || _2 && !g2 && !this.o.hugTabs ? u2 : Math.min(u2, a2.mh);
    if (g2 && _2) {
      let e3 = `${s2}|${u2}`;
      e3 !== this.tabFor && (this.tabFor = e3, this.tabH = 0), v2 = this.tabH = Math.max(v2, this.tabH);
    }
    if (g2) {
      let e3 = i2.t / r2, t3 = n2 - i2.b / r2, a3 = e3 + Math.max(0, (t3 - e3 - v2) / 2);
      (this.py === null || !this.locked) && (this.py = a3), l2 = Math.max(e3 + 6 / r2, Math.min(this.py, t3 - 12 / r2 - v2));
    }
    D.narrow || (this.moved || (l2 = p2 + Math.max(0, (n2 - p2 - m2 - v2) / 2)), this.o.tall && l2 + v2 > n2 - 10 && (l2 = Math.max(p2, n2 - 10 - v2)), c2 + s2 > t2 - 8 && (c2 = Math.max(8, t2 - 8 - s2)), this.pos = { x: c2, y: l2 }), a2.lay.h = v2, a2.mh = v2, a2.arrange(c2, l2, s2, v2), this.apply();
  }
  homeX(e2, t2) {
    let n2 = (e2 - t2) / 2;
    if (!this.o.side || D.touch) return n2;
    let r2 = this.scene.game.scene.getScenes(true).find((e3) => e3.win?.o.side && e3.win.o.side !== this.o.side && (e3.definition.open?.() ?? fe.windows[e3.win.o.id]))?.win;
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
function Lo(e2, t2, n2, r2) {
  let i2 = J(e2, t2), a2 = Math.max(D.dev === `phone` ? 0 : -n2 / 2, (e2.panel.x1 - e2.closeX) * i2 - n2 / 2), o2 = Math.max(6, Math.round(a2));
  return r2 && (r2.lay.dx = o2 - a2, r2.lay.dy = (e2.cut.close.cy - (e2.panel.y0 + e2.panel.paper) / 2) * i2), o2;
}
var Ro = (e2, t2, n2) => Math.max(0, Math.ceil((e2.cut.close.cy - (e2.panel.y0 + e2.panel.paper) / 2) * J(e2, t2) + (n2 - t2) / 2 + 2)), zo = class extends R {
  im = null;
  art;
  focus;
  max;
  key = ``;
  out = [0, 0, 0];
  arrange(e2, t2, n2, r2) {
    this.out = Vo(this, e2, t2, n2), super.arrange(e2, t2, n2, r2);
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
    oe(b(this.art), (s2) => {
      if (!this.c.active) return;
      if (this.scene.textures.exists(a2)) return o2();
      let c2 = this.scene.textures.createCanvas(a2, r2, i2), l2 = c2.context;
      se(l2, s2, r2, i2, this.focus), Do(l2, r2, i2, [!e2, !t2, !n2], Eo(this)), c2.refresh(), o2();
    });
  }
}, Bo = () => D.narrow ? [8, 8, 10, 8] : [12, 14, 14, 14];
function Vo(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = i2.shell ? i2.body : void 0, o2 = a2?.content;
  if (!a2 || !o2) return [0, 0, 0];
  let s2 = true;
  for (let r3 = e2, i3 = r3.parent ?? Nt(r3); r3 !== o2; r3 = i3, i3 = r3.parent ?? Nt(r3)) {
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
It.edgeOf = Vo;
var Ho = class {
  scene;
  root;
  frame;
  body;
  foot;
  o;
  titleL = null;
  titleStop = null;
  shell;
  headH = 38;
  closeSz = `xs`;
  closeBtn;
  drop = 0;
  padTop = 0;
  stops = [];
  failed = false;
  onBack(e2) {
    this.onDispose(me(this.o.id, e2));
  }
  constructor(e2, t2) {
    this.scene = e2, this.o = t2;
    let n2 = this.root = new Io(e2, t2), r2 = D.narrow, i2 = !!t2.bleed, a2 = kn(t2.id, fe.npc?.kind), o2 = D.narrow || D.short;
    this.shell = a2 ? Mn[a2] : void 0, this.headH = this.shell ? Pn(this.shell, n2.frameW(), o2) : !a2 && r2 && !D.short ? ko.h : jn(a2, o2), n2.shell = this.shell, n2.onFail = (e3) => this.crash(e3);
    let s2 = Ft(e2), [c2, l2] = this.shell ? [en, `win-face`] : [Ao, `win-hub`];
    this.frame = n2.top = new Gn(n2, { dir: `col`, align: `stretch` }, l2, t2.cloud === false ? { ...c2, cloud: 0 } : c2, a2), s2.give(this.frame.c, s2.main), Pt.set(this.frame.c, (e3) => {
      n2.lift = e3, n2.apply();
    }), this.frame.c.setInteractive(new K.Geom.Rectangle(0, 0, 1, 1), K.Geom.Rectangle.Contains), this.titleBar(t2, r2);
    let u2 = (e3) => zn(e3, this.headH), [d2, f2, p2] = this.shell ? u2(this.shell) : [5, 5, 5], m2 = this.frame.add(new R(n2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, pad: [0, f2, p2, d2] }));
    this.shell || (n2.insetX = d2 + f2);
    let h2 = this.frame.kids[0];
    if (this.shell) {
      let t3 = s2.over(), n3 = () => {
        this.frame.c.cameraFilter = ~(s2.main.id | t3.id);
        for (let e3 of this.frame.c.list) e3.cameraFilter = e3 === h2.c ? 0 : t3.id;
        for (let e3 of h2.c.list) e3.cameraFilter = e3 === this.closeBtn?.c ? 0 : t3.id;
      };
      e2.events.on(K.Scenes.Events.PRE_RENDER, n3), this.stops.push(() => e2.events?.off(K.Scenes.Events.PRE_RENDER, n3));
    }
    n2.fitShell = (e3) => {
      if (!this.shell) return;
      this.headH = Pn(this.shell, e3, D.narrow || D.short);
      let [t3, r3, a3] = u2(this.shell);
      n2.innerR = (this.shell.innerR ?? 0) * J(this.shell, this.headH);
      let [o3, s3] = Bn(this.shell, this.headH), c3 = this.foot?.lay.pad, l3 = D.narrow ? 8 : 12;
      c3 && (c3[1] = Math.max(l3, s3 - r3), c3[3] = Math.max(l3, o3 - t3)), h2.lay.h = this.headH, this.closeSz = D.narrow || D.short ? `sm` : In(this.shell, this.headH), this.closeBtn?.set({ size: this.closeSz });
      let d3 = Wt(n2, this.closeSz), f3 = Lo(this.shell, this.headH, d3, this.closeBtn);
      this.drop = i2 ? 0 : Ro(this.shell, this.headH, d3), m2.lay.pad = [0, r3, a3, t3], n2.insetX = t3 + r3, this.body.pinPad = this.drop;
      let p3 = this.pad();
      this.body.content.lay.pad = [Math.max(this.padTop, this.drop), p3[1], p3[2], p3[3]], h2.lay.pad = [0, f3, 0, 12], h2.kids[0].lay.w = Math.max(0, f3 + d3 - 12), this.fitTitle();
    }, this.body = n2.body = m2.add(new It(n2, { grow: 1, shrink: 1 }, { gutter: !i2, content: { dir: `col`, align: `stretch`, gap: i2 ? 0 : 10, pad: this.pad() } })), this.body.hintW = n2.frameW() - d2 - f2, this.padTop = this.pad()[0], t2.art && !D.short && !i2 && this.body.content.add(new zo(n2, t2.art, t2.artFocus));
    let g2 = this.shell ? [r2 ? 7 : 9, r2 ? 8 : 12, r2 ? 8 : 12, r2 ? 8 : 12] : a2 ? [r2 ? 7 : 9, r2 ? 8 : 14, 14, r2 ? 8 : 14] : r2 ? [7, 8, 8, 8] : [9, 14, 10, 14];
    this.foot = m2.add(new I(n2, { dir: `row`, align: `center`, gap: 6, minH: Wt(n2, D.ctl) + g2[0] + g2[2], pad: g2 }, `win-foot`, a2 ? null : { r: N.xl - 5, flat: `top`, fill: `#ffffff` })), this.frame.cloudIf = () => (!!a2 || D.short) && this.foot.shown && !qo(this.foot, this.frame, this.frame.cloudLeft()), this.shell && (this.body.barEnd = () => Math.max(0, Vn(this.shell, this.headH) - (this.foot.shown ? this.foot.h : 0))), this.foot.add(new I(n2, { abs: { x: 0, y: 0 }, h: 1 }, `win-foot-l`, { r: 0, fill: M.sky400 })).shown = !a2, this.foot.add(new I(n2, { abs: { x: 0, y: 1 }, h: 1 }, `win-foot-w`, { r: 0, fill: `#ffffff` })).shown = !a2, this.foot.shown = false;
  }
  pad() {
    let e2 = this.body?.content.lay.pad ?? (this.o.bleed ? 0 : Bo());
    return typeof e2 == `number` ? [e2, e2, e2, e2] : e2.length === 2 ? [e2[0], e2[1], e2[0], e2[1]] : e2;
  }
  titleBar(e2, t2) {
    let n2 = this.root, r2 = this.scene, i2 = kn(e2.id, fe.npc?.kind), a2 = this.headH, o2 = this.shell, s2 = !o2 && !i2 && D.narrow && !D.short, c2 = o2 ? D.narrow || D.short ? `sm` : In(o2, a2) : s2 ? `sm` : `xs`, l2 = o2 ? Wt(n2, c2) : 0;
    this.closeSz = c2;
    let u2 = o2 ? Lo(o2, a2, l2) : 6, d2 = this.frame.add(new I(n2, { dir: `row`, align: `center`, gap: 8, h: a2, pad: [0, u2, 0, 8] }, i2 ? `win-title` : s2 ? `win-hub-title-p` : `win-hub-title`, i2 ? null : s2 ? { ...jo, h: a2 } : jo));
    if (i2 && d2.add(new R(n2, { w: o2 ? Math.max(0, u2 + l2 - 12) : 30 })), e2.icon && !i2 && d2.add(s2 ? Mo(n2, e2.icon, ko.icon, ko.medal, a2) : Mo(n2, e2.icon, pt(20))), this.titleL = d2.add(new L(n2, { grow: 1, shrink: 1 }, o2 ? { px: n2.fs(D.narrow || D.short ? `xl` : `x2`), weight: 800, color: `#ffffff`, halo: M.navy950, stroke: 3, shadowY: 1, align: `center` } : s2 ? { ...No(n2), px: ko.px * Ue() * n2.tz / (ne() * re()) } : No(n2), e2.title)), this.titleL.setLetterSpacing(0.01 * n2.fs(`lg`)), this.titleFull = e2.title, this.titleRole = D.narrow || D.short ? `xl` : `x2`, this.fitTitle(), this.closeBtn = d2.add(new W(n2, {}, { variant: `seal`, size: c2, icon: `cross-mark`, round: true, disc: !!o2 }, () => this.close())), o2 && Lo(o2, a2, l2, this.closeBtn), !t2) {
      d2.c.setInteractive(new K.Geom.Rectangle(0, 0, 1, 1), K.Geom.Rectangle.Contains);
      let e3 = null;
      d2.c.on(K.Input.Events.GAMEOBJECT_POINTER_DOWN, (t4) => {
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
      r2.input.on(K.Input.Events.POINTER_MOVE, t3), r2.input.on(K.Input.Events.POINTER_UP, i3), r2.input.on(K.Input.Events.POINTER_UP_OUTSIDE, i3), this.stops.push(() => {
        r2.input?.off(K.Input.Events.POINTER_MOVE, t3), r2.input?.off(K.Input.Events.POINTER_UP, i3), r2.input?.off(K.Input.Events.POINTER_UP_OUTSIDE, i3);
      });
    }
  }
  set title(e2) {
    this.titleStop?.(), this.titleStop = null, this.writeTitle(e2);
  }
  bindTitle(e2) {
    this.titleStop?.();
    let t2 = lt(() => {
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
    let n2 = this.root, r2 = this.titleFull, i2 = t2.k, a2 = Rn(e2, this.headH);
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
    this.failed || this.stops.push(lt(() => {
      if (!this.failed) try {
        e2();
      } catch (e3) {
        this.crash(e3);
      }
    }));
  }
  onOpen(e2, n2) {
    this.watch(() => {
      A.epoch, t(e2);
    }), n2 && this.stops.push(ut(n2, e2));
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
    let t2 = this.pad(), n2 = this.foot.shown ? this.foot.mh : 0, r2 = this.shell ? zn(this.shell, this.headH)[2] : 5, i2 = 0;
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
    return Math.max(80, this.root.maxH - this.headH - r2 - n2 - t2[0] - t2[2] - i2);
  }
  roomBelow(e2) {
    return this.bodyMax() - (this.body.offsetOf(e2) - this.pad()[0]);
  }
  syncFoot() {
    let e2 = this.foot.kids.some((e3, t2) => t2 > 1 && e3.shown);
    e2 !== this.foot.shown && (this.foot.shown = e2);
  }
  close() {
    this.o.close ? this.o.close() : fe.windows[this.o.id] = false;
  }
  crash(e2) {
    if (console.error(`[window ${this.o.id}]`, e2), this.failed) return;
    typeof reportError == `function` && reportError(e2), this.failed = true, this.stops.forEach((e3) => e3()), this.stops = [];
    let t2 = this.body.content;
    for (let e3 of [...t2.kids]) e3 instanceof zo || t2.remove(e3);
    this.foot.shown = false, t2.add(new Zt(this.root, {}, { icon: `scroll-unfurled`, title: T(`ui.crash.title`), hint: T(`ui.crash.note`) })).act.add(new W(this.root, {}, { size: D.ctl, variant: `line`, icon: `cycle`, text: T(`ui.crash.retry`) }, () => this.scene.rebuild()));
  }
  destroy() {
    ft(this.root, false), this.stops.forEach((e2) => e2()), this.stops = [], this.frame.destroy();
  }
  update(e2) {
    let t2 = this.root;
    t2.bad && !this.failed && this.syncFoot(), t2.layout(), Ot()?.layout(), Ft(this.scene).tick(e2);
  }
}, Uo = (e2) => [560, 620, 700, 800, 900, 1e3, 1020].map((t2) => Math.sign(e2 - t2)).join(`,`), Wo = class extends K.Scene {
  win = null;
  def;
  closing = false;
  widthKey = ``;
  get definition() {
    return this.def;
  }
  constructor(e2) {
    super({ key: `win:${e2.id}` }), this.def = e2;
  }
  create() {
    this.cameras.main.setScroll(0, 0), this.build(), this.input.on(K.Input.Events.POINTER_DOWN, (e3) => {
      let t3 = this.win?.frame;
      if (!t3) return;
      let n2 = t3.c.getWorldTransformMatrix(), r2 = t3.k;
      e3.x >= n2.tx && e3.y >= n2.ty && e3.x <= n2.tx + t3.w * r2 && e3.y <= n2.ty + t3.h * r2 && this.win.root.onPointerDown();
    }), this.scale.on(`resize`, this.resized, this);
    let e2 = false, t2 = () => {
      e2 || (e2 = true, this.scale?.off(`resize`, this.resized, this), this.win?.destroy(), this.win = null);
    };
    this.events.once(K.Scenes.Events.SHUTDOWN, t2), this.events.once(K.Scenes.Events.DESTROY, t2), this.open();
  }
  resized() {
    let e2 = this.win, t2 = e2?.root;
    if (!e2 || !t2) return;
    let n2 = Uo(e2.inner() + t2.frameW() - t2.top.w);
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
    let t2 = this.def, n2 = new Ho(this, { ...t2, title: t2.title() });
    this.win = n2, e2?.(n2);
    try {
      dt(n2.root, () => {
        n2.bindTitle(t2.title), t2.make(n2);
      });
    } catch (e3) {
      n2.crash(e3);
    }
    return this.widthKey = Uo(n2.inner()), n2;
  }
  anim(e2, t2, n2) {
    let r2 = this.win?.root;
    if (!r2) return n2?.();
    if (this.tweens.killTweensOf(r2), Ee() || t2 <= 0) return r2.f = e2, r2.apply(), n2?.();
    this.tweens.add({ targets: r2, f: e2, duration: t2, ease: e2 ? `Cubic.easeOut` : `Cubic.easeIn`, onUpdate: () => r2.apply(), onComplete: () => n2?.() });
  }
  open() {
    let e2 = this.win?.root;
    e2 && (e2.f = 0, e2.py = null, e2.locked = false, e2.tabH = 0, e2.dirty(), e2.layout(), e2.apply()), this.anim(1, De.win);
  }
  close(e2) {
    this.closing || (this.closing = true, kt(), this.anim(0, De.win * 0.7, e2));
  }
  wakeUp() {
    this.closing = false;
    let e2 = this.win?.root;
    e2 && ft(e2, false), this.open();
  }
  update(e2, t2) {
    this.win?.update(t2);
  }
}, Go = () => `${D.dev}|${D.narrow}|${D.short}|${ie()}|${ae()}|${Ue()}|${g.n}`;
function Ko(e2, n2) {
  const adminDefinitions = n2;
  n2 = () => [...typeof adminDefinitions === `function` ? adminDefinitions() : adminDefinitions, localAdminWindow];
  let r2 = /* @__PURE__ */ new Map(), i2 = (e3) => `win:${e3}`, a2 = () => [...r2.keys()].sort((e3, t2) => (fe.z[e3] ?? 0) - (fe.z[t2] ?? 0)), o2 = [`hudTop`, `loading`], s2 = () => {
    if (e2.scene) {
      for (let t2 of a2()) e2.scene.getScene(i2(t2)) && e2.scene.bringToTop(i2(t2));
      for (let t2 of o2) e2.scene.getScene(t2) && e2.scene.bringToTop(t2);
    }
  }, c2 = (t2) => {
    e2.scene?.getScene(t2) && e2.scene.remove(t2);
  }, l2 = C ? 1 : D.narrow && S ? 3 : 5, u2 = /* @__PURE__ */ new Map(), d2 = /* @__PURE__ */ new Map(), f2 = /* @__PURE__ */ new Set(), p2 = /* @__PURE__ */ new Map(), m2 = (e3) => {
    let t2 = u2.get(e3);
    return u2.delete(e3), t2;
  }, h2 = (t2, n3) => {
    if (d2.get(t2) === n3) {
      if (d2.delete(t2), f2.delete(t2)) {
        c2(i2(t2));
        return;
      }
      if (e2.scene?.getScene(i2(t2)) === n3) for (document.activeElement instanceof HTMLInputElement && document.activeElement.blur(), e2.scene.sleep(i2(t2)), n3.win?.root && ft(n3.win.root, true), u2.set(t2, n3); u2.size > l2; ) {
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
    let o3 = new Wo(t2);
    r2.set(t2.id, o3), e2.scene.add(i2(t2.id), o3, true);
  }, v2 = (e3) => {
    let t2 = r2.get(e3);
    t2 && (r2.delete(e3), d2.set(e3, t2), t2.close(() => h2(e3, t2)));
  }, ee2 = ``, y2 = /* @__PURE__ */ new Map(), b2 = lt(() => {
    let e3 = typeof n2 == `function` ? n2() : n2, i3 = Go(), a3 = ee2 !== `` && i3 !== ee2;
    ee2 = i3;
    let o3 = e3.map((e4) => e4.open ? e4.open() : !!fe.windows[e4.id]), c3 = e3.map((e4) => e4.sig?.() ?? ``);
    for (let e4 of r2.keys()) fe.z[e4];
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
        } else n3 && r2.has(e4.id) && y2.get(e4.id) !== c3[t2] && r2.get(e4.id).rebuild();
        y2.set(e4.id, c3[t2]), n3 && !r2.has(e4.id) && _2(e4, c3[t2]), n3 && p2.set(e4.id, c3[t2]), !n3 && r2.has(e4.id) && v2(e4.id);
      });
      for (let e4 of r2.values()) e4.win?.root.dirty();
      s2();
    });
  }), x2 = (e3) => {
    let t2 = e3.sys.settings.key;
    return t2.startsWith(`win:`) && !e3.sys.isSleeping() || o2.includes(t2);
  }, w2 = () => {
    if (!r2.size) return;
    let t2 = e2.scene.scenes, n3 = -1, i3 = t2.length;
    t2.forEach((e3, t3) => {
      x2(e3) ? i3 = Math.min(i3, t3) : n3 = t3;
    }), n3 > i3 && s2();
  };
  e2.events.on(K.Core.Events.POST_STEP, w2);
  let T2 = En(() => {
    let e3 = a2().at(-1);
    return e3 && r2.get(e3)?.win?.frame || null;
  });
  return () => {
    b2(), T2(), e2.events.off(K.Core.Events.POST_STEP, w2);
    for (let e3 of [...r2.keys()]) r2.delete(e3), c2(i2(e3));
    for (let e3 of [...d2.keys()]) d2.delete(e3), c2(i2(e3));
    g2();
  };
}
function qo(e2, t2, n2) {
  if (!e2.shown || e2.tappable) return false;
  if (e2 instanceof L) {
    let r2 = e2.x + e2.w;
    for (let n3 = e2.parent; n3 && n3 !== t2; n3 = n3.parent) r2 += n3.x;
    return r2 > n2;
  }
  return e2.kids.some((e3) => qo(e3, t2, n2));
}
export { na as $, Nr as $t, so as A, Hi as At, Qi as B, si as Bt, wo as C, Wi as Ct, to as D, Ri as Dt, no as E, di as Et, ka as F, Ei as Ft, Zi as G, Yr as Gt, qi as H, ni as Ht, ro as I, yi as It, Ca as J, Rr as Jt, ca as K, Jr as Kt, eo as L, xi as Lt, po as M, Bi as Mt, Aa as N, vi as Nt, Ba as O, Ui as Ot, ao as P, Ti as Pt, ga as Q, Lr as Qt, va as R, ri as Rt, Do as S, Mi as St, oo as T, bi as Tt, Ji as U, oi as Ut, la as V, ci as Vt, ya as W, ii as Wt, ia as X, Gr as Xt, oa as Y, qr as Yt, fa as Z, Kr as Zt, za as _, Mn as _n, ui as _t, Po as a, rr as an, Gi as at, Xa as b, zn as bn, fi as bt, Oa as c, nr as cn, ba as ct, Ia as d, $n as dn, Sa as dt, zr as en, ta as et, Oo as f, Jn as fn, Ta as ft, Pa as g, Gn as gn, ji as gt, Na as h, tr as hn, ki as ht, Ao as i, pr as in, $ as it, To as j, zi as jt, co as k, Li as kt, xo as l, Yn as ln, xa as lt, Ra as m, Qn as mn, mi as mt, Vo as n, Br as nn, aa as nt, Ya as o, or as on, Ki as ot, Ma as p, Zn as pn, wa as pt, ha as q, Ur as qt, Ko as r, Er as rn, $i as rt, qa as s, sr as sn, Ea as st, Bo as t, Ir as tn, ra as tt, Da as u, Xn as un, ea as ut, $a as v, Vn as vn, Ii as vt, Eo as w, Si as wt, So as x, Ln as xn, Di as xt, Ka as y, Pn as yn, li as yt, sa as z, Q as zt };
