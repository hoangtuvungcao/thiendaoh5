// Thiên Kiếp Lục — src/game/network/api.js
import { $ as e } from "../core/client.js";
import { t } from "../core/dist.js";
import { g as n } from "../core/toastNoticeStore.js";
import { o as r } from "../core/i18nTranslator.js";
import { i, n as a, t as o } from "../core/store.js";
var s = e({ on: false }), c = { sid: ``, url: `` }, l = `tkl_token`, u = () => c.sid ? `${l}:${c.sid}` : l, d = { get: () => a(u()), set: (e2) => {
  i(u(), e2);
}, clear: () => o(u()) }, f = `tkl_gate`, p = { get: () => a(f), set: (e2) => {
  i(f, e2);
}, clear: () => o(f) }, m = class extends Error {
  status;
  code;
  src;
  constructor(e2, t2, r2) {
    super(n(t2)), this.src = t2, this.status = e2, this.code = r2;
  }
}, h = (e2) => e2 instanceof m ? e2.src : e2 instanceof Error ? e2.message : String(e2), g = (e2) => e2 === 0 || e2 === 404 || e2 === 502 || e2 === 504, _ = 15e3;
async function v(e2, t2, n2 = c.url, i2 = d.get()) {
  let a2, o2;
  try {
    a2 = await fetch(`${n2}/api/${e2}`, { method: t2 === void 0 ? `GET` : `POST`, headers: { "content-type": `application/json`, ...i2 ? { authorization: `Bearer ${i2}` } : {} }, body: t2 === void 0 ? void 0 : JSON.stringify(t2), signal: AbortSignal.timeout(_) }), o2 = await a2.text();
  } catch (e3) {
    throw new m(0, { k: e3 instanceof DOMException && e3.name === `TimeoutError` ? `ui.api.slow` : `ui.api.offline` });
  }
  let l2 = {};
  try {
    l2 = o2 ? JSON.parse(o2) : {};
  } catch {
  }
  if (!a2.ok) {
    a2.status === 451 && (s.on = true);
    let e3 = a2.status === 404 || a2.status >= 502 && a2.status <= 504;
    throw new m(a2.status, (l2.i18n && r(l2.i18n.k) ? l2.i18n : void 0) ?? l2.error ?? l2.i18n ?? (e3 ? { k: `ui.api.restarting` } : { k: `ui.api.error`, p: { status: a2.status, detail: o2 ? { k: `ui.api.errorDetail`, p: { text: o2.slice(0, 120) } } : `` } }), l2.code);
  }
  return l2;
}
var y = { register: (e2, t2, n2) => v(`register`, { username: e2, password: t2, captcha: n2 }, ``, null), login: (e2, t2) => v(`login`, { username: e2, password: t2 }, ``, null), googleConfig: () => t.isNativePlatform() ? Promise.resolve({ clientId: null }) : v(`google`, void 0, ``, null), turnstileConfig: () => v(`turnstile`, void 0, ``, null), google: (e2) => v(`google`, { credential: e2 }, ``, null), gamotaConfig: () => v(`gamota`, void 0, ``, null), gamota: (e2) => v(`gamota`, { userId: e2.userId, verifyToken: e2.verifyToken, accessToken: e2.accessToken }, ``, null), gamotaLink: (e2, gate = false) => v(`gamota/link`, { userId: e2.userId, verifyToken: e2.verifyToken, accessToken: e2.accessToken }, ``, gate ? p.get() : d.get()), gamotaLinkGift: (e2, gate = false) => v(`gamota/linkGift`, { accessToken: e2 }, ``, gate ? p.get() : d.get()), servers: () => v(`servers`, void 0, ``, p.get()), geo: () => v(`geo`, void 0, ``, null), ticket: (e2, t2) => v(`ticket`, { sid: e2, accessToken: t2 }, ``, p.get()), session: (e2, t2) => v(`session`, { sid: e2, token: t2 }, ``, null), gateLogin: (e2, t2, n2) => v(`gate-login`, { ticket: t2, aid: n2 }, e2, null), gatePassword: (e2, t2) => v(`password`, { oldPassword: e2, newPassword: t2 }, ``, p.get()), me: () => v(`me`), create: (e2) => v(`character`, e2), changePassword: (e2, t2) => v(`password`, { oldPassword: e2, newPassword: t2 }), rename: (e2) => v(`rename`, { name: e2 }), pushKey: () => v(`push`), pushOn: (e2, t2, n2, r2) => v(`push`, { ...e2, off: t2, lang: n2, tz: r2 }), pushOff: (e2) => v(`push/off`, { endpoint: e2 }) };
export { c as a, s as c, p as i, y as n, d as o, h as r, g as s, m as t };
