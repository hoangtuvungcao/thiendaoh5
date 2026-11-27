// Thiên Kiếp Lục — src/game/core/combo.js
var e = 0.06, t = 0.1, n = 0.2, r = { near: 2, far: 6, max: 0.2 }, i = { r: 3, k: 0.6, ult: 3, stepMs: 120 }, a = { r: 4, power: 1.5, max: 6, stepMs: 150 }, o = { skill: `tt_lienHoan`, n: 1 }, s = { vienKich: `tt_vienKich`, hoiHoan: `tt_hoiHoan`, thauCot: `tt_thauCot`, songHoan: `tt_songHoan` }, c = (e2) => r.max * Math.min(1, Math.max(0, (e2 - r.near) / (r.far - r.near))), l = (r2, i2) => Math.min(n, Math.max(0, r2) * (i2 ? t : e)), u = (e2, t2, n2) => e2 ** Math.max(0, n2 ? t2 - 1 : t2), d = (e2, t2) => (e2.bounce?.n ?? 0) + (t2 && e2.id === o.skill ? o.n : 0), f = [`heal`, `summon`, `buff`, `mark`, `detonate`, `burst`, `filler`], p = 8e3;
function m(e2) {
  return e2.heal ? `heal` : e2.summon ? `summon` : e2.detonate ? `detonate` : !e2.power && !e2.zone && !e2.meteors ? `buff` : e2.effects?.some((e3) => e3.to === `target` && e3.stacks) ? `mark` : e2.type === `ultimate` || e2.cooldownMs >= p ? `burst` : `filler`;
}
function h(e2, t2 = 12, n2 = () => 1) {
  return e2.filter((e3) => e3.type !== `passive`).map((e3) => ({ id: e3.id, role: m(e3), cd: e3.cooldownMs, lv: n2(e3.id), ult: +(e3.type === `ultimate`) })).sort((e3, t3) => t3.lv - e3.lv || t3.ult - e3.ult || t3.cd - e3.cd).slice(0, Math.max(0, t2)).sort((e3, t3) => f.indexOf(e3.role) - f.indexOf(t3.role) || t3.cd - e3.cd).map(({ id: e3, role: t3 }) => ({ id: e3, role: t3 }));
}
function g(e2, t2) {
  let n2 = Array.from({ length: 12 }, (n3, r3) => {
    let i2 = e2[r3] ?? null;
    return i2 && (i2.t === `item` || !t2.includes(i2.id)) ? i2 : null;
  }), r2 = 0;
  for (let e3 of t2) {
    for (; r2 < 12 && n2[r2]; ) r2++;
    if (r2 >= 12) break;
    n2[r2++] = { t: `skill`, id: e3 };
  }
  return n2;
}
export { i as a, s as c, t as d, o as f, l as g, u as h, h as i, e as l, c as m, g as n, r as o, d as p, m as r, a as s, f as t, n as u };
