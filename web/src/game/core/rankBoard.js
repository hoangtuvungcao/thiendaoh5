// Thiên Kiếp Lục — src/game/core/rankBoard.js
import { t as e } from "../data/maps.js";
import { o as t, s as n } from "./settings.js";
import { _ as r } from "./i18nTranslator.js";
import { r as i, t as a } from "./gameSessionStore.js";
import { t as o, x as s } from "../hud/BossDamageRankingHud.js";
import { t as c } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as l } from "./indexClient.js";
import { n as u } from "../ui/pct.js";
var d = () => {
  n.dmgRank = !n.dmgRank, t();
}, f = 4e3, p = 12e3, m = (e2 = l.sec) => !!o.msg && e2 - o.at < (o.msg.done ? p : f);
function h(e2) {
  let t2 = m() ? o.msg : null;
  if (!t2) return null;
  let n2 = t2.teams ?? null, i2 = (n2 ? n2.top : t2.top.map((e3) => ({ ...e3, n: 1, own: void 0 }))).slice(0, e2 ? 3 : 5), a2 = n2 ? n2.me : t2.me, s2 = n2?.top.find((e3) => e3.own), l2 = t2.no ? r(t2.no === `high` ? `ui.dmg.noHigh` : t2.no === `split` ? `ui.dmg.noSplit` : `ui.dmg.noCapped`) : r(`ui.dmg.need`, { pct: u(t2.need) });
  return { m: t2, team: n2, rows: i2, mine: a2, holder: s2, whyNot: l2, holdMine: !!n2 && !!s2 && n2.top.indexOf(s2) + 1 === n2.me.pos, tail: a2.pos > i2.length, share: (e3) => t2.maxHp > 0 ? Math.min(1, e3 / t2.maxHp) : 0, tip: `${r(`ui.dmg.tip`, { name: c.monster(t2.type) })}${t2.ok ? `` : `
${l2}`}${n2 ? `
${r(`ui.dmg.teamTip`)}` : ``}` };
}
function g(t2) {
  let n2 = e[a.mapId]?.war && s.msg?.phase === `live` && s.msg.top ? s.msg : null;
  if (!n2) return null;
  let r2 = (n2.top ?? []).slice(0, t2 ? 3 : 5), o2 = n2.me?.pos ?? 0, c2 = n2.me && n2.side ? { name: i.name ?? ``, side: n2.side, points: n2.me.points, kills: n2.me.kills } : null;
  return { m: n2, rows: r2, pos: o2, mine: c2, tail: !!c2 && o2 > r2.length };
}
export { g as i, m as n, d as r, h as t };
