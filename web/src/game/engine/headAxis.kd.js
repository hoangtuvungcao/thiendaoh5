// Thiên Kiếp Lục — src/game/engine/headAxis.kd.js
var e = { "fit-dsBaVuong-bangTam-nam": [1.32, 1.08, 1.28], "fit-dsBaVuong-bangTam-nu": [1.18, 1.15, 1.11], "fit-dsBaVuong-batCuc-nam": [1.22, 1.19, 1.25], "fit-dsBaVuong-batCuc-nu": [1.28, 1.12, 1.14], "fit-dsBaVuong-biNgan-nam": [1.16, 1.08, 1.16], "fit-dsBaVuong-biNgan-nu": [1.26, 1.12, 1.21], "fit-dsBaVuong-hacGiao-nam": [1.07, 1.1, 1.18], "fit-dsBaVuong-hacGiao-nu": [1.23, 1.21, 1.16], "fit-dsBaVuong-miAnh-nam": [1.25, 1.13, 0.95], "fit-dsBaVuong-miAnh-nu": [1.28, 1.04, 1.26], "fit-dsBaVuong-minhDuc-nam": [1.23, 1.21, 1.22], "fit-dsBaVuong-minhDuc-nu": [1.24, 1.21, 1.14], "fit-dsBaVuong-nam": [1.31, 1.26, 1.24], "fit-dsBaVuong-nguThi-nam": [1.17, 1.19, 1.17], "fit-dsBaVuong-nguThi-nu": [1.27, 1.2, 1.14], "fit-dsBaVuong-nu": [1.34, 1.29, 1.23], "fit-dsBaVuong-thaiHu-nam": [1.18, 1.13, 1.07], "fit-dsBaVuong-thaiHu-nu": [1.26, 1.22, 1.11], "fit-dsBaVuong-thanhTruc-nam": [1.31, 1.23, 1.06], "fit-dsBaVuong-thanhTruc-nu": [1.27, 1.21, 1.14], "fit-dsBaVuong-thienCo-nam": [1.11, 1.1, 1.04], "fit-dsBaVuong-thienCo-nu": [1.27, 1.11, 1.14], "fit-dsBaVuong-tinhLien-nam": [1.2, 1.19, 1.06], "fit-dsBaVuong-tinhLien-nu": [1.2, 1.07, 1.02], "fit-dsBaVuong-tuLa-nam": [1.23, 1.14, 1.08], "fit-dsBaVuong-tuLa-nu": [1.23, 1.09, 1.16], "fit-dsBaVuong-uMinh-nam": [1.21, 1.16, 1.28], "fit-dsBaVuong-uMinh-nu": [1.27, 1.12, 1.22], "fit-dsBaVuong-vanCo-nam": [1.13, 1.03, 1.01], "fit-dsBaVuong-vanCo-nu": [1.3, 1.16, 1.09], "fit-dsBaVuong-viemHoang-nam": [1.21, 1.12, 1.16], "fit-dsBaVuong-viemHoang-nu": [1.29, 1.16, 1.09] }, t = (e2) => /^(?:big\/)?(char|idle|walk|anim|atk|atkv|act)\/(fit-dsBaVuong-[^.]+)(?:\.(?:s|big))?$/.exec(e2);
function n(n2) {
  let r2 = t(n2), i2 = r2 && e[r2[2]];
  return i2 ? i2[r2[1] === `char` ? 0 : r2[1] === `walk` ? 2 : 1] : 1;
}
function r(n2) {
  let r2 = t(n2), i2 = r2 && e[r2[2]];
  return i2 ? Math.max(...i2) : 1;
}
function i(e2, t2) {
  if (!e2 || t2 > 1) return 0;
  let n2 = 0, r2 = 0;
  for (let i3 of e2.f) i3[3] === t2 && i3[4] >= 45 && (n2 += i3[0], r2++);
  let i2 = e2.w * 0.1;
  return r2 ? Math.max(-i2, Math.min(i2, n2 / r2 - e2.w / 2)) : 0;
}
export { r as n, n as r, i as t };
