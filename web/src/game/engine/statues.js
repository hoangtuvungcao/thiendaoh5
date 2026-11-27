// Thiên Kiếp Lục — src/game/engine/statues.js
var e = 3e4, t = [2, 4], n = 12e4, r = 48e4, i = 1.6, a = (e2, t2) => e2.bossDay?.day === t2 ? e2.bossDay.g ?? 0 : 0, o = (e2) => `drop|${e2.boss}|${Math.round(e2.own)}|${e2.owners.join(`,`)}`;
function s(e2) {
  if (!e2.startsWith(`drop|`)) return null;
  let [, t2 = ``, n2 = `0`, r2 = ``] = e2.split(`|`);
  return { boss: t2, own: Number(n2) || 0, owners: r2 ? r2.split(`,`) : [] };
}
var c = (e2, t2, n2) => n2 >= e2.own || e2.owners.includes(t2), l = [`power`, `tranBao`, `sanVuong`, `luanKiem`];
export { t as a, c, i, a as l, r as n, n as o, e as r, o as s, l as t, s as u };
