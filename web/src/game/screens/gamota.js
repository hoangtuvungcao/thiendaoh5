// Thiên Kiếp Lục — src/game/screens/gamota.js
const __vite__mapDeps = () => [];
import { $ as e } from "../core/client.js";
import { t } from "../core/dist.js";
import { u as n } from "../core/toastNoticeStore.js";
import { sn as r } from "../data/maps.js";
import { t as i } from "./gamota.v2.js";
import { n as a, o, t as s } from "../network/track.js";
import { t as ee } from "../core/preloadHelper.v3.js";
import { _ as c, x as l } from "../core/i18nTranslator.js";
import { r as u, t as d } from "../core/gameSessionStore.js";
import { a as apiTarget, i as f, n as p, o as m, t as h } from "../network/api.js";
import { t as g } from "../core/version.v2.js";
import { a as _, p as te, setAccountMetadata } from "./LoginAndServerGateScreen.js";
var ne = (e2) => e2.here && !!e2.account && !e2.linked && !e2.seen, v = (e2) => `tkl_gmlink:${e2}`, y = (e2) => e2.some((e3) => e3.subjectI18n?.k === `msg.gamota.linkGiftSubject`);
function b(e2) {
  let t2 = e2.accountLinkHelper;
  typeof t2?.handleLinkAccountLogic == `function` ? t2.handleLinkAccountLogic = () => {
  } : console.warn(`[gamota] SDK has no handleLinkAccountLogic — account link reminder may appear`);
}
var re = (e2) => {
  if (/^\+?\d{8,15}$/.test(e2)) return `${e2.slice(0, 3)}***${e2.slice(-3)}`;
  let t2 = e2.indexOf(`@`);
  return t2 < 1 ? e2 : `${e2.slice(0, Math.min(2, t2 - 1) || 1)}***${e2.slice(t2)}`;
};
function ie(e2) {
  let t2 = document.querySelectorAll(`meta[name="viewport"]`)[0], n2 = t2?.content, r2 = () => {
    let e3 = false;
    if (t2) for (let n3 of document.querySelectorAll(`meta[name="viewport"]`)) n3 !== t2 && (n3.remove(), e3 = true);
    e3 && t2 && n2 !== void 0 && (t2.content = n2);
  };
  try {
    e2();
  } finally {
    r2(), t2 && typeof MutationObserver < `u` && new MutationObserver(r2).observe(document.head, { childList: true });
  }
}
var x = `https://cdn.jsdelivr.net/gh/gamota-tech/sdk-webjs-release@v6.2.17/dist`, S = `${x}/gmogame-sdk-ui`, C = `/assets/art/logo.webp`, w = `gmogame-sdk-ui-on-user-`, T = e({ cfg: false, pay: false, linkGift: false, servers: [], only: [], dialog: false, guest: false, name: ``, vn: false });
te(async () => {
  let { current } = captureAccountContext(), sdk = _.account.startsWith(`gm_`) && !_.gamotaReal ? await V() : M ? await M : null;
  return current() ? sdk?.getUserInfo()?.accessToken : void 0;
});
var ae = typeof document > `u` ? Promise.resolve() : l().then((e2) => {
  T.vn = e2 === `VN`, T.vn && document.head.append(Object.assign(document.createElement(`style`), { textContent: `#gmogame-btn-quick{display:none!important}` }));
}), E = null, D = false, O = null, sdkAccountCurrent = null, k = null;
function oe(e2) {
  k = e2;
}
var A = false, j = (e2) => {
  e2.isUserLoggedIn() && (A = true, e2.logout());
}, M = null, N = null, P = () => N ??= p.gamotaConfig().then((e2) => (Object.assign(T, { cfg: e2.enabled === true, pay: e2.pay === true, linkGift: e2.linkGift === true, servers: e2.servers ?? [], only: e2.only ?? [] }), e2), () => (N = null, null)), F = (e2 = _.picked) => T.cfg && (!T.servers.length || T.servers.includes(e2)), I = (e2 = _.picked) => F(e2) && (T.only.includes(e2) || _.on && _.list.find((t2) => t2.id === e2)?.oldLogin === false), L = () => I() ? `ui.login.gamotaDownOnly` : `ui.login.gamotaDown`, se = (e2) => {
  let t2 = e2, n2 = typeof t2?.userId == `number` && Number.isSafeInteger(t2.userId) ? String(t2.userId) : t2?.userId;
  return typeof n2 == `string` && n2 && typeof t2?.verifyToken == `string` && t2.verifyToken ? { userId: n2, verifyToken: t2.verifyToken } : null;
}, R = () => {
  T.dialog = false;
  for (let e2 of document.querySelectorAll(`[id="gmogame-loading"], [id="gmogame-login"]`)) e2.remove();
}, z = () => [...document.querySelectorAll(`[id="gmogame-switch-account"]`)].some((e2) => e2.offsetParent !== null || getComputedStyle(e2).display !== `none`), B = (e2) => {
  T.guest = e2?.loginType === `login_quick`, T.name = typeof e2?.userName == `string` ? e2.userName.trim() : ``;
};
async function V() {
  sdkAccountCurrent ??= captureAccountContext().current;
  let e2 = await P();
  return !e2 || !F() ? null : M ??= (async () => {
    let r2 = Object.assign(document.createElement(`link`), { rel: `stylesheet`, href: `${S}-style.css` });
    document.head.append(r2), r2.after(Object.assign(document.createElement(`style`), { textContent: `#gmogame-float-btn-main,#gmogame-float-main-18plus-message{position:fixed!important}` }));
    let i2 = false;
    document.addEventListener(`pointerdown`, () => {
      i2 = T.dialog;
    }, true), document.addEventListener(`click`, (e3) => {
      i2 && T.dialog && document.getElementById(`gmogame-login`)?.style.display !== `none` && e3.target instanceof Element && !e3.target.closest(`.gmogame-wrapper`) && (e3.preventDefault(), e3.stopPropagation(), R());
    }, true), await new Promise((e3, t2) => {
      let n2 = Object.assign(document.createElement(`script`), { src: `${S}.js`, onload: () => e3(), onerror: t2 });
      document.head.append(n2);
    });
    let o2 = window.GMOGameSDK.getInstance(), s2 = null;
    if (t.isNativePlatform()) {
      let e3 = window.open.bind(window);
      window.open = (...t2) => {
        let n2 = e3(...t2);
        return t2[1] === `gmogame_gig_login` && (s2 = n2), n2;
      };
    }
    window.addEventListener(`${w}login-success`, (e3) => {
      let current = sdkAccountCurrent;
      if (!current?.()) return;
      s2?.close(), s2 = null, setTimeout(() => current === sdkAccountCurrent && R(), 0);
      let t2 = e3.detail, n2 = se(t2);
      n2 && (B(t2), n2.accessToken = typeof t2?.accessToken == `string` && t2.accessToken || o2.getUserInfo()?.accessToken), n2 && (O = n2), n2 && E && E(n2);
    }), window.addEventListener(`gmogame-sdk-ui-on-account-link-success`, () => {
      if (!sdkAccountCurrent?.()) return;
      D = false, E = null;
      let e3 = O && { ...O, accessToken: o2.getUserInfo()?.accessToken || O.accessToken };
      if (!(_.on ? f.get() : m.get())) {
        k ? k(_.account ? null : e3) : n(c(`ui.settings.gamotaLinked`), `info`);
        return;
      }
      if (!_.account.startsWith(`gm_`) && e3) {
        q(e3);
        return;
      }
      T.linkGift && T.guest && !_.linkGift ? Y(false) : n(c(`ui.settings.gamotaLinked`), `info`);
    }), window.addEventListener(`${w}logout`, () => {
      let { current } = captureAccountContext(), flow = sdkAccountCurrent;
      B(null);
      let e3 = D;
      if (D = false, setTimeout(() => {
        if (!current() || flow !== sdkAccountCurrent) return;
        for (let e4 of document.querySelectorAll(`[id="gmogame-switch-account"]`)) e4.remove();
        e3 && E && !o2.isUserLoggedIn() && (o2.showLoginView(), T.dialog = !!document.getElementById(`gmogame-login`));
      }, 0), !e3) {
        if (A) {
          A = false;
          return;
        }
        (_.account.startsWith(`gm_`) || _.gamota) && ee(async () => {
          if (!current()) return;
          let e4 = await import("../shared/boot.v3.js");
          current() && e4.switchAccount();
        }, []);
      }
    });
    let l2 = null, u2 = (e3) => !!e3.target?.closest?.(`#gmogame-float-btn-main`);
    document.addEventListener(`pointerdown`, (e3) => {
      l2 = u2(e3) ? { x: e3.clientX, y: e3.clientY } : null;
    }, true), document.addEventListener(`click`, (e3) => {
      let t2 = l2;
      l2 = null, !(!t2 || !u2(e3) || Math.hypot(e3.clientX - t2.x, e3.clientY - t2.y) > 10 || document.getElementById(`gmogame-float-menu-layer`)) && o2.isUserLoggedIn() && (beginSdkAccountFlow(), o2.showUserInfoView());
    }), o2.setKeepLoginSession(true), o2.setAutoShowLoginDialog(false);
    let d2 = o2;
    return typeof d2.handleQuickLogin == `function` ? d2.handleQuickLogin = () => (beginSdkAccountFlow(), d2.autoShowLoginView()) : console.warn(`[gamota] SDK has no handleQuickLogin — auto_quick_login may create a guest`), ie(() => o2.init(JSON.stringify({ ...e2.sdk, appVersion: g, topupRegion: `global` }), `{}`)), b(o2), sdkAccountCurrent?.() && !O && o2.isUserLoggedIn() && B(o2.getUserInfo()), a((e3, t2, n2) => {
      o2.logEvent?.(e3, t2), e3 === `level_up` && typeof n2.level_after == `number` && o2.trackLevel(n2.level_after);
    }), o2;
  })().catch((e3) => (console.error(`[gamota]`, e3), M = null, null));
}
async function H(e2) {
  let current = beginSdkAccountFlow(), t2 = await V();
  if (!current()) return ``;
  if (!t2) return `ui.login.gamotaFail`;
  if (E = (t3) => {
    E = null, current() && e2(t3);
  }, t2.isUserLoggedIn() && t2.getUserInfo()?.loginType === `login_quick`) {
    if (z()) return ``;
    D = true;
    try {
      t2.switchAccount();
    } catch (e3) {
      return D = false, E = null, console.error(`[gamota] switchAccount`, e3), L();
    }
    return ``;
  }
  try {
    t2.showLoginView();
  } catch (e3) {
    return E = null, console.error(`[gamota] showLoginView`, e3), L();
  }
  return T.dialog = !!document.getElementById(`gmogame-login`), ``;
}
async function U(e2) {
  let current = beginSdkAccountFlow(), t2 = await V();
  if (!current()) return ``;
  if (!t2) return `ui.login.gamotaFail`;
  E = (t3) => {
    E = null, current() && e2(t3);
  };
  try {
    t2.isUserLoggedIn() ? t2.showLoginView() : t2.loginQuick();
  } catch (e3) {
    return E = null, console.error(`[gamota] loginQuick`, e3), L();
  }
  return ``;
}
function W(e2) {
  E = e2;
}
var G = () => _.gamota || _.gamotaReal || _.account.startsWith(`gm_`), K = () => _.gamota || _.gamotaReal || _.account.startsWith(`gm_`) && !T.guest;
function captureAccountContext() {
  let gate = _.on, token = gate ? f.get() : m.get(), account = _.account, picked = _.picked, sid = apiTarget.sid, url = apiTarget.url;
  return { gate, current: () => gate === _.on && token === (gate ? f.get() : m.get()) && account === _.account && picked === _.picked && sid === apiTarget.sid && url === apiTarget.url };
}
function beginSdkAccountFlow() {
  if (!sdkAccountCurrent?.()) O = null;
  return sdkAccountCurrent = captureAccountContext().current;
}
function q(e2) {
  let { gate, current } = captureAccountContext();
  return p.gamotaLink(e2, gate).then((result) => {
    if (!current()) return false;
    if (result.ok === false) throw new Error(c(`ui.login.gamotaFail`));
    let method = _.account.startsWith(`g_`) ? `login_google` : `login_password`;
    setAccountMetadata(result.account ?? { username: _.account, gamota: true, gamotaReal: result.real === true, linkGift: _.linkGift });
    o(`account_bind`, { from_method: method, to_method: `login_gig` }), n(c(`ui.settings.gamotaLinked`), `info`), u.name && Z(u.name);
    return true;
  }).catch((e3) => {
    if (!current()) return false;
    M?.then((e4) => {
      current() && e4 && j(e4);
    }), n(e3 instanceof h ? e3.message : c(`ui.login.gamotaFail`), `error`);
    return false;
  });
}
async function J() {
  let { current } = captureAccountContext();
  if (K()) return pe();
  let e2 = await H((e3) => void q(e3));
  current() && e2 && n(c(e2), `error`);
}
async function Y(e2 = true, t2 = false) {
  if (!T.linkGift) return;
  let { gate, current } = captureAccountContext(), i2 = !_.account.startsWith(`gm_`), a2 = await V(), o2 = a2?.getUserInfo()?.accessToken;
  if (current()) {
    if (!i2 && (!a2 || !o2)) {
      t2 || n(c(`ui.login.gamotaFail`), `error`);
      return;
    }
    try {
      let t3 = await p.gamotaLinkGift(o2 ?? ``, gate);
      if (!current()) return;
      if (!t3.ok) {
        e2 && (i2 ? J() : a2?.showAccountLinkView());
        return;
      }
      _.linkGift = true, n({ k: `ui.gamota.giftSent`, p: { n: t3.khoa } }, `loot`);
    } catch (e3) {
      !t2 && current() && n(e3 instanceof h ? e3.message : c(`ui.login.gamotaFail`), `error`);
    }
  }
}
async function ce() {
  let { current } = captureAccountContext(), e2 = await M;
  if (!current() || !e2?.isUserLoggedIn() || !(_.account.startsWith(`gm_`) || _.gamota)) return false;
  if (z()) return true;
  try {
    return e2.switchAccount(), true;
  } catch (e3) {
    return console.error(`[gamota] switchAccount`, e3), false;
  }
}
var X = () => _.account.startsWith(`gm_`) ? K() ? re(T.name) : `` : _.account;
function le() {
  let { current } = captureAccountContext();
  M?.then((e2) => {
    current() && e2 && j(e2);
  });
}
function Z(e2) {
  let t2 = _.picked, n2 = Q(), playerToken = m.get(), { current } = captureAccountContext();
  _.on && t2 && n2 && !_.xinfo.home && V().then((r2) => {
    if (!current() || playerToken !== m.get() || _.xinfo.home) return;
    r2?.setRoleWithRoleName(e2, String(n2), _.list.find((e3) => e3.id === t2)?.name ?? t2, t2), T.linkGift && _.gamotaReal && !_.linkGift && (!_.account.startsWith(`gm_`) || T.guest) && Y(false, true);
  });
}
function Q() {
  let e2 = m.get()?.split(`.`)[0];
  if (!e2) return 0;
  try {
    let t2 = Number(JSON.parse(atob(e2.replace(/-/g, `+`).replace(/_/g, `/`))).aid);
    return Number.isSafeInteger(t2) && t2 > 0 ? t2 : 0;
  } catch {
    return 0;
  }
}
var $ = () => 0, ue = (e2) => {
  $ = e2;
};
s(() => {
  let e2 = d.screen === `game` || d.screen === `loading` ? Q() : 0;
  return e2 ? { role_id: String(e2), server_id: _.picked, level: u.realm !== void 0 && u.layer !== void 0 ? r({ realm: u.realm, layer: u.layer, tuVi: 0 }) : void 0, power: u.power, vip_level: $(), map_id: d.mapId || void 0 } : { map_id: d.mapId || void 0 };
});
var de = Object.fromEntries(Object.entries(i).map(([e2, t2]) => [t2, e2])), fe = (e2, t2) => void V().then((r2) => {
  if (!r2) {
    n(c(`ui.login.gamotaFail`), `error`);
    return;
  }
  let i2 = t2 === `USD`, a2 = r2;
  `topupRegion` in a2 ? a2.topupRegion = i2 ? `global` : `vn` : console.warn(`[gamota] SDK has no topupRegion field — payment view follows init`), r2.showPaymentView(i2 ? de[e2] ?? e2 : e2);
}), pe = () => {
  let current = beginSdkAccountFlow();
  return void V().then(async (e2) => {
    if (!current()) return;
    if (!e2) {
      n(c(`ui.login.gamotaFail`), `error`);
      return;
    }
    if (e2.isUserLoggedIn()) {
      e2.showUserInfoView();
      return;
    }
    let t2 = await H((t3) => void q(t3).then((linked) => {
      linked && current() && K() && e2.showUserInfoView();
    }));
    current() && t2 && n(c(t2), `error`);
  });
};
export { y as C, V as S, v as T, oe as _, W as a, J as b, F as c, le as d, I as f, K as g, U as h, X as i, G as l, pe as m, ue as n, P as o, fe as p, T as r, Z as s, C as t, H as u, ce as v, ne as w, Y as x, ae as y };
