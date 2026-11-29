// Read the same live stores and controller as the native HUD after bootstrap.
import { r as character, t as session } from "../core/gameSessionStore.js";
import { o as bridge } from "../core/phaserSceneBridge.js";
import { f as windows } from "../core/windowManagerStore.js";
import { t as maps } from "../data/maps.js";
import { a as roomHolder, qo as economy, x as arena } from "../network/net.js";
import { v as goToMap } from "../core/worldMap.js";

export function getGameServiceContext() {
  const room = roomHolder.room;
  return {
    character,
    session,
    controller: bridge.scene?.ctrl,
    actor: room?.state?.players?.get(room.sessionId),
    npc: windows.npc?.id || windows.dialog?.npc,
    wallet: economy.wallet,
    arena: arena.msg,
    navigateMap(mapId) {
      if (!maps[mapId]) throw new Error("Bản đồ không tồn tại.");
      return goToMap(mapId, true);
    },
  };
}
