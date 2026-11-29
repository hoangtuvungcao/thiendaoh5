// Thiên Kiếp Lục — src/game/core/worldEntryBoot.js
import { showOpeningNotice } from "../plugins/openingNotice.js";
const __vite__mapDeps = () => [];
import { va as e, ya as t } from "../data/maps.js";
import { t as n } from "./preloadHelper.v3.js";
import { T as r } from "./i18nTranslator.js";
import { n as i, t as a } from "./gameSessionStore.js";
import { n as o, o as s, r as c, s as l, t as u } from "../network/api.js";
import { r as d, t as f } from "./clientHotReload.js";
import { i as p, r as m } from "../engine/warmArt.js";
import { i as h, s as g } from "../screens/SectShowcaseLoginScene.js";
import { c as _, n as v } from "../screens/bootSplash.js";
import { a as y, c as b, d as x, i as S, m as C, n as w, t as T, setAccountMetadata } from "../screens/LoginAndServerGateScreen.js";
import { d as E, s as D } from "../screens/gamota.js";
import { requestMobilePlayDisplay } from "./orientation.js";
async function O(i2 = {}) {
  if (i2.enter) void requestMobilePlayDisplay();
  if (i2.enter && await showOpeningNotice()) return;
  if (o.geo().catch(() => {
  }), s.get() || v(g()), await x() && (await w(), i2.enter && !s.get())) try {
    await S(i2.aid);
  } catch (e2) {
    a.error = e2 instanceof T ? `` : c(e2), a.screen = `login`;
    return;
  }
  if (y.on && !i2.enter) {
    a.screen = `login`;
    return;
  }
  if (!s.get()) {
    await document.fonts.ready, a.screen = `login`;
    return;
  }
  let p2 = n(() => import("../network/net.v3.js"), []);
  for (let i3 = 1e3, m2 = !!y.account; ; i3 = Math.min(i3 * 2, 4e3)) try {
    let i4 = await o.me();
    !y.on && `account` in i4 && setAccountMetadata(i4.account);
    if (t(i4.open), e(i4.sectsOff), i4.character) {
      let [e2, t2] = await Promise.all([p2, n(() => import("../hud/lines.v3.js"), [])]);
      await e2.enterWorld(i4.character.map, i4.character.instance || ``, ``, t2.rememberedLine(i4.character.map)), D(i4.character.name);
    } else {
      try {
        await r();
      } catch {
        a.error = { k: `ui.settings.langFail` }, a.screen = `login`;
        return;
      }
      a.screen = `create`;
    }
    return;
  } catch (e2) {
    if (e2 instanceof u && l(e2.status)) {
      if (await new Promise((e3) => setTimeout(e3, i3)), await d() && f()) return;
      continue;
    }
    if (e2 instanceof u && e2.status === 401 && (s.clear(), m2)) {
      m2 = false;
      try {
        await S();
        continue;
      } catch {
      }
    }
    a.error = c(e2), a.screen = `login`;
    if (e2?.code === `ACCOUNT_BANNED`) {
      if (window.__tklBanUiReady) a.error = ``;
      window.dispatchEvent(new CustomEvent(`tkl-account-banned`, { detail: e2.message }));
    }
    return;
  }
}
async function k() {
  let e2 = h(), t2 = e2.url;
  (a.screen === `loading` || a.screen === `game`) && (await Promise.race([Promise.all(g().map(m)), new Promise((e3) => setTimeout(e3, 1500))]), _(t2, e2.focus)), p(t2), await i();
}
async function A() {
  y.on ? b() : (s.clear(), setAccountMetadata(null)), await k(), y.on && x(true);
}
async function j() {
  C(), E(), await k(), y.on && x(true);
}
export { A as n, j as r, O as t };
