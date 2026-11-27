// Thiên Kiếp Lục — src/game/core/tower.js
import { Si as e, au as t, dn as n, eu as r, gn as i, in as a, mn as o, on as s, un as c } from "../data/tinhVuc.js";
import { _ as l } from "./i18nTranslator.js";
import { r as u, u as d } from "./gameSessionStore.js";
import { y as f } from "../hud/social.js";
import { t as p } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as m } from "./indexClient.js";
import { F as h } from "../network/net.js";
var g = () => !!h.list.find((e2) => e2.id === r.id)?.resume, _ = () => o(u, e(m.sec)), v = () => (u.tower?.got ?? 0) + 5, y = () => Math.max(u.tower?.solo ?? 0, u.tower?.party ?? 0), b = () => Array.from({ length: 4 }, (e2, t2) => Math.max(5, u.tower?.got ?? 0) + t2 * 5).map((e2) => ({ at: e2, label: l(`ui.tower.floorN`, { n: e2 }), reward: { items: n(e2) }, ready: false, got: e2 <= (u.tower?.got ?? 0) })), x = (e2) => {
  let t2 = (f.rank[e2] ?? []).findIndex((e3) => e3.name === u.name);
  return t2 >= 0 ? t2 + 1 : f.rankMe[e2]?.pos;
}, S = () => i(d()) + 6048e5 + s - d(), C = () => c(u, false, m.sec) + 1, w = () => {
  let e2 = C() - 1;
  return e2 > _().solo ? e2 : 0;
}, T = (e2, n2) => e2 ? n2 > 1 ? l(`ui.tower.openFor`, { who: l(`ui.vault.partySize`, { n: n2 }), range: 12, gap: a / 1e3 }) : w() ? l(`ui.tower.sweepNote`, { n: w(), item: p.item(t.tower.token) }) : l(`ui.tower.openSolo`, { gap: a / 1e3 }) : l(`ui.tower.leadOnly`), E = () => l(`ui.tower.fromNote`, { back: 5, item: p.item(t.tower.token) }), D = () => [[`crowned-skull`, l(`ui.tower.bossEvery`, { n: 5 })], [`pagoda`, l(`ui.tower.chip.from`)], [`locked-chest`, l(`ui.tower.chip.noDrop`)], [`skull-crossed-bones`, l(`ui.tower.chip.death`)]];
export { v as a, g as c, w as d, _ as f, b as i, S as l, D as n, x as o, E as r, T as s, y as t, C as u };
