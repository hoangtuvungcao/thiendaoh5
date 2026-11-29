const overlays = ["hudTop", "loading"];

const isWindow = (scene) => scene.sys.settings.key.startsWith("win:") && !scene.sys.isSleeping();

// Most frames already have the right order. Verify it without sorting or
// moving scenes; either window engine may have changed the shared scene list.
export function syncWindowSceneOrder(manager, z = {}) {
  let inTop = false, overlay = -1, previousZ = -Infinity, needsOrder = false;
  for (const scene of manager.scenes) {
    const key = scene.sys.settings.key;
    if (isWindow(scene)) {
      const value = z[key.slice(4)] ?? 0;
      if (overlay >= 0 || value < previousZ) {
        needsOrder = true;
        break;
      }
      previousZ = value;
      inTop = true;
    } else {
      const index = overlays.indexOf(key);
      if (index >= 0) {
        if (index < overlay) {
          needsOrder = true;
          break;
        }
        overlay = index;
        inTop = true;
      } else if (inTop) {
        needsOrder = true;
        break;
      }
    }
  }
  if (!needsOrder) return false;

  const windows = manager.scenes.filter(isWindow);
  windows.sort((a, b) => (z[a.sys.settings.key.slice(4)] ?? 0) - (z[b.sys.settings.key.slice(4)] ?? 0));
  for (const scene of windows) manager.bringToTop(scene.sys.settings.key);
  for (const key of overlays) if (manager.getScene(key)) manager.bringToTop(key);
  return true;
}
