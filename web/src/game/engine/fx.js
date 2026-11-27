// Thiên Kiếp Lục — src/game/engine/fx.js
import "../core/rolldownRuntime.js";
import { n as e } from "./motion.js";
import { t } from "./phaser.js";
import { $ as n, n as r } from "../ui/canvasFlexLayoutNode.js";
import "../ui/fonts.js";
t();
function i(e2, t2, n2, r2) {
  let i2 = (e3, t3, n3) => 3 * e3 * (1 - n3) * (1 - n3) * n3 + 3 * t3 * (1 - n3) * n3 * n3 + n3 * n3 * n3, a2 = (e3, t3, n3) => 3 * e3 * (1 - n3) * (1 - n3) + 6 * (t3 - e3) * (1 - n3) * n3 + 3 * (1 - t3) * n3 * n3;
  return (o2) => {
    if (o2 <= 0) return 0;
    if (o2 >= 1) return 1;
    let s2 = o2;
    for (let t3 = 0; t3 < 8; t3++) {
      let t4 = i2(e2, n2, s2) - o2, r3 = a2(e2, n2, s2);
      if (Math.abs(t4) < 1e-5 || Math.abs(r3) < 1e-6) break;
      s2 -= t4 / r3;
    }
    if (s2 < 0 || s2 > 1 || Math.abs(i2(e2, n2, s2) - o2) > 1e-3) {
      let t3 = 0, r3 = 1;
      s2 = o2;
      for (let a3 = 0; a3 < 24; a3++) i2(e2, n2, s2) < o2 ? t3 = s2 : r3 = s2, s2 = (t3 + r3) / 2;
    }
    return i2(t2, r2, s2);
  };
}
var a = i(0, 0, 0.58, 1), o = (e2) => 1 - (1 - e2) ** 3, s = (e2) => e2;
function c(e2, t2, n2 = s) {
  if (e2 <= t2[0][0]) return t2[0][1];
  for (let r2 = 1; r2 < t2.length; r2++) {
    let [i2, a2] = t2[r2 - 1], [o2, s2] = t2[r2];
    if (e2 <= o2) return a2 + (s2 - a2) * n2(o2 > i2 ? (e2 - i2) / (o2 - i2) : 1);
  }
  return t2[t2.length - 1][1];
}
var l = class {
  tracks = [];
  posed = false;
  base = 1;
  n;
  constructor(e2) {
    this.n = e2;
  }
  set alpha(e2) {
    e2 !== this.base && (this.base = e2, this.posed = true);
  }
  play(t2, n2, r2 = {}) {
    return e() ? (r2.done?.(), this) : (this.tracks.push({ t0: performance.now(), ms: t2, delay: r2.delay ?? 0, f: n2, hold: !!r2.hold, done: r2.done }), this);
  }
  get busy() {
    return this.tracks.length > 0;
  }
  stop() {
    this.tracks = [], this.apply({});
  }
  tick(e2 = performance.now()) {
    if (!this.tracks.length) {
      this.posed && (this.posed = false, this.apply({}));
      return;
    }
    let t2 = 0, n2 = 0, r2 = 1, i2 = 1, a2 = 1, o2 = [], s2 = [];
    for (let c2 of this.tracks) {
      let l2 = Math.max(0, Math.min(1, (e2 - c2.t0 - c2.delay) / c2.ms)), u2 = c2.f(l2);
      t2 += u2.dx ?? 0, n2 += u2.dy ?? 0, r2 *= u2.sx ?? 1, i2 *= u2.sy ?? 1, a2 *= u2.a ?? 1, !(l2 < 1) && (c2.hold || o2.push(c2), c2.done &&= (s2.push(c2.done), void 0));
    }
    this.apply({ dx: t2, dy: n2, sx: r2, sy: i2, a: a2 }), this.posed = true, o2.length && (this.tracks = this.tracks.filter((e3) => !o2.includes(e3)));
    for (let e3 of s2) e3();
  }
  apply(e2) {
    let t2 = this.n, n2 = t2.k, r2 = e2.sx ?? 1, i2 = e2.sy ?? 1;
    t2.c.active && (t2.c.setScale(r2, i2).setAlpha((e2.a ?? 1) * this.base), t2.c.setPosition(Math.round((t2.x + (t2.lay.dx ?? 0) + (e2.dx ?? 0) + t2.w * (1 - r2) / 2) * n2), Math.round((t2.y + (t2.lay.dy ?? 0) + (e2.dy ?? 0) + t2.h * (1 - i2) / 2) * n2)));
  }
};
function u(e2, t2, n2, r2 = 180) {
  let i2 = new Map(t2.map((e3) => [e3.n, [e3.n.x, e3.n.y]]));
  n2(), e2.layout(true);
  for (let { n: e3, mv: n3 } of t2) {
    let t3 = i2.get(e3);
    if (!t3 || !e3.parent) continue;
    let a2 = t3[0] - e3.x, s2 = t3[1] - e3.y;
    Math.abs(a2) + Math.abs(s2) < 0.5 || n3.play(r2, (e4) => ({ dx: a2 * (1 - o(e4)), dy: s2 * (1 - o(e4)) }));
  }
}
var d = (...e2) => {
  for (let t2 of e2) t2?.c.active && (t2.t.updateText(), t2.root.dirty());
};
function f(e2) {
  e2 instanceof r && d(e2);
  for (let t2 of e2.kids) f(t2);
}
var p = null;
function m(e2, t2, r2 = 700, i2 = 0) {
  return p ??= document.createElement(`canvas`).getContext(`2d`), p ? (p.font = `${r2} ${t2}px ${n}`, p.letterSpacing = `${i2}px`, p.measureText(e2).width) : e2.length * t2 * 0.55;
}
function h(e2, t2, n2, r2 = 700, i2 = 0) {
  let a2 = e2.match(/[^ \t]*[ \t]|[^ \t]+$/g) ?? [], o2 = [], s2 = ``, c2 = (e3) => m(e3.replace(/[ \t]+$/, ``), n2, r2) <= t2 + 0.5;
  for (let e3 of a2) {
    if (c2(s2 + e3)) {
      s2 += e3;
      continue;
    }
    s2 && o2.push(s2.trimEnd()), s2 = ``;
    let t3 = e3;
    for (; !c2(t3) && t3.length > 1; ) {
      let e4 = t3.length - 1;
      for (; e4 > 1 && !c2(t3.slice(0, e4)); ) e4--;
      o2.push(t3.slice(0, e4)), t3 = t3.slice(e4);
    }
    s2 = t3;
  }
  return (s2 || !o2.length) && o2.push(s2.trimEnd()), i2 > 0 && m(o2[o2.length - 1], n2, r2) + i2 > t2 + 0.5 && o2[o2.length - 1] && o2.push(``), o2;
}
function g(e2, t2, n2, r2 = 700, i2 = 0) {
  let a2 = h(e2, t2, n2, r2, i2).length;
  if (a2 <= 1) return h(e2, t2, n2, r2, i2);
  let o2 = t2 / a2, s2 = t2;
  for (let t3 = 0; t3 < 14; t3++) {
    let t4 = (o2 + s2) / 2;
    h(e2, t4, n2, r2, i2).length > a2 ? o2 = t4 : s2 = t4;
  }
  return h(e2, s2, n2, r2, i2);
}
function _(e2, t2, n2, r2 = 700) {
  let i2 = h(e2, t2, n2, r2), a2 = i2.length;
  if (a2 < 2 || /[ \t]/.test(i2[a2 - 1])) return i2;
  let o2 = i2[a2 - 2], s2 = o2.lastIndexOf(` `);
  if (s2 <= 0) return i2;
  let c2 = `${o2.slice(s2 + 1)} ${i2[a2 - 1]}`;
  return m(c2, n2, r2) <= t2 + 0.5 ? [...i2.slice(0, a2 - 2), o2.slice(0, s2), c2] : i2;
}
function v(e2, t2, n2, r2, i2 = 700) {
  if (!t2 || e2.length <= t2) return e2;
  let a2 = e2[t2 - 1];
  for (; a2.length > 1 && m(`${a2}…`, r2, i2) > n2; ) a2 = a2.slice(0, -1);
  return [...e2.slice(0, t2 - 1), `${a2.trimEnd()}…`];
}
function y(e2, t2, n2, r2 = 700) {
  e2.text = t2.join(`
`), e2.setWrap(t2.some(Boolean) ? (Math.max(0, ...t2.map((e3) => m(e3, n2, r2))) + n2 * 2) / e2.k : 0);
}
var b = { a: 1, keep: null };
function x(e2, t2, n2, r2, i2) {
  if (e2.textures.exists(t2)) return t2;
  let a2 = e2.textures.createCanvas(t2, Math.max(1, Math.round(n2)), Math.max(1, Math.round(r2)));
  return i2(a2.context, a2.width, a2.height), a2.refresh(), t2;
}
export { g as a, u as c, _ as d, d as f, h as g, m as h, x as i, b as l, y as m, a as n, i as o, f as p, l as r, v as s, o as t, c as u };
