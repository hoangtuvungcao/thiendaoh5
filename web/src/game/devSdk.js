// Thiên Kiếp Lục — src/game/devSdk.js
import { t as session, r as character, u as serverNow, a as resetSession } from "./core/gameSessionStore.js";
import { o as bridge } from "./core/phaserSceneBridge.js";
import { t as enterWorld } from "./core/worldEntryBoot.js";
import { s as settings } from "./core/settings.js";
import { u as notify } from "./core/toastNoticeStore.js";
import { d as openWindow, u as openCultivation } from "./core/windowManagerStore.js";
import { o as send, vo as bossesState, a as roomHolder, st as autoNavigateTo, bt as teleportTo } from "./network/net.js";
import { m as monsters, t as maps } from "./data/maps.js";
import { Tl as quests } from "./data/tinhVuc.js";
import { t as itemNames } from "./data/vietnameseDisplayNames.js";
import { developerToolsEnabled, initDeveloperHooks } from "./plugins/customHooks.js";

export const TKL = {
  session,
  get character() {
    return character;
  },
  get me() {
    return character;
  },
  serverNow,
  resetSession,
  bridge,
  enterWorld,
  settings,
  notify,
  windows: {
    open: (name, force = true) => openWindow(name, force),
    openCultivation: (subTab) => openCultivation(subTab),
  },
  net: {
    send,
    roomHolder,
  },
  world: {
    bossesState,
    autoNavigateTo,
    teleportTo,
  },
  data: {
    monsters,
    maps,
    quests,
    itemNames,
  },
  ...(developerToolsEnabled ? {
    admin: {
      openInGame: () => window.dispatchEvent(new Event("tkl-admin-open")),
      openReactAdmin: () => window.dispatchEvent(new Event("tkl-react-admin-open")),
      openWebPortal: () => window.open("/admin", "_blank"),
    },
  } : {}),
};

window.TKL = TKL;
initDeveloperHooks(TKL);

// Lớp giao diện React 18 được gắn từ src/main.jsx sau khi game khởi động xong.

export default TKL;
