// Thiên Kiếp Lục — src/game/ui/font.kd.js
var e = { lang: ``, font: `` }, t = (e2, t2) => /[\u0e00-\u0e7f\u200d]|\p{Mark}/u.test(e2) ? 0 : t2;
function n() {
  if (typeof document > `u`) return `'M PLUS Rounded 1c', system-ui, sans-serif`;
  let t2 = document.documentElement.dataset.locale ?? ``;
  return (e.lang !== t2 || !e.font) && (e = { lang: t2, font: getComputedStyle(document.documentElement).getPropertyValue(`--font-ui`).trim() || `'M PLUS Rounded 1c', system-ui, sans-serif` }), e.font;
}
var r = /* @__PURE__ */ new Map(), i = null;
function a(e2) {
  let t2 = r.get(e2);
  if (t2 === void 0) {
    i ??= document.createElement(`canvas`).getContext(`2d`);
    let n2 = i ? (i.font = e2, i.measureText(`|MÉqgy`)) : null;
    t2 = n2 && `actualBoundingBoxAscent` in n2 ? { ascent: n2.actualBoundingBoxAscent, descent: n2.actualBoundingBoxDescent, fontSize: n2.actualBoundingBoxAscent + n2.actualBoundingBoxDescent } : null, r.set(e2, t2);
  }
  return t2 ?? void 0;
}
export { t as n, a as r, n as t };
