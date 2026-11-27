// Thiên Kiếp Lục — src/game/hud/PkModeSelectorHud.js
var e = { peace: `Hòa bình`, justice: `Thiện ác`, party: `Tổ đội`, guild: `Tông môn`, vuc: `Tinh Vực` }, t = Object.keys(e), n = 0.1, r = 0.65, i = 15e3, a = 0.3, o = 0.5, s = 8e3, c = 3e4, l = 6e4, u = 0.4, d = (e2) => a * (1 - 0.75 * Math.min(1, Math.max(0, e2 - c) / l)), f = 3e4, p = 3e4, m = 6e4, h = 1e4, g = 18e5, _ = { peace: 0, pk: 3, red: 6 }, v = (e2, t2, n2) => e2 >= 1 ? 2 : +(t2 > n2), y = (e2) => e2.pk ?? { mode: `peace`, karma: 0, left: 18e5 }, b = (t2) => typeof t2 == `string` && Object.hasOwn(e, t2);
function x(e2, t2, n2) {
  if (e2.name === t2.name || e2.level < 9 || t2.level < 9 || e2.party && e2.party === t2.party || e2.partner && e2.partner === t2.name) return false;
  if (n2.defend || n2.war) return true;
  if (n2.vuc) return !e2.guild || e2.guild !== t2.guild;
  switch (e2.mode) {
    case `peace`:
      return false;
    case `justice`:
      return t2.color > 0;
    case `party`:
      return true;
    case `guild`:
      return !e2.guild || e2.guild !== t2.guild;
    case `vuc`:
      return false;
  }
}
var S = (e2, t2) => e2.color === 0 && !t2.defend && !t2.war && !t2.vuc;
export { y as C, S, f as _, c as a, v as b, u as c, r as d, e as f, h as g, s as h, i, g as l, m, _ as n, l as o, t as p, p as r, a as s, n as t, o as u, b as v, d as x, x as y };
