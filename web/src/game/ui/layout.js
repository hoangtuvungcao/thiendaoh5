// Thiên Kiếp Lục — src/game/ui/layout.js
import "../core/rolldownRuntime.js";
import { G as e, q as t } from "../core/client.js";
import { s as n } from "../core/settings.js";
import { v as r, y as i } from "../core/i18nTranslator.js";
import { o as a } from "../core/phaserSceneBridge.js";
import { _ as o, c as s, m as c, o as l, t as u } from "../core/responsiveUiScaler.js";
import { f as d } from "../core/windowManagerStore.js";
import { n as f } from "../core/indexClient.js";
import { u as p } from "../core/assets.js";
import { t as m } from "../engine/phaser.js";
import { H as h, I as ee, M as g, T as _, et as v, r as y } from "./canvasFlexLayoutNode.js";
var b = null, x = new f();
function S(e2, t2) {
  let n2 = b;
  b = e2;
  try {
    return t2();
  } finally {
    b = n2;
  }
}
var C = (e2) => !!e2 && x.has(e2);
function w(e2, t2) {
  t2 ? x.add(e2) : x.delete(e2);
}
function T(n2) {
  let r2 = b, i2 = null, a2 = false;
  return queueMicrotask(() => {
    a2 || (i2 = e(() => {
      t(() => {
        if (r2 && x.has(r2)) return;
        let e2 = b;
        b = r2;
        try {
          n2();
        } catch (e3) {
          _(e3);
        } finally {
          b = e2;
        }
      });
    }));
  }), () => {
    a2 = true, i2?.();
  };
}
function E(e2, t2) {
  let n2 = b, r2 = setInterval(() => {
    C(n2) || t2();
  }, e2);
  return () => clearInterval(r2);
}
m();
function D(e2) {
  if (r.touch || r.narrow || r.short) return 1;
  let t2 = e2.scale.width / p, n2 = e2.scale.height / p;
  return Math.min(1.5, Math.max(1, Math.min(t2 / 1066, n2 / 600)));
}
var O = class {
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
    this.scene = e2, this.opts = t2, this.screen = !!t2.screen, this.z = t2.stage ? D(e2) : 1;
    let n2 = (t2.cluster ? l() : 1) * (t2.zoom ?? 1);
    this.k = t2.screen ? p * c() * this.z : g(t2.hub) * n2, this.tz = t2.screen ? c() / o() * this.z : (t2.hub && r.narrow ? u : 1) * n2, this.top = new y(this, t2.lay ?? {}), this.holder = e2.add.container(0, 0, [this.top.c]).setDepth(t2.depth);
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
    return this.screen ? Math.max(v.wide[e2] * p * c() * this.z, ee(e2)) : h(e2) * this.tz;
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
    let e2 = this.top, t2 = this.k / g();
    return { x: e2.x * t2, y: e2.y * t2, w: e2.w * t2, h: e2.h * t2 };
  }
  destroy() {
    this.top.destroy(), this.holder.destroy();
  }
}, te = () => (n.joystick === `on` || n.joystick === `auto` && r.touch) && !d.dialog;
function ne(e2, t2, n2) {
  let r2 = Math.hypot(e2, t2), i2 = 46 * n2;
  return r2 > i2 && (e2 *= i2 / r2, t2 *= i2 / r2), a.scene?.ctrl.setStick(e2 / i2, t2 / i2), { x: e2 / n2, y: t2 / n2 };
}
var re = () => a.scene?.ctrl.setStick(0, 0), k = null, A = () => {
  k && k.w === innerWidth && document.activeElement?.matches?.(`input, textarea`) || (k = null);
};
typeof addEventListener == `function` && (addEventListener(`resize`, A), addEventListener(`orientationchange`, A));
function j() {
  if (!k) {
    let e3 = getComputedStyle(document.documentElement), t3 = (t4) => parseFloat(e3.getPropertyValue(t4)) || 0;
    k = { t: t3(`--safe-top`), b: t3(`--safe-bottom`), l: t3(`--safe-left`), r: t3(`--safe-right`), w: innerWidth };
    let n2 = typeof screen > `u` ? void 0 : screen.orientation?.angle;
    k.l > 0 && k.l === k.r && (n2 === 90 ? k.r = 0 : n2 === 270 && (k.l = 0));
  }
  let e2 = s(), t2 = k;
  return { t: t2.t / e2, b: t2.b / e2, l: t2.l / e2, r: t2.r / e2 };
}
var M = null, N = 600, P = { c: 44, r: [70, 126, 178], big: 72, slot: 52, quick: 52 }, F = () => P.c - 22 - V(), I = { low: 198, high: 234, pager: 252, r: 182 }, L = P.c + I.r, R = L + P.quick / 2 + 4, z = P.c + I.r + P.quick / 2 + 4, B = 0.85, V = () => Math.ceil(h(`xs`) * (r.narrow ? B : 1) / g()), H = (e2, t2) => {
  let n2 = t2 * Math.PI / 180, r2 = P.c;
  return [r2 - e2 * Math.cos(n2), r2 - e2 * Math.sin(n2)];
}, U = 420;
function W() {
  let e2 = j(), t2 = s(), n2 = i.w >= 761 && i.w <= 1160 && !r.short, a2 = `${r.dev}|${r.narrow}|${r.short}|${t2}|${e2.t},${e2.b},${e2.l},${e2.r}|${r.dev === `tablet` || n2 ? i.w : ``}|${r.narrow ? i.w : ``}`;
  if (M?.key === a2) return M.t;
  let o2 = Math.max(e2.l, e2.r), c2 = { edge: 10 + e2.l, edgeR: 10 + e2.r, cornerL: 10 + e2.l, cornerR: 10 + e2.r, edgeTop: 10 + e2.t, face: r.dev === `laptop` ? 460 : 548, sideW: r.dev === `laptop` ? 330 : 316, sideTop: 144, buffsTop: 106, minimapW: 184, dockBottom: 10 + e2.b, dockClear: 104, menuBottom: 10 + e2.b, chatBottom: 10 + o2 + e2.b, stickBottom: 158, stickLeft: 10 + e2.l, chatW: Math.min(U, i.w / t2 * 0.5 - 250), lootBottom: 200, lootRight: 0, chatL: 0, chatR: 0, bandLeft: 0, bandRight: 0, bandTop: 0, bandTarget: 0 };
  n2 && (c2 = { ...c2, chatW: 320, chatBottom: c2.dockClear });
  {
    let e3 = l();
    e3 !== 1 && (c2 = { ...c2, face: Math.round(c2.face * e3), sideW: Math.round(c2.sideW * e3), sideTop: Math.round(c2.sideTop * e3), buffsTop: Math.round(c2.buffsTop * e3) });
  }
  if (r.dev === `tablet`) {
    let r2 = i.w >= 761 && i.w <= 1160 ? 320 : Math.min(U, i.w / t2 * 0.5 - 250);
    c2 = { ...c2, face: 462, sideW: 350, dockClear: 108 + e2.b, stickBottom: 108 + e2.b + 54, stickLeft: c2.edge + r2 + 12, lootBottom: 292 + e2.b }, n2 && (c2.chatBottom = c2.dockClear);
  }
  if (r.narrow && (c2 = { ...c2, edge: 6 + e2.l, edgeR: 6 + e2.r, cornerL: 6 + e2.l, cornerR: 6 + e2.r, edgeTop: 6 + e2.t, face: 224, sideW: 204, sideTop: (r.short ? 142 : 116) + e2.t, buffsTop: (r.short ? 98 : 76) + e2.t, minimapW: 124, chatBottom: 74 + e2.b, dockBottom: 4 + e2.b, dockClear: 281 + e2.b, menuBottom: 18 + e2.b, stickBottom: 74 + e2.b, stickLeft: 6 + e2.l, chatW: (i.w - 12) / t2, lootBottom: 375 + e2.b }, c2 = { ...c2, bandLeft: c2.edge + c2.sideW + 6, bandRight: c2.edgeR + 80, bandTop: 182 + e2.t, bandTarget: 152 }, !r.short)) {
    let e3 = c2.dockBottom + 14, n3 = e3 + P.c + 22 + 14;
    c2 = { ...c2, chatBottom: n3, stickBottom: n3 + 72, chatW: Math.max(160, i.w / t2 - c2.edge - c2.edgeR - R - 6), menuBottom: e3 }, c2 = { ...c2, face: 262, sideW: 236, bandLeft: c2.edge + 236 + 5 };
  }
  if (r.short) {
    c2 = { ...c2, face: Math.round(Math.max(296, Math.min(320, i.w / t2 * 0.37))), sideW: 240, chatBottom: 26 + e2.b, dockBottom: 6 + e2.b, dockClear: 116 + e2.b, menuBottom: 6 + e2.b, stickBottom: 8 + e2.b, chatW: 420, lootBottom: 122 + e2.b, lootRight: 284 };
    let n3 = c2.edge, r2 = c2.edgeR, a3 = n3 + 148 + 6, o3 = i.w / t2 - r2 - 284 - 6;
    c2 = { ...c2, chatL: a3, chatR: o3, chatW: Math.max(1, Math.min(N, o3 - a3)) }, c2 = { ...c2, edge: n3, edgeR: r2, cornerL: n3, cornerR: r2, stickLeft: n3, bandLeft: n3 + c2.face + 6, bandRight: n3 + c2.face + 6, bandTop: c2.edgeTop + 58, bandTarget: 108 };
  }
  return M = { key: a2, t: c2 }, c2;
}
var G = 0, ie = (e2) => {
  G = e2;
}, K = { side: null, rail: null, live: null, ops: null, top: null, mine: null }, q = (e2, t2) => {
  K[e2] = t2;
}, J = (e2) => K[e2], Y = (e2) => {
  let t2 = K[e2];
  return t2 ? t2.y + t2.h : 0;
}, ae = (e2, t2) => r.dev === `phone` ? Math.max(e2 * t2, Y(`side`) + 12, Y(`rail`) + 12) : e2 * t2;
function oe(e2, t2, n2, r2 = 12) {
  let i2 = (e3) => !!e3 && e3.y < n2 && e3.y + e3.h > t2, a2 = K.side;
  return [i2(a2) ? a2.x + a2.w + r2 : 0, Math.min(e2, ...[K.rail, K.live].filter(i2).map((e3) => e3.x - r2))];
}
var se = (e2, [t2, n2]) => {
  let r2 = Math.max(0, Math.min(e2 / 2 - t2, n2 - e2 / 2));
  return [e2 / 2 - r2, e2 / 2 + r2];
}, ce = () => r.short ? Math.max(W().bandTop, Y(`top`) + 6) : Math.max(304, Y(`ops`) + 12), X = () => Math.max(W().buffsTop, G + 8), Z = (e2, t2) => {
  let n2 = W();
  return Math.max(n2.chatL, Math.min((e2 - t2) / 2, n2.chatR - t2));
}, Q = (e2) => r.narrow ? Math.max(e2, Math.min(e2 * 1.5, 24)) : Math.max(e2, Math.min(e2 * 1.25, 20)), le = (e2, t2) => e2.screen ? t2 : Q(t2), ue = () => r.narrow || r.touch ? 1.15 : 1, $ = { gift: 48, cost: 36, bag: 60, gear: 54, shop: 64 }, de = (e2) => e2 >= 40 ? $.gift : e2, fe = () => r.short ? 12 : (r.narrow ? v.narrow : r.dev === `tablet` ? v.tablet : v.wide).xs;
function pe(e2) {
  let t2 = W(), n2 = i.w >= 1001;
  if (r.short) {
    let n3 = Math.min(480, e2 - (t2.bandLeft + 18) * 2);
    return { x: (e2 - n3) / 2, y: Math.max(t2.bandTop, Y(`top`) + 4), w: n3 };
  }
  if (r.narrow) {
    let n3 = K.side, r2 = Math.max(160, Math.min(260, e2 * 0.5, e2 - t2.bandLeft - t2.edge, n3 ? e2 - t2.edge - (n3.x + n3.w + 8) : e2));
    return { x: e2 - t2.edge - r2, y: t2.bandTop, w: r2 };
  }
  if (r.dev === `desktop`) {
    let t3 = Math.min(460, e2 * 0.34), n3 = (e2 - t3) / 2, r2 = K.rail;
    return { x: n3, y: r2 && n3 + t3 > r2.x - 12 ? Math.max(96, r2.y + r2.h + 8) : 96, w: t3 };
  }
  if (r.dev === `tablet`) {
    let n3 = t2.cornerL + t2.sideW + 14, r2 = Math.min(360, e2 - n3 - t2.cornerR - t2.minimapW - 8), i2 = X() + 4;
    return { x: n3, y: [K.rail, K.live].reduce((e3, t3) => t3 && n3 + r2 > t3.x - 12 && t3.y < e3 + 96 ? Math.max(e3, t3.y + t3.h + 8) : e3, i2), w: r2 };
  }
  let a2 = n2 ? t2.edgeTop + 6 : 26, o2 = t2.face + t2.edge + 16;
  if (r.dev === `laptop`) {
    let r2 = Math.min(460, e2 * 0.34, n2 ? e2 - (t2.face + t2.edge) * 2 - 16 : e2 - t2.edge * 2 - t2.face - t2.minimapW - 18);
    return { x: n2 ? (e2 - r2) / 2 : o2, y: a2, w: r2 };
  }
  let s2 = t2.face * 0.65;
  return n2 ? { x: (e2 - s2) / 2, y: a2, w: s2 } : { x: o2, y: a2, w: Math.min(s2, e2 - o2 - t2.minimapW - t2.edge - 14) };
}
export { re as A, A as C, ue as D, fe as E, w as F, T as I, O as M, E as N, pe as O, S as P, ae as S, ie as T, W as _, R as a, se as b, ce as c, Y as d, J as f, de as g, H as h, z as i, te as j, ne as k, X as l, le as m, B as n, P as o, oe as p, I as r, L as s, $ as t, Z as u, Q as v, q as w, F as x, V as y };
