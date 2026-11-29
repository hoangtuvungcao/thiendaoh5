// Thiên Kiếp Lục — src/game/core/applicationBootstrap.js
const __vite__mapDeps = () => [];
import "./modulepreloadPolyfill.js";
import { G as e, U as t, V as n, at as r, q as i, rt as a, tt as o } from "./client.js";
import { t as s } from "./dist.js";
import { u as c } from "./toastNoticeStore.js";
import { l, s as u, v as d } from "../network/track.js";
import { g as f, h as p } from "../data/artIndex.js";
import { s as m } from "./settings.js";
import { t as h } from "./preloadHelper.v3.js";
import { C as g, _ } from "./i18nTranslator.js";
import { t as v } from "./gameSessionStore.js";
import { o as y } from "./phaserSceneBridge.js";
import { c as b, i as x, o as S } from "../network/api.js";
import "../network/errReport.js";
import { a as C } from "./responsiveUiScaler.js";
import { n as w, r as T, t as E } from "./clientHotReload.js";
import { a as D, i as O, o as k } from "../screens/bootSplash.js";
import { t as A } from "./worldEntryBoot.js";
import { t as j } from "../screens/handoff.js";
import { n as M } from "../screens/screenView.js";
import { o as N, t as P, setMobilePlayScreen } from "./orientation.js";
import { t as F } from "./art.v2.js";
import "./pwa.js";
function I(e2, t2) {
  let n2 = document.createElement(`div`);
  return n2.className = t2, e2.append(n2), n2;
}
function L(e2, t2, n2, r2) {
  let i2 = I(e2, t2), a2 = () => {
  }, o2 = false;
  return Promise.all([h(() => import("./screenCanvasHost.js"), []), r2?.()]).then(([e3]) => {
    o2 || (a2 = e3.mountScreenGame(i2, n2));
  }), () => {
    o2 = true, a2(), i2.remove();
  };
}
function R(e2, t2, n2 = false) {
  let r2 = L(e2, `scr-cv fatal`, `crash`, () => h(() => import("../screens/crash.js").then((e3) => {
    e3.crashHooks.error = t2, e3.crashHooks.geo = n2;
  }), [])), i2 = e2.lastElementChild, a2 = setTimeout(() => {
    if (!i2 || i2.querySelector(`canvas`)) return;
    let e3 = document.createElement(`div`);
    e3.style.cssText = `position:fixed;inset:0;display:grid;place-content:center;gap:12px;padding:24px;text-align:center;font:600 16px/1.5 sans-serif;color:#1d2a48;background:#e4ebf7`;
    let t3 = document.createElement(`div`);
    t3.textContent = _(n2 ? `ui.geo.title` : `ui.crash.title`);
    let r3 = document.createElement(`div`);
    r3.textContent = _(n2 ? `ui.geo.note` : `ui.crash.noteReload`);
    let a3 = document.createElement(`button`);
    a3.textContent = _(`ui.crash.reload`), a3.onclick = () => w(), e3.append(t3, r3, a3), i2.append(e3);
  }, 2e3);
  return () => {
    clearTimeout(a2), r2();
  };
}
function z(l2) {
  return e(() => {
    A(), i(() => {
      C(), y.scene?.fitCamera();
    }), i(() => {
      P(m.orient);
    }), i(() => t(() => N())), i(() => t(() => d.init())), i(() => {
      d.volumes(m.musicVol, m.sfxVol, m.mute);
    }), i(() => {
      let e3 = v.screen;
      setMobilePlayScreen(e3);
      (e3 === `boot` || e3 === `login` || e3 === `create`) && M(e3 === `boot` ? `boot_loading` : e3 === `login` ? `login_screen` : `role_creation`);
    }), i(() => {
      let e3 = v.screen;
      d.music(e3 === `login` || e3 === `create` ? `title` : e3 === `loading` || e3 === `game` ? v.mapId || `title` : null), d.ambience(e3 === `game` && v.mapId || null);
    });
    let e2 = a(null);
    i(() => {
      let t2 = (e3) => {
        console.error(`[unhandled]`, e3.reason), c(e3.reason instanceof Error ? e3.reason.message : _(`ui.app.unexpected`), `error`);
      }, n2 = (t3) => {
        (t3.error || !/ResizeObserver loop/.test(t3.message)) && (console.error(`[uncaught]`, t3.error), t3.error instanceof Error && (v.screen === `loading` || v.screen === `game`) && (!v.worldReady || t3.error.name === `FrameStuck`) && o(e2, t3.error, true));
      };
      return addEventListener(`unhandledrejection`, t2), addEventListener(`error`, n2), () => {
        removeEventListener(`unhandledrejection`, t2), removeEventListener(`error`, n2);
      };
    }), i(() => {
      v.screen === `login` && o(e2, null);
    }), i(() => {
      let r2 = n(e2);
      if (r2) return t(() => R(l2, r2));
    }), i(() => b.on ? t(() => R(l2, null, true)) : void 0);
    let u2 = a(false), f2 = () => h(() => import("./gameWorldController.js").then((e3) => (o(u2, false), e3), (e3) => {
      throw o(u2, true), e3;
    }), []), p2 = r(() => v.screen === `loading` || v.screen === `game`), g2 = r(() => v.screen === `boot` || v.screen === `login` || v.screen === `create`), w2 = r(() => n(g2) || n(p2) && !n(u2) && !j.game);
    i(() => n(w2) ? t(() => L(l2, `scr-cv`)) : void 0), i(() => {
      if (!n(p2)) return;
      let r2 = () => {
      }, i2 = false;
      return t(() => f2()).then((e3) => {
        i2 || (r2 = e3.mountGame(l2));
      }, (t2) => {
        i2 || o(e2, t2, true);
      }), () => {
        i2 = true, r2();
      };
    });
    let T2 = null;
    i(() => {
      if (s.isNativePlatform() && v.screen === `game` && v.worldReady && !T2) return T2 = setTimeout(() => {
        T2 = null, h(() => import("../shared/assetDownload.js").then((e3) => e3.offerAssetDownload()), []);
      }, 4e3), () => {
        T2 &&= (clearTimeout(T2), null);
      };
    });
    let E2 = () => void f2().catch(() => {
    });
    S.get() || x.get() ? E2() : typeof requestIdleCallback == `function` ? requestIdleCallback(E2, { timeout: 4e3 }) : setTimeout(E2, 2e3);
  });
}
u(), s.getPlatform() === `android` && (document.documentElement.dataset.android = ``), new URLSearchParams(location.search).has(`stats`) ? h(() => import("../shared/statsHud.js").then((e2) => e2.mountStats()), []) : s.isNativePlatform() && h(async () => {
  let { App: e2 } = await import("../shared/esm.js");
  return { App: e2 };
}, []).then(({ App: e2 }) => e2.getInfo()).then((e2) => {
  e2.id.endsWith(`.debug`) && h(() => import("../shared/statsHud.js").then((e3) => e3.mountStats()), []);
}).catch(() => {
}), window.addEventListener(`vite:preloadError`, (e2) => {
  l(`asset_load_timeout`), e2.payload instanceof SyntaxError || T().then((e3) => {
    e3 && E();
  });
});
var B = 0;
document.addEventListener(`visibilitychange`, () => {
  document.visibilityState !== `visible` || Date.now() - B < 6e4 || (B = Date.now(), T().then((e2) => {
    e2 && E();
  }));
}), F.tile = f, F.sticker = p, await g() || (E() || D(), await new Promise(() => {
})), O(`main`), k(), z(document.getElementById(`app`)), new URLSearchParams(location.search).has(`perf`) && h(() => import("../shared/perfLab.js").then((e2) => e2.mountPerfLab()), []);
