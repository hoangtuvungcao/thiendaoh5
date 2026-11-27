// Thiên Kiếp Lục — src/game/core/dist.kd.js
var e;
(function(e2) {
  e2.Unimplemented = `UNIMPLEMENTED`, e2.Unavailable = `UNAVAILABLE`;
})(e ||= {});
var t = class extends Error {
  constructor(e2, t2, n2) {
    super(e2), this.message = e2, this.code = t2, this.data = n2;
  }
}, n = (e2) => e2?.androidBridge ? `android` : e2?.webkit?.messageHandlers?.bridge ? `ios` : `web`, r = (r2) => {
  let i2 = r2.CapacitorCustomPlatform || null, a2 = r2.Capacitor || {}, o2 = a2.Plugins = a2.Plugins || {}, s2 = () => i2 === null ? n(r2) : i2.name, c2 = () => s2() !== `web`, l2 = (e2) => !!(f2.get(e2)?.platforms.has(s2()) || u2(e2)), u2 = (e2) => a2.PluginHeaders?.find((t2) => t2.name === e2), d2 = (e2) => r2.console.error(e2), f2 = /* @__PURE__ */ new Map();
  return a2.convertFileSrc ||= (e2) => e2, a2.getPlatform = s2, a2.handleError = d2, a2.isNativePlatform = c2, a2.isPluginAvailable = l2, a2.registerPlugin = (n2, r3 = {}) => {
    let c3 = f2.get(n2);
    if (c3) return console.warn(`Capacitor plugin "${n2}" already registered. Cannot register plugins twice.`), c3.proxy;
    let l3 = s2(), d3 = u2(n2), p2, m2 = async () => (!p2 && l3 in r3 ? p2 = p2 = typeof r3[l3] == `function` ? await r3[l3]() : r3[l3] : i2 !== null && !p2 && `web` in r3 && (p2 = p2 = typeof r3.web == `function` ? await r3.web() : r3.web), p2), h2 = (r4, i3) => {
      if (d3) {
        let e2 = d3?.methods.find((e3) => i3 === e3.name);
        if (e2) return e2.rtype === `promise` ? (e3) => a2.nativePromise(n2, i3.toString(), e3) : (e3, t2) => a2.nativeCallback(n2, i3.toString(), e3, t2);
        if (r4) return r4[i3]?.bind(r4);
      } else if (r4) return r4[i3]?.bind(r4);
      else throw new t(`"${n2}" plugin is not implemented on ${l3}`, e.Unimplemented);
    }, g2 = (r4) => {
      let i3, a3 = (...a4) => {
        let o3 = m2().then((o4) => {
          let s3 = h2(o4, r4);
          if (s3) {
            let e2 = s3(...a4);
            return i3 = e2?.remove, e2;
          }
          throw new t(`"${n2}.${r4}()" is not implemented on ${l3}`, e.Unimplemented);
        });
        return r4 === `addListener` && (o3.remove = async () => i3()), o3;
      };
      return a3.toString = () => `${r4.toString()}() { [capacitor code] }`, Object.defineProperty(a3, "name", { value: r4, writable: false, configurable: false }), a3;
    }, _2 = g2(`addListener`), v = g2(`removeListener`), y = (e2, t2) => {
      let n3 = _2({ eventName: e2 }, t2), r4 = async () => {
        let r5 = await n3;
        v({ eventName: e2, callbackId: r5 }, t2);
      }, i3 = new Promise((e3) => n3.then(() => e3({ remove: r4 })));
      return i3.remove = async () => {
        console.warn(`Using addListener() without 'await' is deprecated.`), await r4();
      }, i3;
    }, b = new Proxy({}, { get(e2, t2) {
      switch (t2) {
        case `$$typeof`:
          return;
        case `toJSON`:
          return () => ({});
        case `addListener`:
          return d3 ? y : _2;
        case `removeListener`:
          return v;
        default:
          return g2(t2);
      }
    } });
    return o2[n2] = b, f2.set(n2, { name: n2, proxy: b, platforms: /* @__PURE__ */ new Set([...Object.keys(r3), ...d3 ? [l3] : []]) }), b;
  }, a2.Exception = t, a2.DEBUG = !!a2.DEBUG, a2.isLoggingEnabled = !!a2.isLoggingEnabled, a2;
}, i = ((e2) => e2.Capacitor = r(e2))(typeof globalThis < `u` ? globalThis : typeof self < `u` ? self : typeof window < `u` ? window : typeof global < `u` ? global : {}), a = i.registerPlugin, o = class {
  constructor() {
    this.listeners = {}, this.retainedEventArguments = {}, this.windowListeners = {};
  }
  addListener(e2, t2) {
    let n2 = false;
    this.listeners[e2] || (this.listeners[e2] = [], n2 = true), this.listeners[e2].push(t2);
    let r2 = this.windowListeners[e2];
    return r2 && !r2.registered && this.addWindowListener(r2), n2 && this.sendRetainedArgumentsForEvent(e2), Promise.resolve({ remove: async () => this.removeListener(e2, t2) });
  }
  async removeAllListeners() {
    this.listeners = {};
    for (let e2 in this.windowListeners) this.removeWindowListener(this.windowListeners[e2]);
    this.windowListeners = {};
  }
  notifyListeners(e2, t2, n2) {
    let r2 = this.listeners[e2];
    if (!r2) {
      if (n2) {
        let n3 = this.retainedEventArguments[e2];
        n3 ||= [], n3.push(t2), this.retainedEventArguments[e2] = n3;
      }
      return;
    }
    r2.forEach((e3) => e3(t2));
  }
  hasListeners(e2) {
    return !!this.listeners[e2]?.length;
  }
  registerWindowListener(e2, t2) {
    this.windowListeners[t2] = { registered: false, windowEventName: e2, pluginEventName: t2, handler: (e3) => {
      this.notifyListeners(t2, e3);
    } };
  }
  unimplemented(t2 = `not implemented`) {
    return new i.Exception(t2, e.Unimplemented);
  }
  unavailable(t2 = `not available`) {
    return new i.Exception(t2, e.Unavailable);
  }
  async removeListener(e2, t2) {
    let n2 = this.listeners[e2];
    if (!n2) return;
    let r2 = n2.indexOf(t2);
    r2 !== -1 && this.listeners[e2].splice(r2, 1), this.listeners[e2].length || this.removeWindowListener(this.windowListeners[e2]);
  }
  addWindowListener(e2) {
    window.addEventListener(e2.windowEventName, e2.handler), e2.registered = true;
  }
  removeWindowListener(e2) {
    e2 && (window.removeEventListener(e2.windowEventName, e2.handler), e2.registered = false);
  }
  sendRetainedArgumentsForEvent(e2) {
    let t2 = this.retainedEventArguments[e2];
    t2 && (delete this.retainedEventArguments[e2], t2.forEach((t3) => {
      this.notifyListeners(e2, t3);
    }));
  }
}, s = (e2) => encodeURIComponent(e2).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape), c = (e2) => e2.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent), l = class extends o {
  async getCookies() {
    let e2 = document.cookie, t2 = {};
    return e2.split(`;`).forEach((e3) => {
      if (e3.length <= 0) return;
      let [n2, r2] = e3.replace(/=/, `CAP_COOKIE`).split(`CAP_COOKIE`);
      n2 = c(n2).trim(), r2 = c(r2).trim(), t2[n2] = r2;
    }), t2;
  }
  async setCookie(e2) {
    try {
      let t2 = s(e2.key), n2 = s(e2.value), r2 = e2.expires ? `; expires=${e2.expires.replace(`expires=`, ``)}` : ``, i2 = (e2.path || `/`).replace(`path=`, ``), a2 = e2.url != null && e2.url.length > 0 ? `domain=${e2.url}` : ``;
      document.cookie = `${t2}=${n2 || ``}${r2}; path=${i2}; ${a2};`;
    } catch (e3) {
      return Promise.reject(e3);
    }
  }
  async deleteCookie(e2) {
    try {
      document.cookie = `${e2.key}=; Max-Age=0`;
    } catch (e3) {
      return Promise.reject(e3);
    }
  }
  async clearCookies() {
    try {
      let e2 = document.cookie.split(`;`) || [];
      for (let t2 of e2) document.cookie = t2.replace(/^ +/, ``).replace(/=.*/, `=;expires=${(/* @__PURE__ */ new Date()).toUTCString()};path=/`);
    } catch (e2) {
      return Promise.reject(e2);
    }
  }
  async clearAllCookies() {
    try {
      await this.clearCookies();
    } catch (e2) {
      return Promise.reject(e2);
    }
  }
};
a(`CapacitorCookies`, { web: () => new l() });
var u = async (e2) => new Promise((t2, n2) => {
  let r2 = new FileReader();
  r2.onload = () => {
    let e3 = r2.result;
    t2(e3.indexOf(`,`) >= 0 ? e3.split(`,`)[1] : e3);
  }, r2.onerror = (e3) => n2(e3), r2.readAsDataURL(e2);
}), d = (e2 = {}) => {
  let t2 = Object.keys(e2);
  return Object.keys(e2).map((e3) => e3.toLocaleLowerCase()).reduce((n2, r2, i2) => (n2[r2] = e2[t2[i2]], n2), {});
}, f = (e2, t2 = true) => e2 ? Object.entries(e2).reduce((e3, n2) => {
  let [r2, i2] = n2, a2, o2;
  return Array.isArray(i2) ? (o2 = ``, i2.forEach((e4) => {
    a2 = t2 ? encodeURIComponent(e4) : e4, o2 += `${r2}=${a2}&`;
  }), o2.slice(0, -1)) : (a2 = t2 ? encodeURIComponent(i2) : i2, o2 = `${r2}=${a2}`), `${e3}&${o2}`;
}, ``).substr(1) : null, p = (e2, t2 = {}) => {
  let n2 = Object.assign({ method: e2.method || `GET`, headers: e2.headers }, t2), r2 = d(e2.headers)[`content-type`] || ``;
  if (typeof e2.data == `string`) n2.body = e2.data;
  else if (r2.includes(`application/x-www-form-urlencoded`)) {
    let t3 = new URLSearchParams();
    for (let [n3, r3] of Object.entries(e2.data || {})) t3.set(n3, r3);
    n2.body = t3.toString();
  } else if (r2.includes(`multipart/form-data`) || e2.data instanceof FormData) {
    let t3 = new FormData();
    if (e2.data instanceof FormData) e2.data.forEach((e3, n3) => {
      t3.append(n3, e3);
    });
    else for (let n3 of Object.keys(e2.data)) t3.append(n3, e2.data[n3]);
    n2.body = t3;
    let r3 = new Headers(n2.headers);
    r3.delete(`content-type`), n2.headers = r3;
  } else (r2.includes(`application/json`) || typeof e2.data == `object`) && (n2.body = JSON.stringify(e2.data));
  return n2;
}, m = class extends o {
  async request(e2) {
    let t2 = p(e2, e2.webFetchExtra), n2 = f(e2.params, e2.shouldEncodeUrlParams), r2 = n2 ? `${e2.url}?${n2}` : e2.url, i2 = await fetch(r2, t2), a2 = i2.headers.get(`content-type`) || ``, { responseType: o2 = `text` } = i2.ok ? e2 : {};
    a2.includes(`application/json`) && (o2 = `json`);
    let s2, c2;
    switch (o2) {
      case `arraybuffer`:
      case `blob`:
        c2 = await i2.blob(), s2 = await u(c2);
        break;
      case `json`:
        s2 = await i2.json();
        break;
      default:
        s2 = await i2.text();
    }
    let l2 = {};
    return i2.headers.forEach((e3, t3) => {
      l2[t3] = e3;
    }), { data: s2, headers: l2, status: i2.status, url: i2.url };
  }
  async get(e2) {
    return this.request(Object.assign(Object.assign({}, e2), { method: `GET` }));
  }
  async post(e2) {
    return this.request(Object.assign(Object.assign({}, e2), { method: `POST` }));
  }
  async put(e2) {
    return this.request(Object.assign(Object.assign({}, e2), { method: `PUT` }));
  }
  async patch(e2) {
    return this.request(Object.assign(Object.assign({}, e2), { method: `PATCH` }));
  }
  async delete(e2) {
    return this.request(Object.assign(Object.assign({}, e2), { method: `DELETE` }));
  }
};
a(`CapacitorHttp`, { web: () => new m() });
var h;
(function(e2) {
  e2.Dark = `DARK`, e2.Light = `LIGHT`, e2.Default = `DEFAULT`;
})(h ||= {});
var g;
(function(e2) {
  e2.StatusBar = `StatusBar`, e2.NavigationBar = `NavigationBar`;
})(g ||= {});
var _ = class extends o {
  async setStyle() {
    this.unavailable(`not available for web`);
  }
  async setAnimation() {
    this.unavailable(`not available for web`);
  }
  async show() {
    this.unavailable(`not available for web`);
  }
  async hide() {
    this.unavailable(`not available for web`);
  }
};
a(`SystemBars`, { web: () => new _() });
export { o as n, a as r, i as t };
