// Thiên Kiếp Lục — src/game/core/playerActs.js
import "./client.js";
import { u as e } from "./toastNoticeStore.js";
import { _n as t, an as n, t as r } from "../data/maps.js";
import { Oa as i } from "../data/tongVan.js";
import { ft as a } from "../data/traits.js";
import { a as o } from "../ui/builders.js";
import { r as s, t as c } from "../data/mentor.js";
import { r as l } from "../data/spar.js";
import { _ as u } from "./i18nTranslator.js";
import { l as d, r as f, t as p } from "./gameSessionStore.js";
import { a as m, i as h } from "./phaserSceneBridge.js";
import { i as g, r as _, y as v } from "../hud/social.js";
import { d as y, f as b } from "./windowManagerStore.js";
import { j as x, l as S } from "../hud/BossDamageRankingHud.js";
import { a as C, n as w } from "../data/shared.js";
import { Oo as T, Z as E, g as D, o as O, qo as k, v as A, y as j } from "../network/net.js";
import { a as M } from "../ui/itemAndSkillTooltipBuilder.js";
import { m as N, s as P } from "./friends.js";
import { w as F } from "./userSettingsStore.js";
function I(e2) {
  let t2 = b.playerMenu?.name;
  b.playerMenu = null, t2 && e2(t2);
}
function L(e2) {
  if (e2 === f.name) return f.sect ? { sect: f.sect, gender: f.appearance?.gender, realm: f.realm ?? 0, layer: f.layer ?? 1, guild: v.guild?.name } : null;
  let t2 = v.party?.members.find((t3) => t3.name === e2), n2 = v.friends?.find((t3) => t3.name === e2), r2 = v.guild?.members.find((t3) => t3.name === e2), i2 = v.enemies?.find((t3) => t3.name === e2), a2 = m.near.find((t3) => t3.name === e2), o2 = h.target?.kind === `player` && h.target.name === e2 ? h.target : null, s2 = v.peek?.name === e2 ? v.peek : v.inspect?.name === e2 ? v.inspect : null, c2 = t2?.sect ?? n2?.sect ?? r2?.sect ?? i2?.sect ?? a2?.sect ?? o2?.sect ?? s2?.sect;
  if (!c2) return null;
  let l2 = a2?.look?.split(`|`)[0];
  return { sect: c2, gender: t2?.gender ?? n2?.gender ?? r2?.gender ?? i2?.gender ?? o2?.gender ?? (l2 === `nu` || l2 === `nam` ? l2 : void 0) ?? s2?.appearance?.gender, realm: t2?.realm ?? n2?.realm ?? r2?.realm ?? i2?.realm ?? a2?.realm ?? o2?.realm ?? s2?.realm ?? 0, layer: t2?.layer ?? n2?.layer ?? r2?.layer ?? i2?.layer ?? a2?.layer ?? o2?.layer ?? s2?.layer ?? 1, guild: r2 ? v.guild?.name : o2?.guild ?? (s2?.guild || void 0) };
}
var R = (e2) => v.peek?.name === e2 ? v.peek : v.inspect?.name === e2 ? v.inspect : null, z = (e2) => e2 === f.name ? f.power ?? 0 : R(e2)?.power ?? 0;
function B(d2) {
  let h2 = d2 === f.name, b2 = !h2 && !!v.party?.members.some((e2) => e2.name === d2), L2 = v.party?.leader === f.name, R2 = [{ icon: `magnifying-glass`, label: u(`ui.pmenu.view`), main: true, run: () => I(M) }];
  if (h2) return { tiles: R2, rows: [] };
  let z2 = [...v.friends ?? [], ...v.enemies ?? [], ...v.bounties ?? []].find((e2) => e2.name === d2 && P(e2));
  z2 && R2.push({ icon: `compass`, label: u(`ui.enemy.goThere`), run: () => I(() => N(z2)) }), R2.push({ icon: `chat-bubble`, label: u(`ui.pmenu.whisper`), run: () => I(E) }), b2 || R2.push({ icon: `three-friends`, label: u(`ui.pmenu.partyShort`), run: () => I((e2) => O(`partyInvite`, { name: e2 })) }), g(d2) || R2.push({ icon: `heart-plus`, label: u(`ui.pmenu.friend`), run: () => I((e2) => O(`friendAdd`, { name: e2 })) });
  let B2 = [], V2 = r[p.mapId];
  if (!p.instance && V2 && !V2.war && !V2.contest && !S() && !V2.duel) {
    let e2 = m.near.find((e3) => e3.name === d2), n2 = x.msg ? u(`msg.spar.busySelf`) : C(f) < l ? u(`msg.spar.realmGate`, { realm: o(t(l)) }) : e2 ? e2.d > 6 ? u(`msg.spar.tooFar`, { name: d2, range: 6 }) : void 0 : u(`msg.spar.notNear`, { name: d2 });
    B2.push({ icon: `crossed-swords`, label: u(`ui.pmenu.spar`), why: n2, long: !!n2, run: () => I((e3) => O(`sparAsk`, { name: e3 })) });
  }
  if (A.open) {
    let t2 = m.near.find((e2) => e2.name === d2), n2 = k.tradeLock, r2 = n2 === `geo` ? j(`geo`) : C(f) < a ? u(`ui.unlock.level`, { name: u(`ui.pmenu.trade`), level: w(a) }) : t2 ? t2.d > 12 ? u(`msg.trade.tooFar`, { name: d2 }) : void 0 : u(`msg.trade.notNear`), i2 = n2 === `gamota` ? `gamota` : !n2 && D() === `vip` ? `vip` : void 0;
    B2.push({ icon: `swap-bag`, label: u(`ui.pmenu.trade`), why: r2, long: !!r2 || !!i2, ...i2 && !r2 ? { note: i2 === `gamota` ? u(`ui.pmenu.tradeGamota`) : u(`ui.pmenu.tradeVip`, { n: A.vip }) } : {}, run: () => I((t3) => {
      if (i2 === `gamota`) {
        e(j(`gamota`), `info`), F(`account`), y(`settings`, true);
        return;
      }
      if (i2 === `vip`) {
        e(j(`vip`), `info`), y(`topup`, true);
        return;
      }
      O(`tradeAsk`, { name: t3 });
    }) });
  }
  v.party || B2.push({ icon: `hand`, label: u(`ui.party.ask`), run: () => I((e2) => O(`partyAsk`, { name: e2 })) }), b2 && L2 && (B2.push({ icon: `crown`, label: u(`ui.party.makeLeadShort`, { name: d2 }), long: true, run: () => I((e2) => O(`partyLead`, { name: e2 })) }), B2.push({ icon: `exit-door`, label: u(`ui.party.kickShort`, { name: d2 }), danger: true, long: true, sure: true, run: () => I((e2) => O(`partyKick`, { name: e2 })) })), v.guild && i.invite(v.guild.me.rank) && B2.push({ icon: `pagoda`, label: u(`ui.target.guild`), run: () => I((e2) => O(`guildInvite`, { name: e2 })) });
  let H2 = v.friends?.find((e2) => e2.name === d2);
  if (H2 && !H2.mentor && H2.online && !v.friends?.some((e2) => e2.mentor === `master`)) {
    let e2 = C(f), t2 = n(H2.realm, H2.layer), [r2, i2] = e2 >= t2 ? [e2, t2] : [t2, e2];
    r2 >= c && i2 >= 10 && i2 <= s && r2 - i2 >= 9 && B2.push({ icon: `open-book`, label: u(e2 > t2 ? `ui.pmenu.mentorTake` : `ui.pmenu.mentorAsk`), run: () => I((e3) => O(`mentorAsk`, { name: e3 })) });
  }
  return T() && f.gv && (g(d2) || _(d2) || v.guild?.members.some((e2) => e2.name === d2)) && B2.push({ icon: `gia-vien`, label: u(`ui.pmenu.gvVisit`), run: () => I((e2) => O(`gvVisit`, { name: e2 })) }), B2.push({ icon: `scroll-quill`, label: u(`ui.pmenu.copy`), run: () => I((e2) => void navigator.clipboard?.writeText(e2).catch(() => {
  })) }), g(d2) && B2.push({ icon: `cross-mark`, label: u(`ui.pmenu.unfriend`), danger: true, sure: true, run: () => I((e2) => O(`friendRemove`, { name: e2 })) }), _(d2) && B2.push({ icon: `cross-mark`, label: u(`ui.pmenu.enemyRemove`), danger: true, run: () => I((e2) => O(`enemyRemove`, { name: e2 })) }), { tiles: [...R2, ...B2.filter((e2) => !e2.long)], rows: B2.filter((e2) => e2.long) };
}
function V(e2) {
  let { tiles: t2, rows: n2 } = B(e2), [r2, ...i2] = [...t2, ...n2], a2 = i2.filter((e3) => !e3.danger && !e3.why && !e3.long && !e3.sure).slice(0, 3), o2 = i2.filter((e3) => !a2.includes(e3));
  return { view: r2, main: a2, rest: [...o2.filter((e3) => !e3.danger), ...o2.filter((e3) => e3.danger)] };
}
function H(e2) {
  return e2 === f.name ? null : R(e2)?.partner?.name === f.name ? `partner` : v.party?.members.some((t2) => t2.name === e2) ? `mate` : g(e2) ? `friend` : v.guild?.members.some((t2) => t2.name === e2) ? `guild` : _(e2) ? `enemy` : null;
}
var U = d(() => ({ armed: null, reporting: false, lost: false, reason: `abuse`, note: `` })), W;
function G(e2) {
  if (!e2.sure) return e2.run();
  if (clearTimeout(W), U.armed !== e2.label) {
    U.armed = e2.label, W = setTimeout(() => U.armed = null, 3e3);
    return;
  }
  U.armed = null, e2.run();
}
var K = (e2) => U.armed === e2.label ? u(`ui.pmenu.sure`) : e2.label;
function q() {
  U.reporting = false, U.lost = false, U.note = ``;
}
var J = () => I((e2) => O(`report`, { name: e2, reason: U.reason, ...U.note.trim() ? { note: U.note.trim() } : {} }));
export { H as a, G as c, z as i, R as l, V as n, J as o, K as r, q as s, U as t, L as u };
