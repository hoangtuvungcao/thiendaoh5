// Thiên Kiếp Lục — src/game/ui/refText.kd.js
import { c as e, o as t, s as n, u as r } from "../core/types.kd.js";
var i = `msg.list.sep`, a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
function s(e2, t2) {
  let n2 = a.get(e2);
  return n2 || (n2 = new Intl.NumberFormat(e2), a.set(e2, n2)), n2.format(t2);
}
var c = /* @__PURE__ */ new Map();
function l(e2, t2) {
  if (Math.abs(t2) < 1e5) return String(t2);
  let n2 = c.get(e2);
  if (n2 || (n2 = new Intl.NumberFormat(e2, e2 === `vi` ? { maximumFractionDigits: 2, useGrouping: false } : { notation: `compact`, maximumFractionDigits: 2 }), c.set(e2, n2)), e2 !== `vi`) return n2.format(t2).replace(/\s/g, ` `);
  let r2 = Math.round(t2 / 100) / 100;
  return Math.abs(r2) < 1e4 ? `${n2.format(r2)} vạn` : `${n2.format(t2 / 1e8)} ức`;
}
var u = (e2) => String(e2);
function d(e2, t2) {
  let n2 = `${e2}:sign`, r2 = a.get(n2);
  return r2 || (r2 = new Intl.NumberFormat(e2, { signDisplay: `exceptZero` }), a.set(n2, r2)), r2.format(t2);
}
function f(e2, t2) {
  let n2 = t2 !== 0 && Math.abs(t2) < 1, r2 = `${e2}:pct${n2 ? `:tiny` : ``}`, i2 = a.get(r2);
  return i2 || (i2 = new Intl.NumberFormat(e2, n2 ? { maximumSignificantDigits: 2 } : { maximumFractionDigits: 1 }), a.set(r2, i2)), `${i2.format(t2)}%`;
}
function p(i2, a2) {
  return typeof i2 == `number` ? u(i2) : t(i2) ? s(a2.locale, i2.$num) : n(i2) ? a2.renderNested ? a2.renderNested(i2) : `[[${i2.k}]]` : e(i2) ? i2.$list.map((e2) => p(e2, a2)).join(p({ k: i2.sep ?? `msg.list.sep` }, a2)) : r(i2) ? a2.resolveRef(i2) : i2;
}
function m(e2, t2, n2, r2) {
  if (r2 !== void 0) {
    let i2 = o.get(t2);
    i2 || (i2 = new Intl.PluralRules(t2), o.set(t2, i2));
    let a2 = e2[`${n2}_${i2.select(r2)}`] ?? e2[`${n2}_other`];
    if (a2 !== void 0) return a2;
  }
  return e2[n2];
}
function h(e2, t2, n2, r2) {
  if (!r2) return e2;
  let i2 = ``, a2 = 0;
  for (; ; ) {
    let o2 = e2.indexOf(`{`, a2);
    if (o2 < 0) {
      i2 += e2.slice(a2);
      break;
    }
    let s2 = e2.indexOf(`}`, o2 + 1);
    if (s2 < 0) {
      i2 += e2.slice(a2);
      break;
    }
    i2 += e2.slice(a2, o2);
    let c2 = e2.slice(o2 + 1, s2), l2 = r2[c2];
    l2 === void 0 ? (t2.onProblem?.({ kind: `missing-param`, key: n2, param: c2 }), i2 += e2.slice(o2, s2 + 1)) : i2 += p(l2, t2), a2 = s2 + 1;
  }
  return i2;
}
function g(e2, t2, n2, r2, i2) {
  let a2 = m(e2, t2.locale, n2, i2);
  if (a2 === void 0) {
    t2.onProblem?.({ kind: `missing-key`, key: n2 });
    return;
  }
  return h(a2, t2, n2, r2);
}
function _(e2, t2, n2, r2, i2, a2) {
  let o2 = g(e2, n2, r2, i2, a2);
  if (o2 !== void 0) return o2;
  if (e2 !== t2) {
    let e3 = g(t2, { ...n2, locale: `vi` }, r2, i2, a2);
    if (e3 !== void 0) return e3;
  }
  return `[[${r2}]]`;
}
var v = (e2) => e2 === `name` ? `ui.gact.siegeName` : e2 === `lord` ? `ui.sword.src.lord` : e2 === `guard` ? `ui.siege.guardName` : /^(tier\.[0-2]|gate\.\w+)$/.test(e2) ? `ui.siege.${e2}` : ``;
function y(e2, t2) {
  let n2 = String(t2.id);
  if (t2.$ === `realm`) return e2[`ui.realm.${n2}`];
  if (t2.$ === `tvTier`) return e2[`ui.tongVan.tier.${n2}`];
  if (t2.$ === `thQ`) return e2[`ui.th.q.${n2}`];
  if (t2.$ === `siege`) return e2[v(n2)];
  if (t2.$ === `contest`) return e2[`ui.contest.name.${n2}`];
  if (t2.$ === `petEvo`) return e2[`content.pet.${n2}.evoName`];
  if (t2.$ === `say`) return e2[`content.${n2}.say`];
  if (t2.$ === `cf`) return e2[`content.${n2}`];
  if (t2.$ === `artskill` || t2.$ === `faction` || t2.$ === `shop` || t2.$ === `liveops`) return e2[`content.${t2.$}.${n2}.name`];
  let r2 = e2[`ui.${t2.$}.${n2}`];
  if (r2 !== void 0) return r2;
  let i2 = e2[t2.$ === `npc` && n2.startsWith(`envoy:`) ? `content.sect.${n2.slice(6)}.envoy.name` : t2.$ === `npc` && n2.startsWith(`master:`) ? `content.npc.master_${n2.slice(7)}.name` : `content.${t2.$}.${n2}.name`];
  if (i2 !== void 0 || t2.$ !== `item`) return i2;
  let a2 = /^set_([a-zA-Z0-9]+)_(wrist|ring)(?:_\d+)?$/.exec(n2);
  if (!a2) return;
  let o2 = e2[`ui.slot.${a2[2]}`], s2 = e2[`content.set.${a2[1]}.name`];
  return o2 && s2 ? `${o2} · ${s2}` : void 0;
}
var b = (e2) => !e2.startsWith(`content.`) || /\.(name|evoName|say|chapter|home|weapon|title|label)$/.test(e2);
export { s as a, h as c, p as d, g as f, l as i, m as l, y as n, f as o, _ as p, i as r, d as s, b as t, u };
