// Thiên Kiếp Lục — src/game/data/shared.js
import { g as e } from "../core/toastNoticeStore.js";
import { Wt as t, wt as n } from "./nguyenThan.js";
import { _n as r } from "./maps.js";
import { $r as i, Fl as a, Tl as o, ai as s, ei as c, si as l, ti as u, vi as d } from "./tinhVuc.js";
import { i as f, s as p } from "../ui/builders.js";
import { S as m, _ as h, u as g } from "../core/i18nTranslator.js";
import { t as _ } from "./vietnameseDisplayNames.js";
var v = (e2) => {
  let t2 = p(e2);
  return h(t2.k, t2.p);
}, y = (...t2) => g(m.locale === `vi` ? l(...t2) : e(f(...t2))), b = (e2, t2) => {
  if (e2 === `envoy`) return m.catalog[`content.sect.${t2}.envoy.name`] ?? s(e2, t2);
  let n2 = d(e2, t2);
  return a[n2] ? _.npc(n2) : s(e2, t2);
}, x = (e2, t2, n2) => e2 === `narrator` ? `` : e2 === `me` ? t2.name : b(e2 === `npc` && n2 ? n2 : e2, t2.sect), S = (e2) => `${e2.text}|${e2.bySect?.thaiHu ?? ``}`, C = /* @__PURE__ */ new Map();
for (let e2 of o) {
  let t2 = 0;
  for (let n2 of [`offer`, `progress`, `complete`]) for (let r2 of e2[n2] ?? []) {
    let n3 = S(r2);
    C.has(n3) || C.set(n3, `content.quest.${e2.id}.line.${t2}`), t2++;
  }
}
var w = (e2, t2) => {
  if (m.locale === `vi`) return g(u(e2, t2));
  let r2 = C.get(S(e2)), i2 = c(e2, t2.sect), a2 = i2.text && (r2 && m.catalog[r2 + i2.at] || i2.text), o2 = m.catalog, s2 = n[t2.sect], l2 = `content.sect.${t2.sect}`;
  return g(a2.replaceAll(`{name}`, t2.name).replaceAll(`{sect}`, _.sect(t2.sect)).replaceAll(`{envoy}`, o2[`${l2}.envoy.name`] ?? s2.envoy.name).replaceAll(`{master}`, o2[`${l2}.master.name`] ?? s2.master.name).replaceAll(`{call}`, o2[`${l2}.call.${t2.gender}`] ?? s2.call[t2.gender]));
}, T = (e2) => Math.max(0, Math.min(t.length - 1, e2)), E = (e2) => _.realmAt(T(e2.realm), Math.min(9, Math.max(1, Math.floor(e2.layer)))), D = E, O = (e2) => E(r(e2)), k = (e2) => O(e2.level), A = (e2) => _.sectShort(e2), j = O, M = i;
export { M as a, T as c, v as d, A as f, k as i, E as l, j as n, b as o, x as p, w as r, y as s, O as t, D as u };
