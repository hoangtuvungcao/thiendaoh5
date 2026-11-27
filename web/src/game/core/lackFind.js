// Thiên Kiếp Lục — src/game/core/lackFind.js
import { Qs as e } from "../data/maps.kd.js";
import { _ as t, v as n } from "./t.kd.js";
import { c as r } from "./session.js";
import "../data/shared.kd.js";
import { et as i, r as a } from "../ui/node.kd.js";
import { M as o, N as s } from "../ui/pop.kd.js";
import { t as c } from "../ui/controls.kd.js";
import { Gt as l } from "../ui/window.kd.js";
import { ai as u, ni as d } from "../data/item.kd.js";
import { t as f } from "../data/money.kd.js";
import { q as p } from "./common.kd2.js";
var m = (t2, n2, i2) => {
  let a2 = u(t2), o2 = a2?.free;
  return { name: { $: `item`, id: t2 }, icon: e[t2]?.icon ?? `question-mark`, src: a2?.sources ?? [], ...o2 ? { take: o2 } : {}, ways: o2 ? () => d(a2?.gift) : (e2, a3) => n2 ? n2(a3) : p(e2, a3, { item: t2, have: r(t2), need: i2 }) };
}, h = (e2) => e2.take ? t(`ui.r3lc.take`, { n: e2.take, item: e2.name }) : t(`ui.lack.find`, { item: e2.name }), g = (e2, t2) => m(e2, t2), _ = (e2, n2) => ({ name: t(`ui.money.linhThach`), icon: f.linhThach, ways: (t2, r2) => p(t2, r2, { cur: `linhThach`, have: e2, need: n2 }), src: [t(`ui.why.ltHunt`), t(`ui.why.ltDaily`), t(`ui.why.ltSell`)] }), v = (e2) => {
  let t2 = e2.find((e3) => e3.have < e3.need);
  return t2 ? t2.cur ? _(t2.have, t2.need) : m(t2.item, void 0, t2.need) : null;
}, y = { h: [60, 45], minW: [354, 291], px: [30, 17], ic: [36, 27], src: [19.5, 12.3], gap: [12, 6], pad: [16, 16] };
function b(e2, t2, r2, u2, d2) {
  let f2 = d2.phone ?? n.narrow ? 1 : 0, p2 = (e3) => d2.len(t2, e3[f2]), m2 = (e3) => d2.lit(t2, e3[f2]), g2 = e2.add(new a(t2, { dir: `col`, align: `stretch`, gap: p2(y.gap) })), _2 = g2.add(new a(t2, { dir: `row`, justify: `center` })).add(new c(t2, {}, { variant: `gold`, size: `lg`, icon: u2.icon, text: h(u2), offLive: true, dims: { h: p2(d2.h ?? y.h), minW: p2(d2.minW ?? y.minW), pad: [0, p2(y.pad)], gap: p2([10, 10]) }, px: m2(d2.px ?? y.px) }, () => u2.ways(r2, _2)));
  if (_2.icon.lay.w = _2.icon.lay.h = p2(d2.ic ?? y.ic), u2.src.length) {
    let e3 = m2(d2.src ?? y.src), n2 = { px: e3, weight: 600, color: i.sub }, r3 = p2(d2.minW ?? y.minW) + p2(y.pad) * 2, c2 = u2.src.map((e4) => l(e4).split(` · `)[0]), f3 = new o(t2, {}, n2, 1.25, 0, c2.slice(0, 2).join(` · `));
    c2.length > 1 && f3.boxW / f3.k > r3 && (f3.text = c2[0]), s(f3, e3, r3, 0.8), g2.add(new a(t2, { dir: `row`, justify: `center` })).add(f3);
  }
  return _2;
}
function x(e2, t2, n2, r2) {
  let i2 = new c(e2, {}, { size: r2, variant: `gold`, icon: n2.icon, text: h(n2) }, () => n2.ways(t2, i2));
  return i2;
}
export { v as a, b as i, _ as n, x as r, g as t };
