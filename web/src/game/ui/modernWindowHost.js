// Thiên Kiếp Lục — src/game/ui/modernWindowHost.js
import { win as kyDuyen } from "../windows/KyDuyen.js";
import { win as inspect } from "../windows/Inspect.js";
import { win as rank } from "../windows/Rank.js";
import { win as character } from "../windows/Character.kd.js";
import { r as mountWindows } from "./window.kd.js";
import { I as effectRoot } from "./layout.kd.js";
import { f as ui } from "../core/windowManagerStore.js";
export function mountModern(game) {
  let unmount;
  const disposeRoot = effectRoot(() => {
    unmount = mountWindows(game, [kyDuyen, character, rank, inspect]);
  });
  const order = () => {
    const scenes = game.scene.scenes.filter((scene) => scene.sys.settings.key.startsWith("win:") && !scene.sys.isSleeping());
    scenes.sort((a, b) => (ui.z[a.sys.settings.key.slice(4)] ?? 0) - (ui.z[b.sys.settings.key.slice(4)] ?? 0));
    for (const scene of scenes) game.scene.bringToTop(scene.sys.settings.key);
    for (const id of ["hudTop", "loading"]) if (game.scene.getScene(id)) game.scene.bringToTop(id);
  };
  game.events.on("poststep", order);
  return () => {
    game.events.off("poststep", order);
    unmount?.();
    disposeRoot();
  };
}
