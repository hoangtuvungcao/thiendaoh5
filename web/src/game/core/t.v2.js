// Thiên Kiếp Lục — src/game/core/t.v2.js
const __vite__mapDeps = () => [];
import { $ as e } from "./client.js";
import { Ca as t } from "../data/maps.v3.js";
import { H as n, t as r } from "./preloadHelper.v2.js";
import { d as i, f as a, n as o, r as s } from "./types.js";
import { a as ee, f as c, n as l, o as u, s as d } from "../ui/refText.js";
import { o as te, s as f } from "./settings.js";
var p = { vi: () => r(() => import("../i18n/vi.v3.js").then((e2) => e2.VI_CATALOG), []), en: () => r(() => import("../i18n/en.v2.js").then((e2) => e2.EN_CATALOG), []), "zh-Hans": () => r(() => import("../i18n/zhHans.v6.js").then((e2) => e2.ZH_HANS_CATALOG), []), "zh-Hant": () => r(() => import("../i18n/zhHant.v6.js").then((e2) => e2.ZH_HANT_CATALOG), []), ja: () => r(() => import("../i18n/ja.v2.js").then((e2) => e2.JA_CATALOG), []), ko: () => r(() => import("../i18n/ko.js").then((e2) => e2.KO_CATALOG), []), th: () => r(() => import("../i18n/th.v2.js").then((e2) => e2.TH_CATALOG), []), id: () => r(() => import("../i18n/id.v3.js").then((e2) => e2.ID_CATALOG), []) };
function m() {
  return f.locale ? f.locale : a(typeof navigator > `u` ? void 0 : navigator.language);
}
var h = e({ locale: `vi`, catalog: {}, loading: false }), g = false, ne = o.map((e2) => [e2, s[e2], `flag:${n(e2)}`]), _ = /* @__PURE__ */ new Set();
function v(e2) {
  return _.add(e2), () => {
    _.delete(e2);
  };
}
var y = 0;
async function b(e2, t2) {
  let n2 = ++y;
  h.loading = true;
  try {
    let r2 = g && e2 === h.locale ? h.catalog : await p[e2]();
    if (n2 !== y) return;
    h.catalog = r2, h.locale = e2, g = true, t2 && (f.locale = e2, te()), x();
    for (let e3 of _) e3();
  } catch (e3) {
    if (n2 === y) throw e3;
  } finally {
    n2 === y && (h.loading = false);
  }
}
var re = (e2) => b(e2, true);
function x() {
  if (typeof document > `u`) return;
  document.documentElement.lang = h.locale, document.documentElement.dataset.locale = h.locale;
  let e2 = h.catalog[`ui.game.title`];
  e2 && (document.title = e2), typeof window < `u` && window.__applyPageLocale?.(h.locale);
}
async function S() {
  try {
    let e2 = window.__geo ?? fetch(`/api/geo`).then((e3) => e3.ok ? e3.json() : null), t2 = await Promise.race([e2, new Promise((e3) => setTimeout(() => e3(null), 3e3))]);
    return typeof t2?.country == `string` ? t2.country : null;
  } catch {
    return null;
  }
}
async function C() {
  let e2 = y, t2 = m();
  if (!f.locale) {
    let e3 = await S(), n2 = a(typeof navigator > `u` ? void 0 : navigator.language);
    t2 = i(e3) ?? n2;
  }
  if (e2 !== y) return g;
  try {
    await b(t2, false);
  } catch {
    g || await b(`vi`, false).catch(() => {
    });
  }
  return g && x(), g;
}
var w = typeof visualViewport > `u` ? null : visualViewport, T = typeof navigator > `u` ? null : navigator.virtualKeyboard ?? null, E = () => ({ w: innerWidth, h: innerHeight, vv: Math.min(w?.height ?? innerHeight, innerHeight - (T?.boundingRect.height ?? 0)) }), D = typeof innerWidth == `number` ? E() : { w: 1280, h: 800, vv: 800 }, O = e({ ...D, max: D.h }), k = typeof matchMedia > `u` ? null : matchMedia(`(pointer: coarse)`);
function A() {
  let e2 = E(), t2 = !!document.activeElement?.matches?.(`input, textarea`);
  Math.abs(e2.w - O.w) <= O.w * 0.12 && (t2 ? e2.h < O.max : k?.matches && O.h < O.max && e2.h < O.max * 0.85) || (O.w = e2.w, O.max = e2.h), O.h = e2.h, O.vv = e2.vv;
}
var ie = typeof navigator < `u` && navigator.standalone === true, j = 0, M = () => {
  let e2 = document.documentElement;
  return innerWidth < innerHeight && !(parseFloat(getComputedStyle(e2).getPropertyValue(`--safe-top`)) > 0) ? e2.clientHeight : outerHeight - innerHeight > 2 && outerHeight - innerHeight < 80 ? outerHeight : innerHeight;
};
function N() {
  let e2 = document.documentElement, t2 = M();
  t2 - e2.clientHeight <= 2 ? e2.style.removeProperty(`--fix-h`) : e2.style.setProperty(`--fix-h`, `${t2}px`);
}
function P() {
  let e2 = document.documentElement;
  e2.style.getPropertyValue(`--fix-h`) && e2.style.setProperty(`--fix-h`, `${M()}px`), clearTimeout(j), j = window.setTimeout(N, 700);
}
typeof window < `u` && (ie && (document.documentElement.toggleAttribute(`data-ios-app`, true), addEventListener(`resize`, P), addEventListener(`orientationchange`, P), P()), addEventListener(`resize`, A), w?.addEventListener(`resize`, A), T?.addEventListener(`geometrychange`, A));
var F = 760, I = 500, L = 560, R = 1280;
function z(e2, t2, n2) {
  let r2 = n2 && t2 <= I || e2 > t2 && (e2 <= F || !n2 && t2 <= L), i2 = e2 <= F || r2, a2 = e2 <= R;
  return { dev: r2 ? `land` : i2 ? `phone` : n2 ? `tablet` : a2 ? `laptop` : `desktop`, narrow: i2, short: r2, mid: a2 };
}
var B = typeof matchMedia > `u` ? null : matchMedia(`(pointer: coarse)`);
function V() {
  let e2 = B?.matches ?? false, { dev: t2, narrow: n2, short: r2, mid: i2 } = z(O.w, O.max, e2);
  return { dev: t2, narrow: n2, touch: e2, short: r2, mid: i2, row: n2 ? `xs` : `sm`, ctl: n2 ? `sm` : `md` };
}
var H = e(V());
function U() {
  let e2 = V();
  for (let t2 of Object.keys(e2)) H[t2] !== e2[t2] && (H[t2] = e2[t2]);
}
typeof window < `u` && (addEventListener(`resize`, U), visualViewport?.addEventListener(`resize`, U), B?.addEventListener(`change`, U));
var W = void 0, G = (e2) => `${e2.$}:${String(e2.id)}`, K = (e2) => {
  G = e2;
};
function q(e2) {
  return e2.$ === `realm` ? J(`ui.realm.${e2.id}`) : l(h.catalog, e2) ?? G(e2);
}
function J(e2, t2, n2) {
  let r2 = { locale: h.locale, resolveRef: q, renderNested: (e3) => J(e3.k, e3.p), onProblem: W };
  return X(c(h.catalog, r2, e2, t2, n2) ?? `[[${e2}]]`);
}
var Y = /\s*[（(](?:(?:phím|keys?|ปุ่ม|tombol)\s+[^()（）]{1,12}|(?:キー|按键|按鍵|키)\s*[^()（）]{1,12}|[A-Za-z0-9–—+ ,\-]{1,12}\s*(?:キー|键|鍵|키))[）)]/gi, X = (e2 = ``) => H.touch ? String(e2 ?? ``).replace(Y, ``) : String(e2 ?? ``), ae = (e2, t2) => X(Z(e2) ?? t2 ?? `[[${e2}]]`), Z = (e2) => h.catalog[e2], oe = () => h.locale.startsWith(`zh`) || h.locale === `ja` ? `：` : `: `, se = () => h.locale.startsWith(`zh`) || h.locale === `ja` ? `、` : `, `, ce = (e2) => h.catalog[e2] !== void 0 || h.catalog[`${e2}_other`] !== void 0, le = (e2) => ee(h.locale, e2), ue = (e2) => d(h.locale, e2), de = (e2) => u(h.locale, e2), Q = /* @__PURE__ */ new Map(), fe = (e2) => {
  let n2 = `${h.locale}|${t()}`, r2 = Q.get(n2);
  return r2 || Q.set(n2, r2 = new Intl.DateTimeFormat(h.locale, { hour: `2-digit`, minute: `2-digit`, timeZone: t() })), r2.format(e2);
}, $ = /* @__PURE__ */ new Map(), pe = (e2) => {
  let n2 = `${h.locale}|${t()}`, r2 = $.get(n2);
  return r2 || $.set(n2, r2 = new Intl.DateTimeFormat(h.locale, { day: `2-digit`, month: `2-digit`, timeZone: t() })), r2.formatToParts(e2).filter((e3) => e3.type === `day` || e3.type === `month`).map((e3) => e3.value).join(`/`);
}, me = (e2, n2 = false) => n2 ? new Date(e2).toLocaleString(h.locale, { timeZone: t() }) : new Date(e2).toLocaleDateString(h.locale, { timeZone: t() }), he = (e2) => `${d(h.locale, e2)}%`;
function ge(e2, t2) {
  let n2 = Math.max(0, Math.floor((e2 - t2) / 6e4));
  return n2 < 1 ? J(`ui.ago.now`) : n2 < 60 ? J(`ui.ago.minutes`, { n: n2 }) : n2 < 1440 ? J(`ui.ago.hours`, { n: Math.floor(n2 / 60) }) : J(`ui.ago.days`, { n: Math.floor(n2 / 1440) });
}
export { C, h as S, re as T, J as _, pe as a, ne as b, Z as c, le as d, de as f, he as g, ue as h, me as i, ae as l, K as m, fe as n, ce as o, q as p, oe as r, se as s, ge as t, X as u, H as v, v as w, S as x, O as y };
