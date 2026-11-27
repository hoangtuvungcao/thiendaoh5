// Thiên Kiếp Lục — src/game/engine/tex.js
import { textureBlob } from "../plugins/textureCache.js";
import { _ as e, g as t, h as n } from "../network/track.js";
import { x as r } from "../data/artIndex.js";
import "../core/settings.js";
import { a as i, r as a } from "../core/store.js";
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
var c = t;
function l(n2, r2) {
  let i2 = e(n2);
  i2 ? r2(i2) : t(n2).then((e2) => {
    e2 && r2(e2);
  });
}
var u = /* @__PURE__ */ new WeakMap(), d = `tkl_ink`, f = 300, p = null, m = 0, h = (e2) => {
  let t2 = e2.currentSrc || e2.src;
  return t2 && !t2.startsWith(`data:`) && t2.length < 400 ? t2 : ``;
};
function g(e2) {
  let t2 = u.get(e2);
  if (t2) return t2;
  p ??= a(d, {});
  let n2 = h(e2);
  return t2 = n2 ? p[n2] : void 0, t2 && u.set(e2, t2), t2;
}
function _(e2, t2) {
  u.set(e2, t2);
  let n2 = h(e2);
  if (n2) {
    let e3 = p ??= a(d, {}), r2 = Object.keys(e3);
    if (r2.length >= f) for (let t3 of r2.slice(0, r2.length - f + 1)) delete e3[t3];
    e3[n2] = t2, clearTimeout(m), m = window.setTimeout(() => i(d, e3), 2e3);
  }
}
var v = (e2) => !!g(e2), y = /* @__PURE__ */ new WeakMap(), b = /* @__PURE__ */ new WeakMap(), x = (e2) => b.get(e2), S = null, C = 0, w = /* @__PURE__ */ new Map();
function T(e2, t2, n2) {
  return S || (S = new Worker(new URL(`../core/inkScanWorker.js`, import.meta.url), { type: `module` }), S.onmessage = ({ data: e3 }) => {
    let t3 = w.get(e3.id);
    w.delete(e3.id), e3.error ? t3?.reject(Error(e3.error)) : t3?.resolve(e3);
  }, S.onerror = (e3) => {
    for (let t3 of w.values()) t3.reject(Error(e3.message));
    w.clear(), S?.terminate(), S = null;
  }), new Promise((r2, i2) => {
    let a2 = ++C;
    w.set(a2, { resolve: r2, reject: i2 });
    try {
      S.postMessage({ id: a2, bitmap: e2, W: t2, H: n2 }, [e2]);
    } catch (t3) {
      w.delete(a2), e2.close(), i2(t3);
    }
  });
}
function E(e2) {
  return v(e2) ? Promise.resolve() : O(e2);
}
async function D(e2) {
  if (b.has(e2) || (await O(e2), b.has(e2))) return;
  let t2 = { rgb: [200, 210, 220], l: 150, s: 0.3 };
  try {
    let n2 = document.createElement(`canvas`);
    n2.width = n2.height = 16;
    let r2 = n2.getContext(`2d`, { willReadFrequently: true });
    r2.drawImage(e2, 0, 0, 16, 16), t2 = o(r2.getImageData(0, 0, 16, 16).data);
  } catch {
  }
  b.set(e2, t2);
}
function O(e2) {
  let t2 = y.get(e2);
  return t2 || (t2 = n(async () => {
    if (typeof Worker != `function` || typeof OffscreenCanvas != `function` || typeof createImageBitmap != `function`) {
      k(e2);
      return;
    }
    let t3;
    try {
      t3 = await createImageBitmap(e2);
      let n2 = await T(t3, e2.naturalWidth || e2.width, e2.naturalHeight || e2.height);
      _(e2, n2.box), b.set(e2, n2.tone);
    } catch {
      t3?.close(), k(e2);
    }
  }), y.set(e2, t2)), t2;
}
function k(e2) {
  let t2 = g(e2);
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
  return _(e2, t2), t2;
}
var A = (e2) => {
  let t2 = k(e2);
  return t2[0] || t2[1] || t2[2] !== (e2.naturalWidth || e2.width) || t2[3] !== (e2.naturalHeight || e2.height) ? t2 : void 0;
};
function j(e2, t2, n2, r2, i2 = [0.5, 0.5]) {
  let [a2, o2, s2, c2] = k(t2), l2 = Math.max(n2 / s2, r2 / c2), u2 = s2 * l2, d2 = c2 * l2;
  e2.drawImage(t2, a2, o2, s2, c2, (n2 - u2) * i2[0], (r2 - d2) * i2[1], u2, d2);
}
function M(e2) {
  e2.textures.on(`addtexture`, (e3, t2) => {
    `imageData` in t2 && Object.assign(t2, { imageData: null, data: null, buffer: null, pixels: null, update: () => t2 });
  });
}
function N(e2, t2) {
  let n2 = e2.game;
  if (!n2 || !e2.textures.exists(t2)) return;
  let r2 = (e3) => e3.some((e4) => e4.texture?.key === t2 || r2(e4.list ?? []));
  n2.scene.scenes.some((e3) => r2(e3.children?.list ?? [])) || e2.textures.remove(t2);
}
function P(e2, t2, n2) {
  return I(e2, { resizeWidth: Math.max(1, Math.round(t2)), ...n2 > 0 ? { resizeHeight: Math.round(n2) } : {}, resizeQuality: `high` });
}
function F(e2, t2 = 0, n2 = 0, r2 = 0) {
  return (t2 ? P(e2, t2, n2) : I(e2)).then(async (e3) => {
    if (r2 > 0 && typeof ImageBitmap < `u` && e3 instanceof ImageBitmap && e3.width > r2) {
      let t4 = e3;
      e3 = await createImageBitmap(t4, { resizeWidth: Math.round(r2), resizeQuality: `high` }).catch(() => t4), e3 !== t4 && t4.close();
    }
    if (typeof ImageBitmap > `u` || !(e3 instanceof ImageBitmap)) return e3;
    let t3 = Object.assign(document.createElement(`canvas`), { width: e3.width, height: e3.height });
    return t3.getContext(`2d`).drawImage(e3, 0, 0), e3.close(), t3;
  });
}
function I(e2, t2) {
  return typeof createImageBitmap == `function` ? textureBlob(r(e2)).then((e3) => n(() => createImageBitmap(e3, t2))).catch(() => c(e2)) : c(e2);
}
function L(e2, t2, n2) {
  return e2.textures.exists(t2) ? Promise.resolve(true) : c(n2).then((n3) => !n3 || !e2.sys?.textures ? false : (e2.textures.exists(t2) || e2.textures.addImage(t2, n3), true));
}
function R(e2, t2, n2, r2, i2) {
  let a2 = e2.textures, o2 = a2.exists(t2) ? a2.get(t2) : null, s2 = o2?.source[0], c2 = s2?.image instanceof HTMLCanvasElement && s2.image.width === n2 && s2.image.height === r2 ? s2.image : null, l2 = (c2 ??= Object.assign(document.createElement(`canvas`), { width: n2, height: r2 })).getContext(`2d`);
  if (!l2) {
    s2?.image !== c2 && c2 && (c2.width = c2.height = 0);
    throw Error(`Không tạo được canvas 2D cho texture ${t2}`);
  }
  l2.clearRect(0, 0, n2, r2), l2.save();
  let u2 = i2(l2) !== false;
  return l2.restore(), u2 ? o2 && s2?.image === c2 ? (s2.update(), true) : (o2 && z(e2, t2), a2.addImage(t2, c2) ? true : (c2.width = c2.height = 0, false)) : (s2?.image !== c2 && (c2.width = c2.height = 0), false);
}
function z(e2, t2) {
  let n2 = e2.textures;
  if (!n2.exists(t2)) return;
  let r2 = n2.get(t2).source[0]?.image;
  r2 instanceof HTMLCanvasElement && (r2.width = r2.height = 0), n2.remove(t2);
}
export { P as a, v as c, E as d, D as f, l as h, z as i, c as l, L as m, j as n, x as o, N as p, M as r, A as s, F as t, R as u };
