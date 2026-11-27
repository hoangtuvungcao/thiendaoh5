// Thiên Kiếp Lục — src/game/engine/puppets.kd.js
import { st as e } from "../data/contentRef.kd.js";
import { c as t, o as n } from "../data/nguThi.kd.js";
var r = [[-40, 16], [-40, -24], [38, 14], [62, -20]], i = { ho: `run`, hac: `glide`, giap: `stomp`, ngu: `stomp`, thiBan: `hop`, thiNo: `hop`, thiVuong: `hop` }, a = (t2) => e[t2].sect === `nguThi`, o = (t2) => (t2 ? t2.split(`,`) : []).map((t3) => {
  let [n2 = ``, r2 = `10`] = t3.split(`:`), [i2 = ``, a2] = n2.split(`#`), o2 = i2.slice(0, -1);
  return { kind: o2, tier: Number(i2.slice(-1)) || 1, hp: Math.max(0, Math.min(1, Number(r2) / 10)), id: a2 ? Number(a2) : e[o2]?.slot ?? 0 };
}).filter((t3) => !!e[t3.kind]), s = (e2, r2, i2) => `${o(e2).filter((e3) => e3.kind === `thiNo`).length}/${t(r2?.[n.duongThi] ?? 0, i2)}`;
export { s as a, o as i, i as n, a as r, r as t };
