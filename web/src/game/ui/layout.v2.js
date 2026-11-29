// Thiên Kiếp Lục — src/game/ui/layout.v2.js
import "../core/rolldownRuntime.js";
import { G as e, q as t } from "../core/client.js";
import { S as n } from "../network/track.v2.js";
import { s as r } from "../core/settings.js";
import { v as i, y as a } from "../core/t.js";
import { a as o, o as s, p as c, t as l, u } from "../core/uiScale.js";
import { f as d } from "../core/windows.js";
import { n as ee } from "../core/indexClient.js";
import { i as f } from "./theme.js";
import { u as p } from "../core/assets.v2.js";
import { t as m } from "../engine/phaser.js";
import { O as h, P as g, S as _, r as v } from "./node.js";
import { touchRoleFont } from "./touchUiMetrics.js";
var y = null, b = new ee();
function te(e2, t2) {
  let n2 = y;
  y = e2;
  try {
    return t2();
  } finally {
    y = n2;
  }
}
var x = (e2) => !!e2 && b.has(e2);
function S(e2, t2) {
  t2 ? b.add(e2) : b.delete(e2);
}
function C(n2) {
  let r2 = y, i2 = null, a2 = false;
  return queueMicrotask(() => {
    a2 || (i2 = e(() => {
      t(() => {
        if (r2 && b.has(r2)) return;
        let e2 = y;
        y = r2;
        try {
          n2();
        } catch (e3) {
          _(e3);
        } finally {
          y = e2;
        }
      });
    }));
  }), () => {
    a2 = true, i2?.();
  };
}
function w(e2, t2) {
  let n2 = y, r2 = setInterval(() => {
    x(n2) || t2();
  }, e2);
  return () => clearInterval(r2);
}
m();
function T(e2) {
  if (i.touch || i.narrow || i.short) return 1;
  let t2 = e2.scale.width / p, n2 = e2.scale.height / p;
  return Math.min(1.5, Math.max(1, Math.min(t2 / 1066, n2 / 600)));
}
var E = class {
  k;
  shell;
  framed;
  tz;
  top;
  holder;
  bad = true;
  scene;
  opts;
  screen;
  z;
  constructor(e2, t2) {
    this.scene = e2, this.opts = t2, this.screen = !!t2.screen, this.z = t2.stage ? T(e2) : 1;
    let n2 = (t2.cluster ? o() : 1) * (t2.zoom ?? 1);
    this.k = t2.screen ? p * u() * this.z : h(t2.hub) * n2, this.tz = t2.screen ? u() / c() * this.z : (t2.hub && i.narrow ? l : 1) * n2, this.top = new v(this, t2.lay ?? {}), this.holder = e2.add.container(0, 0, [this.top.c]).setDepth(t2.depth);
  }
  get gate() {
    return this.holder.visible;
  }
  set gate(e2) {
    e2 !== this.holder.visible && this.holder.setVisible(e2);
  }
  dirty() {
    this.bad = true;
  }
  fs(e2) {
    let font = this.screen ? f.wide[e2] * p * u() * this.z : g(e2) * this.tz;
    return i.touch && i.narrow ? touchRoleFont(e2, p, font) : font;
  }
  get shown() {
    return this.top.shown;
  }
  set shown(e2) {
    this.top.shown = e2;
  }
  layout(e2 = false) {
    if ((this.bad || e2) && this.top.c.active) {
      for (let e3 = 0; e3 < 8; e3++) {
        this.bad = false;
        let e4 = this.top;
        e4.measure();
        let t2 = this.scene.scale.width / this.k, n2 = this.scene.scale.height / this.k, [r2, i2] = this.opts.place(t2, n2, e4.mw, e4.mh);
        if (e4.arrange(r2, i2, e4.mw, e4.mh), !this.bad) break;
      }
      this.bad ? ++this.stuck === 30 && console.error(`[ui-bố cục] không lắng sau 8 lượt xếp, 30 khung liền — ${this.top.kids.map((e3) => e3.constructor.name).join(` · `)}`) : this.stuck = 0;
    }
  }
  stuck = 0;
  area() {
    if (!this.top.shown || !this.holder.visible) return null;
    this.layout();
    let e2 = this.top, t2 = this.k / h();
    return { x: e2.x * t2, y: e2.y * t2, w: e2.w * t2, h: e2.h * t2 };
  }
  destroy() {
    this.top.destroy(), this.holder.destroy();
  }
}, D = () => (r.joystick === `on` || r.joystick === `auto` && i.touch) && !d.dialog;
function O(e2, t2, r2) {
  let i2 = Math.hypot(e2, t2), a2 = 46 * r2;
  return i2 > a2 && (e2 *= a2 / i2, t2 *= a2 / i2), n.scene?.ctrl.setStick(e2 / a2, t2 / a2), { x: e2 / r2, y: t2 / r2 };
}
var k = () => n.scene?.ctrl.setStick(0, 0), A = null, j = () => {
  A && A.w === innerWidth && document.activeElement?.matches?.(`input, textarea`) || (A = null);
};
typeof addEventListener == `function` && (addEventListener(`resize`, j), addEventListener(`orientationchange`, j));
function ne() {
  if (!A) {
    let e3 = getComputedStyle(document.documentElement), t3 = (t4) => parseFloat(e3.getPropertyValue(t4)) || 0;
    A = { t: t3(`--safe-top`), b: t3(`--safe-bottom`), l: t3(`--safe-left`), r: t3(`--safe-right`), w: innerWidth };
    let n2 = typeof screen > `u` ? void 0 : screen.orientation?.angle;
    A.l > 0 && A.l === A.r && (n2 === 90 ? A.r = 0 : n2 === 270 && (A.l = 0));
  }
  let e2 = s(), t2 = A;
  return { t: t2.t / e2, b: t2.b / e2, l: t2.l / e2, r: t2.r / e2 };
}
var M = null, N = 600, P = { c: 44, r: [70, 126, 178], big: 72, slot: 50, quick: 44 }, F = () => P.c - 22 - B(), I = { low: 198, high: 234, pager: 252, r: 182 }, L = P.c + I.r, R = L + P.quick / 2 + 4, z = P.c + I.r + P.quick / 2 + 4, B = () => Math.ceil(g(`xs`) / h()), V = (e2, t2) => {
  let n2 = t2 * Math.PI / 180, r2 = P.c;
  return [r2 - e2 * Math.cos(n2), r2 - e2 * Math.sin(n2)];
}, H = 420;
function U() {
  let e2 = ne(), t2 = s(), n2 = a.w >= 761 && a.w <= 1160 && !i.short, r2 = `${i.dev}|${i.narrow}|${i.short}|${t2}|${e2.t},${e2.b},${e2.l},${e2.r}|${i.dev === `tablet` || n2 ? a.w : ``}|${i.narrow ? a.w : ``}`;
  if (M?.key === r2) return M.t;
  let c2 = Math.max(e2.l, e2.r), l2 = { edge: 10 + e2.l, edgeR: 10 + e2.r, cornerL: 10 + e2.l, cornerR: 10 + e2.r, edgeTop: 10 + e2.t, face: i.dev === `laptop` ? 460 : 548, sideW: i.dev === `laptop` ? 330 : 316, sideTop: 144, buffsTop: 106, minimapW: 184, dockBottom: 10 + e2.b, dockClear: 104, menuBottom: 10 + e2.b, chatBottom: 10 + c2 + e2.b, stickBottom: 158, stickLeft: 10 + e2.l, chatW: Math.min(H, a.w / t2 * 0.5 - 250), lootBottom: 200, lootRight: 0, chatL: 0, chatR: 0, bandLeft: 0, bandRight: 0, bandTop: 0, bandTarget: 0 };
  n2 && (l2 = { ...l2, chatW: 320, chatBottom: l2.dockClear });
  {
    let e3 = o();
    e3 !== 1 && (l2 = { ...l2, face: Math.round(l2.face * e3), sideW: Math.round(l2.sideW * e3), sideTop: Math.round(l2.sideTop * e3), buffsTop: Math.round(l2.buffsTop * e3) });
  }
  if (i.dev === `tablet`) {
    let r3 = a.w >= 761 && a.w <= 1160 ? 320 : Math.min(H, a.w / t2 * 0.5 - 250);
    l2 = { ...l2, face: 462, sideW: 350, dockClear: 108 + e2.b, stickBottom: 108 + e2.b + 54, stickLeft: l2.edge + r3 + 12, lootBottom: 292 + e2.b }, n2 && (l2.chatBottom = l2.dockClear);
  }
  if (i.narrow && (l2 = { ...l2, edge: 6 + e2.l, edgeR: 6 + e2.r, cornerL: 6 + e2.l, cornerR: 6 + e2.r, edgeTop: 6 + e2.t, face: 224, sideW: 204, sideTop: (i.short ? 142 : 116) + e2.t, buffsTop: (i.short ? 98 : 76) + e2.t, minimapW: 124, chatBottom: 74 + e2.b, dockBottom: 4 + e2.b, dockClear: 281 + e2.b, menuBottom: 18 + e2.b, stickBottom: 74 + e2.b, stickLeft: 6 + e2.l, chatW: (a.w - 12) / t2, lootBottom: 375 + e2.b }, l2 = { ...l2, bandLeft: l2.edge + l2.sideW + 6, bandRight: l2.edgeR + 80, bandTop: 182 + e2.t, bandTarget: 152 }, !i.short)) {
    let e3 = l2.dockBottom + 14, n3 = e3 + P.c + 22 + 14;
    l2 = { ...l2, chatBottom: n3, stickBottom: n3 + 72, chatW: Math.max(160, a.w / t2 - l2.edge - l2.edgeR - R - 6), menuBottom: e3 }, l2 = { ...l2, face: 262, sideW: 236, bandLeft: l2.edge + 236 + 5 };
  }
  if (i.short) {
    l2 = { ...l2, face: Math.round(Math.max(296, Math.min(320, a.w / t2 * 0.37))), sideW: 240, chatBottom: 26, dockBottom: 6, dockClear: 116, menuBottom: 6, stickBottom: 8 + e2.b, chatW: 420, lootBottom: 122, lootRight: 284 };
    let n3 = Math.min(l2.edge, 10), r3 = Math.min(l2.edgeR, 10), i2 = n3 + 148 + 6, o2 = a.w / t2 - r3 - 284 - 6;
    l2 = { ...l2, chatL: i2, chatR: o2, chatW: Math.max(1, Math.min(N, o2 - i2)) }, l2 = { ...l2, edge: n3, edgeR: r3, cornerL: n3, cornerR: r3, stickLeft: n3, bandLeft: n3 + l2.face + 6, bandRight: n3 + l2.face + 6, bandTop: l2.edgeTop + 58, bandTarget: 108 };
  }
  return M = { key: r2, t: l2 }, l2;
}
var W = 0, G = (e2) => {
  W = e2;
}, K = { side: null, rail: null, live: null, ops: null, top: null, mine: null }, q = (e2, t2) => {
  K[e2] = t2;
}, J = (e2) => K[e2], Y = (e2) => {
  let t2 = K[e2];
  return t2 ? t2.y + t2.h : 0;
}, X = (e2, t2) => i.dev === `phone` ? Math.max(e2 * t2, Y(`side`) + 12, Y(`rail`) + 12) : e2 * t2;
function re(e2, t2, n2, r2 = 12) {
  let i2 = (e3) => !!e3 && e3.y < n2 && e3.y + e3.h > t2, a2 = K.side;
  return [i2(a2) ? a2.x + a2.w + r2 : 0, Math.min(e2, ...[K.rail, K.live].filter(i2).map((e3) => e3.x - r2))];
}
var ie = (e2, [t2, n2]) => {
  let r2 = Math.max(0, Math.min(e2 / 2 - t2, n2 - e2 / 2));
  return [e2 / 2 - r2, e2 / 2 + r2];
}, ae = () => i.short ? Math.max(U().bandTop, Y(`top`) + 6) : Math.max(304, Y(`ops`) + 12), Z = () => Math.max(U().buffsTop, W + 8), oe = (e2, t2) => {
  let n2 = U();
  return Math.max(n2.chatL, Math.min((e2 - t2) / 2, n2.chatR - t2));
}, Q = (e2) => i.narrow ? Math.max(e2, Math.min(e2 * 1.5, 24)) : Math.max(e2, Math.min(e2 * 1.25, 20)), se = (e2, t2) => e2.screen ? t2 : Q(t2), ce = () => i.narrow || i.touch ? 1.15 : 1, $ = { gift: 48, cost: 36, bag: 60, gear: 54, shop: 64 }, le = (e2) => i.short ? e2 : e2 >= 40 ? $.gift : e2, ue = () => i.short ? 12 : (i.narrow ? f.narrow : i.dev === `tablet` ? f.tablet : f.wide).xs;
function de(e2) {
  let t2 = U(), n2 = a.w >= 1001;
  if (i.short) {
    let n3 = Math.min(480, e2 - (t2.bandLeft + 18) * 2);
    return { x: (e2 - n3) / 2, y: Math.max(t2.bandTop, Y(`top`) + 4), w: n3 };
  }
  if (i.narrow) {
    let n3 = K.side, r3 = Math.max(160, Math.min(260, e2 * 0.5, e2 - t2.bandLeft - t2.edge, n3 ? e2 - t2.edge - (n3.x + n3.w + 8) : e2));
    return { x: e2 - t2.edge - r3, y: t2.bandTop, w: r3 };
  }
  if (i.dev === `desktop`) {
    let t3 = Math.min(460, e2 * 0.34), n3 = (e2 - t3) / 2, r3 = K.rail;
    return { x: n3, y: r3 && n3 + t3 > r3.x - 12 ? Math.max(96, r3.y + r3.h + 8) : 96, w: t3 };
  }
  if (i.dev === `tablet`) {
    let n3 = t2.cornerL + t2.sideW + 14, r3 = Math.min(360, e2 - n3 - t2.cornerR - t2.minimapW - 8), i2 = Z() + 4;
    return { x: n3, y: [K.rail, K.live].reduce((e3, t3) => t3 && n3 + r3 > t3.x - 12 && t3.y < e3 + 96 ? Math.max(e3, t3.y + t3.h + 8) : e3, i2), w: r3 };
  }
  let r2 = n2 ? t2.edgeTop + 6 : 26, o2 = t2.face + t2.edge + 16;
  if (i.dev === `laptop`) {
    let i2 = Math.min(460, e2 * 0.34, n2 ? e2 - (t2.face + t2.edge) * 2 - 16 : e2 - t2.edge * 2 - t2.face - t2.minimapW - 18);
    return { x: n2 ? (e2 - i2) / 2 : o2, y: r2, w: i2 };
  }
  let s2 = t2.face * 0.65;
  return n2 ? { x: (e2 - s2) / 2, y: r2, w: s2 } : { x: o2, y: r2, w: Math.min(s2, e2 - o2 - t2.minimapW - t2.edge - 14) };
}
export { D as A, q as C, de as D, ce as E, C as F, w as M, te as N, O, S as P, j as S, ue as T, Q as _, P as a, F as b, Z as c, J as d, re as f, U as g, le as h, R as i, E as j, k, oe as l, V as m, I as n, L as o, se as p, z as r, ae as s, $ as t, Y as u, B as v, G as w, X as x, ie as y };
