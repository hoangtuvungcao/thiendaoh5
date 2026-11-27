// Thiên Kiếp Lục — src/game/ui/nameBreak.js
function e(e2, t, n) {
  let r = e2.split(` `), i = (e3) => e3.includes(`-`) && n(e3) > t + 0.5;
  if (!r.some(i)) return null;
  let a = 1, o = ``;
  for (let e3 of r.map((e4) => i(e4) ? e4.replace(/-(?=[^\s-])/g, `- `) : e4).join(` `).split(` `)) {
    let r2 = o ? `${o} ${e3}` : e3;
    o && n(r2) > t + 0.5 ? (a++, o = e3) : o = r2;
  }
  return a;
}
export { e as t };
