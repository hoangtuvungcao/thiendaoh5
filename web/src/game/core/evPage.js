// Thiên Kiếp Lục — src/game/core/evPage.js
import { n as e } from "../data/artIndex.js";
import { v as t } from "./i18nTranslator.js";
import { c as n, d as r, u as i, v as a } from "./responsiveUiScaler.js";
import { h as o } from "../engine/tex.js";
import "../data/shared.js";
import "./assets.js";
import { Q as s, a as c, i as l, n as u, r as d } from "../ui/canvasFlexLayoutNode.js";
import { F as f, M as p, N as m, S as h } from "../ui/pop.js";
import { a as g } from "../ui/scroll.js";
import { O as _, s as v } from "../ui/canvasButtonsAndInputs.js";
import { U as y, zt as b } from "../ui/window.js";
import "../ui/claims.js";
import "../shared/liveops.js";
import { n as x, r as S } from "../shared/parts.js";
[`pass`, `login`, `task`, `exchange`, `chest`, `boost`].flatMap((e2) => [`art/ev-paper-${e2}`, `art/ev-paper-${e2}-land`]);
function C(e2, t2 = false) {
  return `art/ev-paper-${e2.premium ? `pass` : e2.mult ? `boost` : e2.exchange ? `exchange` : e2.count === `evChest` ? `chest` : e2.kind === `login` ? `login` : e2.kind === `topup` || e2.kind === `spend` ? `chest` : `task`}${t2 ? `-land` : ``}`;
}
var w = (e2, t2 = false) => `art/ev-paper-${{ exchange: `exchange`, bounty: `task`, craft: `boost`, draw: `chest`, grid: `pass`, board: `task`, journey: `task`, community: `login` }[e2]}${t2 ? `-land` : ``}`, T = { pass: 261, login: 261, task: 260, exchange: 266, chest: 260, boost: 262, "pass-land": 112, "login-land": 92, "task-land": 139, "exchange-land": 152, "chest-land": 146, "boost-land": 111 }, E = (e2) => (T[e2.match(/ev-paper-([a-z-]+)\.webp(?:[?#]|$)/)?.[1] ?? ``] ?? 240) / 1200, D = { tag: { url: `ui/ev-tag`, iw: 223, ih: 500, slice: [0.2, 0.2, 0.2, 0.22], face: [0.1, 0.1, 0.17, 0.23] }, gold: { url: `ui/ev-tag-gold`, iw: 369, ih: 560, slice: [0.2, 0.2, 0.18, 0.22], face: [0.1, 0.1, 0.16, 0.2] }, plaque: { url: `ui/ev-plaque`, iw: 674, ih: 240, slice: [0.25, 0.25, 0.45, 0.2], face: [0.2, 0.2, 0.395, 0.13] }, bay: { url: `ui/ev-bay`, iw: 420, ih: 399, slice: [0.14, 0.14, 0.16, 0.14], face: [0.12, 0.12, 0.14, 0.1] }, shelf: { url: `ui/ev-shelf`, iw: 1200, ih: 280, slice: [0.125, 0.125, 110 / 280, 110 / 280], face: [0.125, 0.125, 110 / 280, 100 / 280] }, foot: { url: `ui/ev-shelf`, iw: 1200, ih: 280, crop: [0, 170, 1200, 110], slice: [0.125, 0.125, 0, 0], face: [0, 0, 0, 0] } }, O = class extends h {
  im = null;
  constructor(t2, n2, r2, i2) {
    let a2 = D[r2];
    super(t2, n2, (e2, t3, n3, r3) => {
      let o2 = this.im;
      if (!o2) return;
      let [s2, c2, l2, u2] = `crop` in a2 ? a2.crop : [0, 0, a2.iw, a2.ih], [d2, f2, p2, m2] = a2.slice, h2 = o2.width / a2.iw, g2 = o2.height / a2.ih, _2 = [0, l2 * d2, l2 * (1 - f2), l2].map((e3) => (s2 + e3) * h2), v2 = [0, u2 * p2, u2 * (1 - m2), u2].map((e3) => (c2 + e3) * g2), y2 = l2 * d2 * i2 * t3, b2 = l2 * f2 * i2 * t3, x2 = u2 * p2 * i2 * t3, S2 = u2 * m2 * i2 * t3, C2 = [0, y2, n3 - b2, n3], w2 = [0, x2, r3 - S2, r3];
      for (let t4 = 0; t4 < 3; t4++) for (let n4 = 0; n4 < 3; n4++) {
        let r4 = _2[t4 + 1] - _2[t4], i3 = v2[n4 + 1] - v2[n4], a3 = C2[t4 + 1] - C2[t4], s3 = w2[n4 + 1] - w2[n4];
        r4 > 0 && i3 > 0 && a3 > 0 && s3 > 0 && e2.drawImage(o2, _2[t4], v2[n4], r4, i3, C2[t4], w2[n4], a3, s3);
      }
    }), this.blank = true, o(e(a2.url), (e2) => {
      this.c.active && (this.im = e2, this.blank = false, this.update(a2.url));
    });
  }
}, k = (e2, t2) => {
  let n2 = D[e2];
  return [n2.iw * n2.face[0] * t2, n2.iw * n2.face[1] * t2, n2.ih * n2.face[2] * t2, n2.ih * n2.face[3] * t2];
};
function A(e2, i2, a2) {
  let o2 = t.dev === `phone` && !t.short, c2 = o2 ? 281 : 364, f2 = o2 ? 14 : 22;
  _(e2.scene, g(e2), (e3, t2, n2) => {
    let h2 = (e4) => x(n2, e4) * r(), g2 = (e4) => S(n2, e4);
    e3.lay.gap = 0;
    let _2 = e3.add(new d(n2, { w: h2(c2 - f2 * 2), dir: `col`, align: `stretch` })), y2 = h2(o2 ? 24 : 33), C2 = _2.add(new d(n2, { dir: `row`, align: `center`, justify: `center`, gap: h2(o2 ? 10 : 15), pad: [0, h2(o2 ? 18 : 24), h2(o2 ? 9 : 12), 0] }));
    C2.add(new l(n2, { w: y2, h: y2, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `help-coin${Math.round(y2)}`, v)).add(new u(n2, {}, { px: g2((o2 ? 24 : 33) * 0.6), weight: 900, color: s.navy950 }, `?`));
    let w2 = C2.add(new u(n2, { shrink: 0 }, { px: g2(o2 ? 18 : 30), weight: 800, color: s.navy900 }, i2));
    m(w2, g2(o2 ? 18 : 30), h2(c2 - f2 * 2 - (o2 ? 18 : 24)) - y2 - h2(o2 ? 10 : 15), 0.6);
    let T2 = Math.round(h2(o2 ? 32 : 46)), E2 = h2(o2 ? 14 : 23), D2 = g2(o2 ? 13.5 : 20);
    a2.forEach((e4, t3) => {
      t3 && _2.add(new l(n2, { h: 1 }, `ev-help-sep`, { r: 0, fill: `rgba(20,36,74,0.1)` }));
      let r2 = _2.add(new d(n2, { dir: `row`, align: `center`, gap: E2, minH: h2(o2 ? 44 : 63), pad: [h2(o2 ? 5 : 8), 0] }));
      r2.add(new b(n2, typeof e4 == `string` ? `scroll-unfurled` : e4[0], T2)), r2.add(new p(n2, { shrink: 1 }, { px: D2, weight: 800, color: s.navy900 }, 1.22, 0, typeof e4 == `string` ? e4 : e4[1])).setWrap(h2(c2 - f2 * 2) - T2 - E2);
    });
  }, { fit: true, width: c2 / n(), cloud: false, closeDisc: Math.round((o2 ? 24 : 34) / n()), closeAt: { r: o2 ? 6 : 1, y: o2 ? 5 : 2 }, pad: [j(o2 ? 12 : 16), j(f2), j(o2 ? 8 : 12), j(f2)] });
}
var j = (e2) => e2 / n(), M = /* @__PURE__ */ new WeakMap(), N = /* @__PURE__ */ new Map(), P = (e2) => N.get(e2) ?? 0, F = (e2) => M.get(e2), I = class extends d {
  timeTx;
  floor = () => 0;
  intrinsic() {
    let [e2, t2] = super.intrinsic();
    return [e2, Math.max(t2, this.floor())];
  }
};
function L(e2, n2, r2) {
  let o2 = t.dev === `phone` && !t.short, s2 = Math.min(1, r2.w / x(e2, o2 ? 362 : 785)) * (t.short ? 0.72 : 1), c2 = (t2) => x(e2, t2 * s2), l2 = (t2) => S(e2, t2), u2 = (e3, t2 = `#ffffff`) => ({ px: l2(e3), weight: 900, color: t2, halo: `#14244a`, stroke: Math.min(9, Math.max(3.5, e3 * s2 * 0.24 / (i() * a()))), shadowY: 1 }), m2 = n2.add(new I(e2, { dir: `col`, align: `stretch`, w: r2.w }));
  m2.floor = r2.floor, N.delete(r2.id);
  let h2 = { body: m2, w: r2.w, phone: o2, z: s2, L: c2, F: l2, ink: u2, navX: 0, reserveNav: () => {
  } };
  M.set(m2, h2);
  let g2 = r2.head;
  if (!g2) return h2;
  let _2 = (e3) => (n2.kids.splice(n2.kids.indexOf(m2), 0, n2.kids.pop()), e3), v2 = _2(n2.add(new R(e2, { minH: Math.max(x(e2, o2 || t.short ? 88 : 104), r2.w * E(g2.art ?? ``)), w: r2.w }, g2.art ?? ``))), b2 = r2.w * (o2 ? 0.68 : 0.56), C2 = x(e2, 28), w2 = x(e2, 10), T2 = v2.add(new d(e2, { w: b2, dir: `col`, align: `stretch`, justify: `center`, gap: x(e2, 6), pad: [x(e2, 4), w2] })), D2 = T2.add(new d(e2, { dir: `row`, align: `center`, gap: x(e2, 6) }));
  D2.add(new p(e2, { shrink: 1 }, { ...f(e2.fs(`xl`)), weight: 800 }, 1.2, 0, g2.title)).setWrap(b2 - C2 - x(e2, 6) - w2 * 2), g2.rules.length && D2.add(new y(e2, { shrink: 0 }, g2.title, g2.rules, C2, g2.help ? (e3) => A(e3, g2.title, g2.help) : void 0));
  let O2 = g2.occasion ? `${g2.occasion} · ` : ``, k2 = T2.add(new p(e2, {}, { ...f(e2.fs(`sm`)), weight: 600 }, 1.25, 0, O2 + g2.time));
  k2.setWrap(b2 - w2 * 2), m2.timeTx = { get text() {
    return k2.text;
  }, set text(e3) {
    k2.text = O2 + e3;
  } };
  let j2 = _2(n2.add(new d(e2, { dir: `row`, align: `center`, justify: `between`, gap: x(e2, 12), pad: [0, 0, x(e2, 8), 0] }))), P2 = j2.add(new d(e2, { dir: `col`, align: `start`, shrink: 1, gap: x(e2, 4) }));
  return h2.head = { top: 0, corner: j2.add(new d(e2, { dir: `col`, align: `end`, shrink: 0, gap: x(e2, 4) })), hero: P2, summary: j2, feedback: n2.add(new d(e2, { dir: `col`, align: `center`, gap: x(e2, 8) })) }, h2;
}
var R = class extends d {
  picture;
  constructor(e2, t2, n2) {
    super(e2, t2), n2 && (this.picture = this.add(new c(e2, { abs: { x: 0, y: 0 } }).src(`ui:${n2}`, n2)));
  }
  arrange(e2, t2, n2, r2) {
    this.picture && (this.picture.lay.w = n2, this.picture.lay.h = r2, this.picture.measure()), super.arrange(e2, t2, n2, r2);
  }
}, z = class extends d {
  constructor(e2, n2, r2, i2 = t.short ? [1.3, 1.02] : [1.95, 1.45], a2 = t.short ? 0.62 : 0.85, o2 = 88) {
    super(e2, { dir: `col`, align: `stretch`, gap: 6 });
    let s2 = n2.length, c2 = s2 > 7 || o2 < 88 ? 6 : 10, l2 = 1.5, u2 = r2, d2 = (e3) => (u2 - c2 * (e3.length - 1)) / e3.reduce((e4, t2) => e4 + (t2.big ? l2 : 1), 0), f2 = [n2], p2 = Math.min(124, d2(n2)), m2 = false;
    if (p2 < o2 && s2 > 3) {
      let e3 = Math.ceil(s2 / 2);
      f2 = [n2.slice(0, e3), n2.slice(e3)], p2 = Math.min(124, ...f2.map(d2)), t.short && (m2 = true, p2 = Math.min(p2, 96), i2 = [1.05, 0.8]);
    }
    for (let t2 of f2) this.add(this.row(e2, t2, p2, c2, l2, u2, i2, m2, a2));
  }
  row(e2, t2, n2, r2, i2, a2, o2, c2, l2) {
    let u2 = new d(e2, { w: a2 }), f2 = t2.map((t3) => {
      let r3 = t3.big ? `gold` : `tag`, a3 = Math.round(t3.big ? n2 * i2 : n2), o3 = a3 / D[r3].iw * (c2 ? 0.36 : l2), [s2, u3] = k(r3, o3), f3 = new d(e2, { dir: `col`, align: `center`, gap: 4, w: a3 - s2 - u3 });
      return t3.fill(f3, a3 - s2 - u3), f3.measure(), { id: r3, w: a3, s: o3, face: f3 };
    }), p2 = (e3) => Math.max(0, ...f2.filter((t3) => t3.id === `gold` === e3).map((e4) => e4.face.mh)), m2 = f2.reduce((e3, t3) => e3 + t3.w, 0) + r2 * (f2.length - 1), g2 = Math.max(0, (a2 - m2) / 2), _2 = 0, v2 = c2 ? 6 : 10, y2 = (e3) => v2 + e3 / a2 * 32 * (1 - e3 / a2), b2 = [];
    for (let t3 of f2) {
      let [n3, , i3, a3] = k(t3.id, t3.s), s2 = t3.id === `gold`, l3 = c2 ? 2 : 6, u3 = Math.ceil(Math.max(i3 + p2(s2) + a3 + l3 * 2, t3.w * (s2 ? o2[1] : o2[0]))), f3 = D[t3.id].ih * 0.06 * t3.s, m3 = Math.round(y2(g2 + t3.w / 2) - f3), h2 = new d(e2, { abs: { x: Math.round(g2), y: m3 }, w: t3.w, h: u3 });
      h2.add(new O(e2, { abs: { x: 0, y: 0 }, w: t3.w, h: u3 }, t3.id, t3.s)), t3.face.lay.abs = { x: n3, y: Math.round(i3 + (u3 - i3 - a3 - t3.face.mh) / 2) }, h2.add(t3.face), b2.push(h2), _2 = Math.max(_2, m3 + u3), g2 += t3.w + r2;
    }
    u2.add(new h(e2, { abs: { x: 0, y: 0 }, w: a2, h: v2 + 8 + 6 }, (e3, t3, n3) => {
      e3.beginPath(), e3.moveTo(0, y2(0) * t3), e3.quadraticCurveTo(n3 / 2, (v2 + 16) * t3, n3, y2(a2) * t3), e3.lineWidth = 3 * t3, e3.strokeStyle = s.rose600, e3.lineCap = `round`, e3.stroke();
    }));
    for (let e3 of b2) u2.add(e3);
    return u2.lay.h = _2 + 2, u2;
  }
};
export { C as a, F as i, L as n, w as o, P as r, z as t };
