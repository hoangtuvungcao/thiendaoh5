// Thiên Kiếp Lục — src/game/ui/builders.v2.js
import { fn as e, gn as t } from "../data/nguyenThan.js";
import { xa as n } from "../data/maps.v3.js";
import { Sl as r, da as i, oi as a, vl as o } from "../core/preloadHelper.v2.js";
var s, c = (e2) => e2.camp ? { k: `msg.objective.camp`, p: { monster: { $: `monster`, id: e2.camp } } } : (s ??= new Map(o.flatMap((e3) => e3.objectives.flatMap((t2, n2) => t2.kind === `reach` ? [[t2.label, { $: `cf`, id: `quest.${e3.id}.objective.${n2}.label` }]] : [])).reverse()), s.get(e2.label) ?? e2.label), l = (e2) => ({ $: `realm`, id: e2 }), u = (e2) => ({ $: `stage`, id: e2 });
function d(n2) {
  let r2 = n2.variant ? { $: `variant`, id: n2.variant } : { $: `element`, id: e(n2) }, i2 = t(n2);
  return i2 ? { k: `msg.root.nameSong`, p: { main: r2, sub: { $: `element`, id: i2 } } } : { k: `msg.root.nameSingle`, p: { main: r2 } };
}
var f = (e2, t2) => e2 === `envoy` || e2 === `master` ? { $: `npc`, id: `${e2}:${t2}` } : { $: `npc`, id: e2 }, p = (e2) => ({ k: `msg.realm.label`, p: { realm: l(e2.realm), layer: e2.layer, stage: u(e2.layer) } }), m = (e2) => ({ k: `msg.realm.short`, p: { realm: l(e2.realm), layer: e2.layer, stage: u(e2.layer) } }), h = (e2) => ({ k: `msg.spot`, p: { map: { $: `map`, id: e2.map }, x: e2.x, y: e2.y } }), g = (e2, t2) => {
  let n2 = r(e2);
  return n2 > 1 ? ` ${Math.min(t2, n2)}/${n2}` : ``;
};
function _(e2, t2, n2, r2, o2) {
  let s2 = g(e2, t2);
  switch (e2.kind) {
    case `talk`:
      return { k: `msg.objective.talk`, p: { npc: f(e2.npc, n2) } };
    case `kill`:
      return { k: `msg.objective.kill`, p: { monster: { $: `monster`, id: a(e2.monster, n2, o2) }, progress: s2 } };
    case `killAny`:
      return { k: `msg.objective.killAny`, p: { progress: s2 } };
    case `killMap`:
      return { k: `msg.objective.killMap`, p: { map: { $: `map`, id: e2.map }, progress: s2 } };
    case `killElite`:
      return e2.realm ? { k: `msg.objective.killEliteRealm`, p: { realm: l(e2.realm), progress: s2 } } : { k: `msg.objective.killElite`, p: { progress: s2 } };
    case `killBoss`: {
      if (!e2.songEl) return { k: `msg.objective.killBoss`, p: { progress: s2 } };
      if (!r2) return { k: `msg.objective.killBossSongPick`, p: { progress: `` } };
      let [t3, n3] = i(r2);
      return { k: `msg.objective.killBossSong`, p: { a: { $: `element`, id: t3 }, b: { $: `element`, id: n3 }, progress: s2 } };
    }
    case `collect`:
      return { k: `msg.objective.collect`, p: { item: { $: `item`, id: e2.item }, progress: s2 } };
    case `reach`:
      return { k: `msg.objective.reach`, p: { where: c(e2) } };
    case `skill`:
      return { k: `msg.objective.skill` };
    case `cast`:
      return { k: `msg.objective.cast`, p: { progress: s2 } };
    case `equip`:
      return { k: `msg.objective.equip` };
    case `attr`:
      return { k: `msg.objective.attr` };
    case `tamPhap`:
      return { k: `msg.objective.tamPhap` };
    case `realm`:
      return { k: `msg.objective.realm`, p: { realm: l(e2.realm) } };
    case `tower`:
      return { k: `msg.objective.tower`, p: { floor: e2.count, progress: s2 } };
    case `war`:
      return { k: `msg.objective.war`, p: { progress: s2 } };
    case `jadePlus`:
      return { k: `msg.objective.jadePlus`, p: { plus: e2.count, progress: s2 } };
    case `gv`:
      return { k: e2.act === `plant` ? `msg.objective.gvPlant` : e2.act === `harvest` ? `msg.objective.gvHarvest` : `msg.objective.gvBrew`, p: { progress: s2 } };
    case `dv`:
      return e2.act === `pick` ? { k: `msg.objective.dvPick` } : e2.act === `up` ? { k: `msg.objective.dvUp`, p: { lv: e2.count, progress: s2 } } : { k: `msg.objective.dvCast`, p: { progress: s2 } };
    case `vault`:
      return { k: `msg.objective.vault`, p: { vault: { $: `vault`, id: e2.vault }, progress: s2 } };
    case `lk`:
      return { k: `msg.objective.lk`, p: { progress: s2 } };
    case `act`:
      return { k: `msg.objective.act.${e2.key}`, p: { progress: s2 } };
    case `tt`:
      return { k: `msg.objective.tt`, p: { progress: s2 } };
  }
}
function v(e2) {
  let t2 = new Date(e2 + n()), r2 = (e3) => String(e3).padStart(2, `0`);
  return { y: t2.getUTCFullYear(), mo: t2.getUTCMonth() + 1, d: t2.getUTCDate(), time: `${r2(t2.getUTCHours())}:${r2(t2.getUTCMinutes())}` };
}
var y = (e2) => ({ k: `msg.date.dateTime`, p: v(e2) }), b = (e2) => {
  let { d: t2, mo: n2 } = v(e2);
  return { k: `msg.date.dayMonth`, p: { d: t2, mo: n2 } };
}, x = 2592e7;
function S(e2, t2, n2 = Date.now()) {
  return e2 > n2 + x ? t2 ? { k: `msg.auth.bannedForeverReason`, p: { reason: t2 } } : { k: `msg.auth.bannedForever` } : t2 ? { k: `msg.auth.bannedReason`, p: { until: y(e2), reason: t2 } } : { k: `msg.auth.banned`, p: { until: y(e2) } };
}
export { p as a, h as c, _ as i, y as n, m as o, b as r, d as s, S as t };
