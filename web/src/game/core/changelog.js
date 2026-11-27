// Thiên Kiếp Lục — src/game/core/changelog.js
const __vite__mapDeps = () => [];
import { $ as e } from "./client.js";
import { t } from "./preloadHelper.v3.js";
import { S as n, u as r } from "./i18nTranslator.js";
var i = `tkl_changelogSeen`, a = e({ open: false, seen: (() => {
  try {
    return localStorage.getItem(i) ?? ``;
  } catch {
    return ``;
  }
})(), at: ``, latest: `` }), o = [], s = () => o, c = null, l = () => c ??= t(() => import("../shared/changelog.js").then((e2) => (o = e2.CHANGELOG, a.latest = o[0]?.date ?? ``, o)), []), u = () => void l().then((e2) => {
  a.at = a.seen || (e2[1]?.date ?? ``), a.open = true;
}), d = () => a.latest > a.seen, f = (e2) => e2 > a.at;
function p() {
  a.open = false, a.seen = o[0]?.date ?? a.seen;
  try {
    localStorage.setItem(i, a.seen);
  } catch {
  }
}
var m = () => Object.fromEntries([o[0]?.date ?? ``, ...o.filter((e2) => f(e2.date)).map((e2) => e2.date)].map((e2) => [e2, true])), h = (e2) => (n.locale === `vi` ? e2.vi : e2.en).map(r);
function g(e2) {
  let t2 = /^(.{3,44}?)(?::\s| — )/.exec(e2);
  if (t2) return [t2[1], e2.slice(t2[0].length)];
  if (e2.length <= 64) return [e2, ``];
  let n2 = /^(.{12,64}?)(?=\s\(|[,;]\s)/.exec(e2);
  if (n2) return [n2[1], e2.slice(n2[1].length).replace(/^[,;]?\s*/, ``)];
  let r2 = e2.lastIndexOf(` `, 60);
  return [`${e2.slice(0, r2)}…`, e2.slice(r2 + 1)];
}
var _ = (e2) => {
  let [t2, n2, r2] = e2.split(`-`);
  return t2 === String((/* @__PURE__ */ new Date()).getFullYear()) ? `${r2}/${n2}` : `${r2}/${n2}/${t2}`;
};
export { s as a, f as c, u as d, g as i, l, a as n, p as o, _ as r, h as s, d as t, m as u };
