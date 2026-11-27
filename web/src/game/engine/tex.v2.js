// Thiên Kiếp Lục — src/game/engine/tex.v2.js
import { g as e, h as t, m as n } from "../network/track.v2.js";
import { x as r } from "../data/artIndex.v2.js";
import "../core/settings.js";
import { a as i, r as a } from "../core/store.js";
var o = t;
function s(n2, r2) {
  let i2 = e(n2);
  i2 ? r2(i2) : t(n2).then((e2) => {
    e2 && r2(e2);
  });
}
var c = /* @__PURE__ */ new WeakMap(), l = `tkl_ink`, u = 300, d = null, f = 0, p = (e2) => {
  let t2 = e2.currentSrc || e2.src;
  return t2 && !t2.startsWith(`data:`) && t2.length < 400 ? t2 : ``;
};
function m(e2) {
  let t2 = c.get(e2);
  if (t2) return t2;
  let n2 = p(e2);
  if (d ??= a(l, {}), t2 = n2 ? d[n2] : void 0, t2) return c.set(e2, t2), t2;
  let r2 = e2.naturalWidth || e2.width, o2 = e2.naturalHeight || e2.height;
  t2 = [0, 0, r2, o2];
  try {
    let n3 = Math.min(1, 600 / Math.max(r2, o2)), i2 = Math.max(1, Math.round(r2 * n3)), a2 = Math.max(1, Math.round(o2 * n3)), s2 = document.createElement(`canvas`);
    s2.width = i2, s2.height = a2;
    let c2 = s2.getContext(`2d`, { willReadFrequently: true });
    c2.drawImage(e2, 0, 0, i2, a2);
    let l2 = c2.getImageData(0, 0, i2, a2).data, u2 = (e3, t3) => {
      let n4 = (t3 * i2 + e3) * 4;
      return l2[n4 + 3] > 200 && Math.min(l2[n4], l2[n4 + 1], l2[n4 + 2]) >= 245;
    }, d2 = (e3, t3) => {
      let n4 = 0;
      for (let r3 = 0; r3 < e3; r3++) t3(r3) && n4++;
      return n4 / e3;
    }, f2 = (e3, t3) => {
      let n4 = 0;
      for (; n4 < e3 * 0.08 && t3(n4) >= 0.6; ) n4++;
      return n4 ? n4 + 1 : 0;
    }, p2 = f2(a2, (e3) => d2(i2, (t3) => u2(t3, e3))), m2 = f2(a2, (e3) => d2(i2, (t3) => u2(t3, a2 - 1 - e3))), h2 = f2(i2, (e3) => d2(a2, (t3) => u2(e3, t3))), g2 = f2(i2, (e3) => d2(a2, (t3) => u2(i2 - 1 - e3, t3))), _2 = Math.ceil(h2 / n3), v2 = Math.ceil(p2 / n3);
    t2 = [_2, v2, r2 - _2 - Math.ceil(g2 / n3), o2 - v2 - Math.ceil(m2 / n3)];
  } catch {
  }
  if (c.set(e2, t2), n2) {
    let e3 = d, r3 = Object.keys(e3);
    if (r3.length >= u) for (let t3 of r3.slice(0, r3.length - u + 1)) delete e3[t3];
    e3[n2] = t2, clearTimeout(f), f = window.setTimeout(() => i(l, e3), 2e3);
  }
  return t2;
}
var h = (e2) => {
  let t2 = m(e2);
  return t2[0] || t2[1] || t2[2] !== (e2.naturalWidth || e2.width) || t2[3] !== (e2.naturalHeight || e2.height) ? t2 : void 0;
};
function g(e2, t2, n2, r2, i2 = [0.5, 0.5]) {
  let [a2, o2, s2, c2] = m(t2), l2 = Math.max(n2 / s2, r2 / c2), u2 = s2 * l2, d2 = c2 * l2;
  e2.drawImage(t2, a2, o2, s2, c2, (n2 - u2) * i2[0], (r2 - d2) * i2[1], u2, d2);
}
function _(e2) {
  e2.textures.on(`addtexture`, (e3, t2) => {
    `imageData` in t2 && Object.assign(t2, { imageData: null, data: null, buffer: null, pixels: null, update: () => t2 });
  });
}
function v(e2, t2) {
  let n2 = e2.game;
  if (!n2 || !e2.textures.exists(t2)) return;
  let r2 = (e3) => e3.some((e4) => e4.texture?.key === t2 || r2(e4.list ?? []));
  n2.scene.scenes.some((e3) => r2(e3.children?.list ?? [])) || e2.textures.remove(t2);
}
function y(e2, t2, n2) {
  return x(e2, { resizeWidth: Math.max(1, Math.round(t2)), ...n2 > 0 ? { resizeHeight: Math.round(n2) } : {}, resizeQuality: `high` });
}
function b(e2, t2 = 0, n2 = 0, r2 = 0) {
  return (t2 ? y(e2, t2, n2) : x(e2)).then(async (e3) => {
    if (r2 > 0 && typeof ImageBitmap < `u` && e3 instanceof ImageBitmap && e3.width > r2) {
      let t4 = e3;
      e3 = await createImageBitmap(t4, { resizeWidth: Math.round(r2), resizeQuality: `high` }).catch(() => t4), e3 !== t4 && t4.close();
    }
    if (typeof ImageBitmap > `u` || !(e3 instanceof ImageBitmap)) return e3;
    let t3 = Object.assign(document.createElement(`canvas`), { width: e3.width, height: e3.height });
    return t3.getContext(`2d`).drawImage(e3, 0, 0), e3.close(), t3;
  });
}
function x(e2, t2) {
  return typeof createImageBitmap == `function` ? fetch(r(e2), { mode: `cors`, credentials: `omit` }).then((e3) => e3.ok ? e3.blob() : Promise.reject(Error(String(e3.status)))).then((e3) => n(() => createImageBitmap(e3, t2))).catch(() => o(e2)) : o(e2);
}
function S(e2, t2, n2) {
  return e2.textures.exists(t2) ? Promise.resolve(true) : o(n2).then((n3) => !n3 || !e2.sys?.textures ? false : (e2.textures.exists(t2) || e2.textures.addImage(t2, n3), true));
}
function C(e2, t2, n2, r2, i2) {
  let a2 = e2.textures, o2 = a2.exists(t2) ? a2.get(t2) : null, s2 = o2?.source[0], c2 = s2?.image instanceof HTMLCanvasElement && s2.image.width === n2 && s2.image.height === r2 ? s2.image : null, l2 = (c2 ??= Object.assign(document.createElement(`canvas`), { width: n2, height: r2 })).getContext(`2d`);
  l2.clearRect(0, 0, n2, r2), l2.save();
  let u2 = i2(l2) !== false;
  return l2.restore(), u2 ? o2 && s2?.image === c2 ? (s2.update(), true) : (o2 && w(e2, t2), a2.addImage(t2, c2), true) : false;
}
function w(e2, t2) {
  let n2 = e2.textures;
  if (!n2.exists(t2)) return;
  let r2 = n2.get(t2).source[0]?.image;
  n2.remove(t2), r2 instanceof HTMLCanvasElement && (r2.width = r2.height = 0);
}
export { y as a, C as c, s as d, w as i, v as l, g as n, h as o, _ as r, o as s, b as t, S as u };
