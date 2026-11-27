// Thiên Kiếp Lục — src/game/data/mainAndSideQuestsCatalog.js
import { Ia as e, Tt as t, Ut as n } from "./maps.js";
import { Tl as r, di as i, hi as a, kl as o, pi as s, wl as c } from "./tinhVuc.js";
import { Vn as l, Yn as u } from "./activityDrops.js";
import { o as d } from "./artIndex.js";
import { _ as f, v as p } from "../core/i18nTranslator.js";
import { r as m, u as h } from "../core/gameSessionStore.js";
import { f as g } from "../core/windowManagerStore.js";
import { nt as _ } from "../hud/BossDamageRankingHud.js";
import { t as v } from "./vietnameseDisplayNames.js";
import { a as y } from "./shared.js";
import { go as b, gt as x, o as S, ot as C, pt as w, st as T } from "../network/net.js";
import "../core/assets.js";
import { Vn as E } from "./itemsAndEquipmentCatalog.js";
var D = () => m.sect, O = () => ({ name: m.name ?? ``, sect: D(), gender: m.appearance?.gender ?? `nam` }), k = () => Object.keys(m.quests?.active ?? {}).map((e2) => c[e2]).filter((e2) => !!e2), A = (e2) => [[f(`ui.quest.main`), e2.filter((e3) => e3.type === `main`)], [f(`ui.quest.side`), e2.filter((e3) => e3.type === `side`)], [f(`ui.quest.dailyWeekly`), e2.filter((e3) => e3.type === `daily` || e3.type === `weekly`)]], j = () => m.quests ? r.filter((e2) => !i(e2) && a(e2, { quests: m.quests, realm: m.realm ?? 0, layer: m.layer ?? 1, tuVi: 0 }) === `available`) : [], M = (e2) => m.quests?.active[e2.id] ?? [], N = (e2) => !!e2 && !!m.quests?.active[e2.id], P = (e2) => s(e2, M(e2)), F = (e2, t2) => (e2 ? c[e2] : void 0) ?? t2[0];
function I(e2) {
  let t2 = M(e2);
  return e2.objectives.findIndex((e3, n2) => (t2[n2] ?? 0) < o(e3));
}
function L(e2) {
  if (!e2) return { label: f(`ui.quest.autoPath`), icon: `compass` };
  if (P(e2)) return { label: f(`ui.quest.goTurnIn`), icon: `flag-objective` };
  let t2 = e2.objectives[I(e2)];
  if (t2?.kind === `equip`) return { label: f(`ui.quest.step.equip`), icon: `knapsack` };
  if (t2?.kind === `skill`) return { label: f(`ui.quest.step.skill`), icon: `spell-book` };
  if (t2?.kind === `realm`) return { label: f(`ui.quest.step.realm`), icon: `lightning-helix` };
  let n2 = t2?.kind === `dv` ? [`ui.tl.tab.daoVuc`, `dao-vuc`] : t2?.kind === `lk` ? [`ui.tl.tab.loiKiep`, `loi-kiep`] : t2?.kind === `tt` ? [`ui.tl.tab.tinhTu`, `tinh-tu-do`] : t2?.kind === `gv` && t2.act === `brew` ? [`ui.gv.tab.danPhong`, `lo-dan`] : null;
  return n2 ? { label: f(`ui.codex.openWin`, { name: f(n2[0]) }), icon: n2[1] } : { label: f(`ui.quest.autoPath`), icon: `compass` };
}
var R = (e2) => v.questChapter(e2.id) ?? (e2.type === `side` ? f(`ui.quest.side`) : e2.type === `weekly` ? f(`ui.quest.weekly`) : f(`ui.quest.daily`));
function z(e2) {
  let t2 = e2 ? x(e2.id)?.map : void 0;
  return t2 && d(`map/${t2}`) ? `map/${t2}` : `art/sect-${D()}`;
}
var B = () => {
  p.touch && (g.windows.quests = false);
}, V = (e2) => {
  C(e2), B();
}, H = (e2, t2 = true) => {
  T(w({ kind: `talk`, npc: e2.giver })), t2 && B();
}, U = (e2, t2) => e2.run(() => S(`questAbandon`, { id: t2 }), { until: () => !m.quests?.active[t2] });
function W() {
  let r2 = y(m);
  if (b() || r2 < 15) return null;
  let i2 = u(m, e(h())), a2 = i2?.step ?? 0, s2 = i2?.task, c2 = s2 ? i2.q : 0;
  return a2 >= 10 ? null : { step: a2, q: c2, task: s2, prog: i2?.prog ?? 0, need: s2 ? o(s2) : 0, to: s2 ? w(s2) : null, tv: n(Math.min(s2 ? i2.lv : r2, r2), t.thuongHoi.step * l[c2].k) };
}
var G = (e2) => e2.task ? f(`ui.th.stepTitle`, { n: e2.step + 1, max: 10, q: f(`ui.th.q.${e2.q}`) }) : f(`ui.th.title`), K = (e2) => e2.task ? `◇ ${E(e2.task, e2.prog)}` : f(`ui.th.offer`, { n: 10 - e2.step }), q = (e2) => e2.task ? { label: f(`ui.quest.autoPath`), icon: `compass` } : { label: f(`ui.th.take`), icon: `scroll-unfurled` }, J = (e2) => [{ icon: `lotus`, label: f(`ui.quest.tuVi`, { n: _(e2.tv) }), cur: { gift: { tuVi: e2.tv }, name: f(`ui.money.tuVi`) } }], Y = (e2) => e2.to && d(`map/${e2.to.map}`) ? `map/${e2.to.map}` : `art/sect-${D()}`;
function X(t2, n2) {
  if (n2.task) {
    T(n2.to), B();
    return;
  }
  t2.run(() => S(`thStart`, {}), { until: () => !!u(m, e(h()))?.task });
}
export { W as C, G as S, X as _, H as a, q as b, R as c, A as d, I as f, L as g, D as h, V as i, O as l, z as m, k as n, N as o, M as p, j as r, F as s, U as t, P as u, K as v, J as x, Y as y };
