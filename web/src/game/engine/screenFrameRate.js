// Screen artwork can be expensive on its first visit. A short load must not
// permanently lock the character selector to 30 FPS for the rest of the visit.
export function createScreenFrameRate(now = performance.now()) {
  let target = 60, frames = 0, at = now, slow = 0, steady = 0;
  let settleUntil = now + 2000, retryAt = now + 10000;
  function reset(time) {
    target = 60, frames = 0, at = time, slow = 0, steady = 0;
    settleUntil = time + 2000, retryAt = time + 10000;
  }
  return {
    get target() { return target; },
    frame() { frames++; },
    reset,
    sample(time, active, visible) {
      if (!active || !visible || time <= at) {
        reset(time);
        return;
      }
      const fps = frames * 1000 / (time - at);
      frames = 0, at = time;
      if (time < settleUntil) return;
      if (target === 60) {
        slow = fps < 45 ? slow + 1 : 0;
        if (slow >= 4) target = 30, steady = 0, retryAt = time + 10000;
      } else {
        steady = fps >= 27 ? steady + 1 : 0;
        if (steady >= 8 && time >= retryAt) reset(time);
      }
    },
  };
}
