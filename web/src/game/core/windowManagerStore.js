// Thiên Kiếp Lục — src/game/core/windowManagerStore.js
import { $ as e, V as t, at as n } from "./client.js";
import { v as r } from "../network/track.js";
import { l as i, o as a, s as o } from "./gameSessionStore.js";
var s = (e2, t2) => () => ({ kind: `text`, text: e2, title: t2 }), c = e({ content: null, x: 0, y: 0, pinned: false, src: null }), l = `button, a, input, select, textarea, [role="button"], [role="tab"], [role="menuitem"]`, u = {}, d = () => u.unpin?.();
function f(e2, t2, n2, r2) {
  u.unpin?.(), typeof e2 == `function` && (e2 = e2()), c.x = t2, c.y = n2, c.content = e2, c.pinned = true, c.src = r2 ?? null;
  let i2 = false, a2 = (e3) => {
    if (!i2 && !(e3 instanceof PointerEvent && e3.target?.closest?.(`[data-tip-pinned]`))) {
      if (e3 instanceof KeyboardEvent) {
        if (e3.key !== `Escape`) return;
        e3.stopPropagation();
      }
      o2();
    }
  }, o2 = () => {
    i2 || (i2 = true, u.unpin === o2 && (u.unpin = void 0), c.pinned = false, c.content = null, c.src = null, removeEventListener(`pointerdown`, a2, { capture: true }), removeEventListener(`keydown`, a2, { capture: true }));
  };
  u.unpin = o2, setTimeout(() => {
    i2 || (addEventListener(`pointerdown`, a2, { capture: true }), addEventListener(`keydown`, a2, { capture: true }));
  }, 0);
}
typeof document < `u` && document.addEventListener(`click`, (e2) => {
  if (e2.pointerType !== `touch` && e2.pointerType !== `pen`) return;
  let t2 = e2.target?.closest?.(`[title]`);
  if (!t2 || t2.closest(`${l}, [data-tip-host], [data-tip-pinned]`)) return;
  let n2 = t2.getAttribute(`title`);
  if (!n2) return;
  let r2 = t2.getBoundingClientRect();
  f(s(n2)(), r2.right, r2.top, r2);
}, { capture: true });
var p = i(() => ({ windows: { character: false, skills: false, inventory: false, quests: false, map: false, settings: false, bosses: false, market: false, mail: false, guild: false, inspect: false, rank: false, friends: false, welfare: false, treasure: false, topup: false, activity: false, events: false, companion: false, arena: false, codex: false, sword: false, tuLuyen: false, avatar: false, guildEvents: false, race: false, kyDuyen: false, thiDau: false, giaVien: false, kyNgo: false, menhLuan: false, thuCu: false, soDuyen: false, jade: false, trade: false }, zTop: 10, z: {}, npc: null, dialog: null, target: null, hint: ``, playerMenu: null, connection: `ok`, connectionMsg: ``, mapTitle: null, storyWaiting: false, activityTab: null, activityLfgGoal: null, vaultAim: null, tinhVucTab: null, rootSub: null, bossesTab: null, guildTab: null, guildEventsTab: null, swordTab: ``, codexTab: ``, mlTab: ``, kyNgoTab: null, charTab: null, tongVanView: `main`, raceTab: null, raceSel: null, raceFrom: null, rankTab: null, tuLuyenTab: null, skillPick: null, skillTab: null, autoPath: ``, autoMap: null }));
a(() => d()), o(() => {
  c.content = null, c.pinned = false, c.src = null;
});
function m(e2, t2) {
  e2 && (p.playerMenu = { name: e2, x: t2.clientX, y: t2.clientY });
}
function h(e2) {
  p.guildEventsTab = e2, S(`guildEvents`, true);
}
function g(e2) {
  p.kyNgoTab = e2, p.charTab = `kyNgo`, S(`character`, true);
}
function _(e2) {
  p.tuLuyenTab = e2, S(`tuLuyen`, true);
}
function v() {
  p.skillTab = `tamPhap`, S(`skills`, true);
}
function y(e2) {
  p.rankTab = e2, S(`rank`, true);
}
var b = n(() => !!p.npc || Object.values(p.windows).some(Boolean)), x = () => t(b);
function S(e2, t2 = !p.windows[e2]) {
  p.windows[e2] !== t2 && r.sfx(t2 ? `open` : `close`), p.windows[e2] = t2, c.pinned || (c.content = null), t2 && C(e2);
}
function C(e2) {
  if (!(p.z[e2] && p.z[e2] === p.zTop) && (p.z[e2] = ++p.zTop, p.zTop > 280)) {
    let e3 = Object.keys(p.z).sort((e4, t2) => (p.z[e4] ?? 0) - (p.z[t2] ?? 0));
    e3.forEach((e4, t2) => p.z[e4] = t2 + 1), p.zTop = e3.length;
  }
}
var w = /* @__PURE__ */ new Map();
function T(e2, t2) {
  return w.set(e2, t2), () => {
    w.get(e2) === t2 && w.delete(e2);
  };
}
function E() {
  if (p.dialog) return false;
  if (p.npc) return p.npc = null, true;
  if (p.playerMenu) return p.playerMenu = p.playerMenu.sub ? { ...p.playerMenu, sub: void 0 } : null, true;
  let e2 = Object.keys(p.windows).filter((e3) => p.windows[e3]).sort((e3, t2) => (p.z[t2] ?? 0) - (p.z[e3] ?? 0))[0];
  return e2 ? (w.get(e2)?.() || (p.windows[e2] = false), true) : false;
}
export { h as a, y as c, S as d, p as f, C as i, v as l, T as n, g as o, c as p, E as r, m as s, x as t, _ as u };
