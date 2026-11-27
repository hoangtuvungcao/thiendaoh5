// Thiên Kiếp Lục — src/game/engine/tex.kd.js
import { x as e } from "../data/artIndex.kd.js";
import "../core/memory.js";
import { _ as t, g as n, h as r } from "../network/track.kd.js";
import { a as i, r as a } from "../core/store.kd.js";
function o(e2) {
  let t2 = [0, 0, 0], n2 = e2.length / 4, r2 = 0;
  for (let n3 = 0; n3 < e2.length; n3 += 4) {
    for (let r3 = 0; r3 < 3; r3++) t2[r3] += e2[n3 + r3];
    let i3 = Math.max(e2[n3], e2[n3 + 1], e2[n3 + 2]);
    i3 && (r2 += (i3 - Math.min(e2[n3], e2[n3 + 1], e2[n3 + 2])) / i3);
  }
  let i2 = t2.map((e3) => e3 / n2);
  return { rgb: i2, l: 0.2126 * i2[0] + 0.7152 * i2[1] + 0.0722 * i2[2], s: r2 / n2 };
}
function s(e2, t2, n2, r2, i2) {
  let a2 = Math.min(1, 600 / Math.max(r2, i2)), o2 = (n3, r3) => {
    let i3 = (r3 * t2 + n3) * 4;
    return e2[i3 + 3] > 200 && Math.min(e2[i3], e2[i3 + 1], e2[i3 + 2]) >= 245;
  }, s2 = (e3, t3) => {
    let n3 = 0;
    for (let r3 = 0; r3 < e3; r3++) t3(r3) && n3++;
    return n3 / e3;
  }, c2 = (e3, t3) => {
    let n3 = 0;
    for (; n3 < e3 * 0.08 && t3(n3) >= 0.6; ) n3++;
    return n3 ? n3 + 1 : 0;
  }, l2 = c2(n2, (e3) => s2(t2, (t3) => o2(t3, e3))), u2 = c2(n2, (e3) => s2(t2, (t3) => o2(t3, n2 - 1 - e3))), d2 = c2(t2, (e3) => s2(n2, (t3) => o2(e3, t3))), f2 = c2(t2, (e3) => s2(n2, (n3) => o2(t2 - 1 - e3, n3))), p2 = Math.ceil(d2 / a2), m2 = Math.ceil(l2 / a2);
  return [p2, m2, r2 - p2 - Math.ceil(f2 / a2), i2 - m2 - Math.ceil(u2 / a2)];
}
if (typeof self < `u` && !(`document` in self)) {
  let e2 = self;
  e2.onmessage = ({ data: { id: t2, bitmap: n2, W: r2, H: i2 } }) => {
    let a2;
    try {
      let c2 = Math.min(1, 600 / Math.max(r2, i2)), l2 = Math.max(1, Math.round(r2 * c2)), u2 = Math.max(1, Math.round(i2 * c2));
      a2 = new OffscreenCanvas(l2, u2);
      let d2 = a2.getContext(`2d`, { willReadFrequently: true });
      d2.drawImage(n2, 0, 0, l2, u2);
      let f2 = s(d2.getImageData(0, 0, l2, u2).data, l2, u2, r2, i2);
      a2.width = a2.height = 16, d2.drawImage(n2, 0, 0, 16, 16), e2.postMessage({ id: t2, box: f2, tone: o(d2.getImageData(0, 0, 16, 16).data) });
    } catch (n3) {
      e2.postMessage({ id: t2, error: String(n3) });
    } finally {
      n2.close(), a2 && (a2.width = a2.height = 0);
    }
  };
}
var c = /* @__PURE__ */ new WeakMap();
function l(e2, t2) {
  let n2 = c.get(e2);
  n2 || c.set(e2, n2 = /* @__PURE__ */ new Map()), n2.set(t2, (n2.get(t2) ?? 0) + 1);
}
function u(e2, t2) {
  let n2 = c.get(e2), r2 = n2?.get(t2);
  r2 !== void 0 && (r2 > 1 ? n2.set(t2, r2 - 1) : (n2.delete(t2), d(e2, t2)));
}
function d(e2, t2) {
  if (!e2.exists(t2)) return;
  let n2 = e2.get(t2).source[0]?.image;
  n2 && n2 instanceof HTMLCanvasElement && (n2.width = n2.height = 0), e2.remove(t2);
}
function f(e2) {
  e2?.game?.renderer?.drawingContextPool?.clear();
}
var p = n;
function m(e2, r2) {
  let i2 = t(e2);
  i2 ? r2(i2) : n(e2).then((e3) => {
    e3 && r2(e3);
  });
}
var h = /* @__PURE__ */ new WeakMap(), g = `tkl_ink`, _ = 300, v = null, y = 0, b = (e2) => {
  let t2 = e2.currentSrc || e2.src;
  return t2 && !t2.startsWith(`data:`) && t2.length < 400 ? t2 : ``;
};
function x(e2) {
  let t2 = h.get(e2);
  if (t2) return t2;
  v ??= a(g, {});
  let n2 = b(e2);
  return t2 = n2 ? v[n2] : void 0, t2 && h.set(e2, t2), t2;
}
function S(e2, t2) {
  h.set(e2, t2);
  let n2 = b(e2);
  if (n2) {
    let e3 = v ??= a(g, {}), r2 = Object.keys(e3);
    if (r2.length >= _) for (let t3 of r2.slice(0, r2.length - _ + 1)) delete e3[t3];
    e3[n2] = t2, clearTimeout(y), y = window.setTimeout(() => i(g, e3), 2e3);
  }
}
var C = (e2) => !!x(e2), w = /* @__PURE__ */ new WeakMap(), T = /* @__PURE__ */ new WeakMap(), E = (e2) => T.get(e2), D = null, O = 0, k = /* @__PURE__ */ new Map();
function A(e2, t2, n2) {
  return D || (D = new Worker(new URL(`../core/inkScanWorker.js`, import.meta.url), { type: `module` }), D.onmessage = ({ data: e3 }) => {
    let t3 = k.get(e3.id);
    k.delete(e3.id), e3.error ? t3?.reject(Error(e3.error)) : t3?.resolve(e3);
  }, D.onerror = (e3) => {
    for (let t3 of k.values()) t3.reject(Error(e3.message));
    k.clear(), D?.terminate(), D = null;
  }), new Promise((r2, i2) => {
    let a2 = ++O;
    k.set(a2, { resolve: r2, reject: i2 });
    try {
      D.postMessage({ id: a2, bitmap: e2, W: t2, H: n2 }, [e2]);
    } catch (t3) {
      k.delete(a2), e2.close(), i2(t3);
    }
  });
}
function j(e2) {
  return C(e2) ? Promise.resolve() : N(e2);
}
async function M(e2) {
  if (T.has(e2) || (await N(e2), T.has(e2))) return;
  let t2 = { rgb: [200, 210, 220], l: 150, s: 0.3 };
  try {
    let n2 = document.createElement(`canvas`);
    n2.width = n2.height = 16;
    let r2 = n2.getContext(`2d`, { willReadFrequently: true });
    r2.drawImage(e2, 0, 0, 16, 16), t2 = o(r2.getImageData(0, 0, 16, 16).data);
  } catch {
  }
  T.set(e2, t2);
}
function N(e2) {
  let t2 = w.get(e2);
  return t2 || (t2 = r(async () => {
    if (typeof Worker != `function` || typeof OffscreenCanvas != `function` || typeof createImageBitmap != `function`) {
      P(e2);
      return;
    }
    let t3;
    try {
      t3 = await createImageBitmap(e2);
      let n2 = await A(t3, e2.naturalWidth || e2.width, e2.naturalHeight || e2.height);
      S(e2, n2.box), T.set(e2, n2.tone);
    } catch {
      t3?.close(), P(e2);
    }
  }), w.set(e2, t2)), t2;
}
function P(e2) {
  let t2 = x(e2);
  if (t2) return t2;
  let n2 = e2.naturalWidth || e2.width, r2 = e2.naturalHeight || e2.height;
  t2 = [0, 0, n2, r2];
  try {
    let i2 = Math.min(1, 600 / Math.max(n2, r2)), a2 = Math.max(1, Math.round(n2 * i2)), o2 = Math.max(1, Math.round(r2 * i2)), c2 = document.createElement(`canvas`);
    c2.width = a2, c2.height = o2;
    let l2 = c2.getContext(`2d`, { willReadFrequently: true });
    l2.drawImage(e2, 0, 0, a2, o2), t2 = s(l2.getImageData(0, 0, a2, o2).data, a2, o2, n2, r2);
  } catch {
  }
  return S(e2, t2), t2;
}
var F = (e2) => {
  let t2 = P(e2);
  return t2[0] || t2[1] || t2[2] !== (e2.naturalWidth || e2.width) || t2[3] !== (e2.naturalHeight || e2.height) ? t2 : void 0;
};
function I(e2, t2, n2, r2, i2 = [0.5, 0.5]) {
  let [a2, o2, s2, c2] = P(t2), l2 = Math.max(n2 / s2, r2 / c2), u2 = s2 * l2, d2 = c2 * l2;
  e2.drawImage(t2, a2, o2, s2, c2, (n2 - u2) * i2[0], (r2 - d2) * i2[1], u2, d2);
}
function L(e2) {
  e2.textures.on(`addtexture`, (e3, t2) => {
    `imageData` in t2 && Object.assign(t2, { imageData: null, data: null, buffer: null, pixels: null, update: () => t2 });
  });
}
function R(e2, t2) {
  let n2 = e2.game;
  if (!n2 || !e2.textures.exists(t2)) return;
  let r2 = (e3) => e3.some((e4) => e4.texture?.key === t2 || r2(e4.list ?? []));
  n2.scene.scenes.some((e3) => r2(e3.children?.list ?? [])) || e2.textures.remove(t2);
}
function z(e2, t2, n2) {
  return V(e2, { resizeWidth: Math.max(1, Math.round(t2)), ...n2 > 0 ? { resizeHeight: Math.round(n2) } : {}, resizeQuality: `high` });
}
function B(e2, t2 = 0, n2 = 0, r2 = 0) {
  return (t2 ? z(e2, t2, n2) : V(e2)).then(async (e3) => {
    if (r2 > 0 && typeof ImageBitmap < `u` && e3 instanceof ImageBitmap && e3.width > r2) {
      let t4 = e3;
      e3 = await createImageBitmap(t4, { resizeWidth: Math.round(r2), resizeQuality: `high` }).catch(() => t4), e3 !== t4 && t4.close();
    }
    if (typeof ImageBitmap > `u` || !(e3 instanceof ImageBitmap)) return e3;
    let t3 = Object.assign(document.createElement(`canvas`), { width: e3.width, height: e3.height });
    return t3.getContext(`2d`).drawImage(e3, 0, 0), e3.close(), t3;
  });
}
function V(t2, n2) {
  return typeof createImageBitmap == `function` ? fetch(e(t2), { mode: `cors`, credentials: `omit` }).then((e2) => e2.ok ? e2.blob() : Promise.reject(Error(String(e2.status)))).then((e2) => r(() => createImageBitmap(e2, n2))).catch(() => p(t2)) : p(t2);
}
function H(e2, t2, n2) {
  return e2.textures.exists(t2) ? Promise.resolve(true) : p(n2).then((n3) => !n3 || !e2.sys?.textures ? false : (e2.textures.exists(t2) || e2.textures.addImage(t2, n3), true));
}
function U(e2, t2, n2, r2, i2) {
  return G(e2, t2, n2, r2, i2, false);
}
function W(e2, t2, n2, r2, i2) {
  return G(e2, t2, n2, r2, i2, true);
}
function G(e2, t2, n2, r2, i2, a2) {
  let o2 = e2.textures, s2 = o2.exists(t2) ? o2.get(t2) : null, c2 = s2?.source[0], l2 = c2?.image instanceof HTMLCanvasElement && c2.image.width === n2 && c2.image.height === r2 ? c2.image : null, u2 = !!l2;
  l2 ??= Object.assign(document.createElement(`canvas`), { width: n2, height: r2 });
  let d2 = l2.getContext(`2d`);
  if (!d2) {
    if (u2 || (l2.width = l2.height = 0), a2) return false;
    throw Error(`Không tạo được canvas 2D cho texture ${t2}`);
  }
  d2.clearRect(0, 0, n2, r2), d2.save();
  let f2 = i2(d2) !== false;
  return d2.restore(), f2 ? s2 && c2?.image === l2 ? (c2.update(), true) : (s2 && K(e2, t2), o2.addImage(t2, l2) ? true : (l2.width = l2.height = 0, false)) : (u2 || (l2.width = l2.height = 0), false);
}
function K(e2, t2) {
  d(e2.textures, t2);
}
export { f as _, z as a, C as c, j as d, M as f, m as g, W as h, K as i, p as l, H as m, I as n, E as o, R as p, L as r, F as s, B as t, U as u, u as v, l as y };
