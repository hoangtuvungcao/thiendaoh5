// Thiên Kiếp Lục — src/game/core/i18nTranslator.js
const __vite__mapDeps = () => [];
import { $ as e } from "./client.js";
import { Aa as t } from "../data/maps.js";
import { V as n } from "../data/tinhVuc.js";
import { d as r, f as i, n as a, r as o } from "./types.js";
import { a as s, f as c, n as l, o as u, s as d } from "../ui/refText.v2.js";
import { o as f, s as p } from "./settings.js";
import { t as m } from "./preloadHelper.v3.js";
var ee = { vi: () => m(() => import("../data/vi.v2.js").then((e2) => e2.VI_CATALOG), []), en: () => m(() => import("../i18n/en.v3.js").then((e2) => e2.SCREEN_CATALOG), []), "zh-Hans": () => m(() => import("../i18n/zhHans.v3.js").then((e2) => e2.SCREEN_CATALOG), []), "zh-Hant": () => m(() => import("../i18n/zhHant.v2.js").then((e2) => e2.SCREEN_CATALOG), []), ja: () => m(() => import("../i18n/ja.v5.js").then((e2) => e2.SCREEN_CATALOG), []), ko: () => m(() => import("../i18n/ko.v5.js").then((e2) => e2.SCREEN_CATALOG), []), th: () => m(() => import("../i18n/th.v5.js").then((e2) => e2.SCREEN_CATALOG), []), id: () => m(() => import("../i18n/id.v2.js").then((e2) => e2.SCREEN_CATALOG), []) }, h = { vi: () => Promise.resolve(null), en: () => m(() => import("../i18n/en.js").then((e2) => e2.EN_CONTENT), []), "zh-Hans": () => m(() => import("../i18n/zhHans.v5.js").then((e2) => e2.ZH_HANS_CONTENT), []), "zh-Hant": () => m(() => import("../i18n/zhHant.v4.js").then((e2) => e2.ZH_HANT_CONTENT), []), ja: () => m(() => import("../i18n/ja.v6.js").then((e2) => e2.JA_CONTENT), []), ko: () => m(() => import("../i18n/ko.v3.js").then((e2) => e2.KO_CONTENT), []), th: () => m(() => import("../i18n/th.js").then((e2) => e2.TH_CONTENT), []), id: () => m(() => import("../i18n/id.v6.js").then((e2) => e2.ID_CONTENT), []) }, g = false, _ = g ? `vi` : void 0;
async function v() {
  for (g = true; _ !== b.locale; ) {
    let e2 = b.locale;
    try {
      let t2 = await h[e2]();
      if (e2 !== b.locale || _ === e2) continue;
      t2 && (b.catalog = { ...b.catalog, ...t2 }), _ = e2;
    } catch (t2) {
      if (e2 === b.locale) throw t2;
    }
  }
}
function y() {
  return p.locale ? p.locale : i(typeof navigator > `u` ? void 0 : navigator.language);
}
var b = e({ locale: `vi`, catalog: {}, loading: false }), x = false, te = a.map((e2) => [e2, o[e2], `flag:${n(e2)}`]), S = /* @__PURE__ */ new Set();
function ne(e2) {
  return S.add(e2), () => {
    S.delete(e2);
  };
}
var C = 0;
async function w(e2, t2) {
  let n2 = ++C;
  b.loading = true;
  try {
    let r2 = x && e2 === b.locale, i2 = r2 ? b.catalog : await ee[e2]();
    if (n2 !== C) return;
    let a2 = g && (!r2 || _ !== e2), o2 = a2 ? await h[e2]() : null;
    if (n2 !== C) return;
    b.catalog = o2 ? { ...i2, ...o2 } : i2, b.locale = e2, a2 && (_ = e2), x = true, t2 && (p.locale = e2, f()), T();
    for (let e3 of S) e3();
  } catch (e3) {
    if (n2 === C) throw e3;
  } finally {
    n2 === C && (b.loading = false);
  }
}
var re = (e2) => w(e2, true);
function T() {
  if (typeof document > `u`) return;
  document.documentElement.lang = b.locale, document.documentElement.dataset.locale = b.locale;
  let e2 = b.catalog[`ui.game.title`];
  e2 && (document.title = e2), typeof window < `u` && window.__applyPageLocale?.(b.locale);
}
async function E() {
  try {
    let e2 = window.__geo ?? fetch(`/api/geo`).then((e3) => e3.ok ? e3.json() : null), t2 = await Promise.race([e2, new Promise((e3) => setTimeout(() => e3(null), 3e3))]);
    return typeof t2?.country == `string` ? t2.country : null;
  } catch {
    return null;
  }
}
async function ie() {
  let e2 = C, t2 = y();
  if (!p.locale) {
    let e3 = await E(), n2 = i(typeof navigator > `u` ? void 0 : navigator.language);
    t2 = r(e3) ?? n2;
  }
  if (e2 !== C) return x;
  try {
    await w(t2, false);
  } catch {
    x || await w(`vi`, false).catch(() => {
    });
  }
  return x && T(), x;
}
var D = typeof visualViewport > `u` ? null : visualViewport, O = typeof navigator > `u` ? null : navigator.virtualKeyboard ?? null, k = () => ({ w: innerWidth, h: innerHeight, vv: Math.min(D?.height ?? innerHeight, innerHeight - (O?.boundingRect.height ?? 0)) }), A = typeof innerWidth == `number` ? k() : { w: 1280, h: 800, vv: 800 }, j = e({ ...A, max: A.h }), M = typeof matchMedia > `u` ? null : matchMedia(`(pointer: coarse)`);
function N() {
  let e2 = k(), t2 = !!document.activeElement?.matches?.(`input, textarea`);
  Math.abs(e2.w - j.w) <= j.w * 0.12 && (t2 ? e2.h < j.max : M?.matches && j.h < j.max && e2.h < j.max * 0.85) || (j.w = e2.w, j.max = e2.h), j.h = e2.h, j.vv = e2.vv;
}
var ae = typeof navigator < `u` && navigator.standalone === true, P = 0, F = () => {
  let e2 = document.documentElement;
  return innerWidth < innerHeight && !(parseFloat(getComputedStyle(e2).getPropertyValue(`--safe-top`)) > 0) ? e2.clientHeight : outerHeight - innerHeight > 2 && outerHeight - innerHeight < 80 ? outerHeight : innerHeight;
};
function oe() {
  let e2 = document.documentElement, t2 = F();
  t2 - e2.clientHeight <= 2 ? e2.style.removeProperty(`--fix-h`) : e2.style.setProperty(`--fix-h`, `${t2}px`);
}
function I() {
  let e2 = document.documentElement;
  e2.style.getPropertyValue(`--fix-h`) && e2.style.setProperty(`--fix-h`, `${F()}px`), clearTimeout(P), P = window.setTimeout(oe, 700);
}
typeof window < `u` && (ae && (document.documentElement.toggleAttribute(`data-ios-app`, true), addEventListener(`resize`, I), addEventListener(`orientationchange`, I), I()), addEventListener(`resize`, N), D?.addEventListener(`resize`, N), O?.addEventListener(`geometrychange`, N));
var L = 760, R = 500, z = 560, B = 1280;
function V(e2, t2, n2) {
  let r2 = n2 && t2 <= R || e2 > t2 && (e2 <= L || !n2 && t2 <= z), i2 = e2 <= L || r2, a2 = e2 <= B;
  return { dev: r2 ? `land` : i2 ? `phone` : n2 ? `tablet` : a2 ? `laptop` : `desktop`, narrow: i2, short: r2, mid: a2 };
}
var H = typeof matchMedia > `u` ? null : matchMedia(`(pointer: coarse)`);
function U() {
  let e2 = H?.matches ?? false, { dev: t2, narrow: n2, short: r2, mid: i2 } = V(j.w, j.max, e2);
  return { dev: t2, narrow: n2, touch: e2, short: r2, mid: i2, row: n2 ? `xs` : `sm`, ctl: n2 ? `sm` : `md` };
}
var W = e(U());
function G() {
  let e2 = U();
  for (let t2 of Object.keys(e2)) W[t2] !== e2[t2] && (W[t2] = e2[t2]);
}
typeof window < `u` && (addEventListener(`resize`, G), visualViewport?.addEventListener(`resize`, G), H?.addEventListener(`change`, G));
var K = void 0, q = (e2) => `${e2.$}:${String(e2.id)}`, se = (e2) => {
  q = e2;
};
function J(e2) {
  return e2.$ === `realm` ? Y(`ui.realm.${e2.id}`) : l(b.catalog, e2) ?? q(e2);
}
function Y(e2, t2, n2) {
  let r2 = { locale: b.locale, resolveRef: J, renderNested: (e3) => Y(e3.k, e3.p), onProblem: K };
  return X(c(b.catalog, r2, e2, t2, n2) ?? `[[${e2}]]`);
}
var ce = /\s*[（(](?:(?:phím|keys?|ปุ่ม|tombol)\s+[^()（）]{1,12}|(?:キー|按键|按鍵|키)\s*[^()（）]{1,12}|[A-Za-z0-9–—+ ,\-]{1,12}\s*(?:キー|键|鍵|키))[）)]/gi, X = (e2 = ``) => W.touch ? String(e2 ?? ``).replace(ce, ``) : String(e2 ?? ``), le = (e2, t2) => X(Z(e2) ?? t2 ?? `[[${e2}]]`), Z = (e2) => b.catalog[e2], ue = () => b.locale.startsWith(`zh`) || b.locale === `ja` ? `：` : `: `, de = () => b.locale.startsWith(`zh`) || b.locale === `ja` ? `、` : `, `, fe = (e2) => b.catalog[e2] !== void 0 || b.catalog[`${e2}_other`] !== void 0, pe = (e2) => s(b.locale, e2), me = (e2) => d(b.locale, e2), he = (e2) => u(b.locale, e2), Q = /* @__PURE__ */ new Map(), ge = (e2) => {
  let n2 = `${b.locale}|${t()}`, r2 = Q.get(n2);
  return r2 || Q.set(n2, r2 = new Intl.DateTimeFormat(b.locale, { hour: `2-digit`, minute: `2-digit`, timeZone: t() })), r2.format(e2);
}, $ = /* @__PURE__ */ new Map(), _e = (e2) => {
  let n2 = `${b.locale}|${t()}`, r2 = $.get(n2);
  return r2 || $.set(n2, r2 = new Intl.DateTimeFormat(b.locale, { day: `2-digit`, month: `2-digit`, timeZone: t() })), r2.formatToParts(e2).filter((e3) => e3.type === `day` || e3.type === `month`).map((e3) => e3.value).join(`/`);
}, ve = (e2, n2 = false) => n2 ? new Date(e2).toLocaleString(b.locale, { timeZone: t() }) : new Date(e2).toLocaleDateString(b.locale, { timeZone: t() }), ye = (e2) => `${d(b.locale, e2)}%`;
function be(e2, t2) {
  let n2 = Math.max(0, Math.floor((e2 - t2) / 6e4));
  return n2 < 1 ? Y(`ui.ago.now`) : n2 < 60 ? Y(`ui.ago.minutes`, { n: n2 }) : n2 < 1440 ? Y(`ui.ago.hours`, { n: Math.floor(n2 / 60) }) : Y(`ui.ago.days`, { n: Math.floor(n2 / 1440) });
}
export { ie as C, re as E, b as S, v as T, Y as _, _e as a, te as b, Z as c, pe as d, he as f, ye as g, me as h, ve as i, le as l, se as m, ge as n, fe as o, J as p, ue as r, de as s, be as t, X as u, W as v, ne as w, E as x, j as y };
