// Thiên Kiếp Lục — src/game/ui/modernWindowHost.js
import { win as kyDuyen } from "../windows/KyDuyen.js";
import { win as inspect } from "../windows/Inspect.js";
import { win as rank } from "../windows/Rank.js";
import { win as character } from "../windows/Character.kd.js";
import { r as mountWindows } from "./window.kd.js";
import { I as effectRoot } from "./layout.kd.js";
import { f as ui } from "../core/windowManagerStore.js";
import { syncWindowSceneOrder } from "./windowSceneOrder.js";
export function mountModern(game) {
  let unmount;
  const disposeRoot = effectRoot(() => {
    unmount = mountWindows(game, [kyDuyen, character, rank, inspect]);
  });
  const order = () => syncWindowSceneOrder(game.scene, ui.z);
  game.events.on("poststep", order);
  return () => {
    game.events.off("poststep", order);
    unmount?.();
    disposeRoot();
  };
}
