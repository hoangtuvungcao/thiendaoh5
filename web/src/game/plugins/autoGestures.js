// Thiên Kiếp Lục — src/game/plugins/autoGestures.js
export function autoGestures({ toggle, choose, schedule = setTimeout, cancel = clearTimeout }) {
  let timer = null, blocked = false, clicks = 0;
  const reset = () => {
    if (timer !== null) cancel(timer);
    timer = null;
    clicks = 0;
  };
  return {
    tap() {
      if (blocked) return;
      if (timer !== null) cancel(timer);
      clicks++;
      if (clicks === 3) {
        reset();
        blocked = true;
        choose("boss");
        timer = schedule(() => {
          timer = null;
          blocked = false;
        }, 300);
      } else timer = schedule(() => {
        const count = clicks;
        timer = null;
        clicks = 0;
        if (count === 2) choose("near");
        else toggle();
      }, 300);
    },
    hold() {
      reset();
      blocked = false;
      choose("player");
    },
    reset() {
      reset();
      blocked = false;
    }
  };
}
const bindings = /* @__PURE__ */ new Set();
if (typeof window !== "undefined") window.addEventListener("keydown", (event) => {
  if (event.code !== "KeyR" || event.target?.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(event.target?.tagName)) return;
  if (event.repeat) {
    event.preventDefault();
    event.stopImmediatePropagation();
    return;
  }
  for (const binding of bindings) binding.reset();
}, true);
export function bindAutoGestures(button, { toggle, choose }) {
  const gesture = autoGestures({ toggle: () => {
    if (!button.st.disabled) toggle();
  }, choose: (mode) => {
    if (!button.st.disabled) choose(mode);
  } });
  bindings.add(gesture);
  button.act = () => gesture.tap();
  const tooltip = button.holdFn;
  button.holdFn = () => {
    if (button.pressAt) {
      gesture.hold();
    } else tooltip?.();
  };
  const reset = () => gesture.reset();
  button.scene.game.events.on("blur", reset);
  button.c.once("destroy", () => {
    gesture.reset();
    bindings.delete(gesture);
    button.scene.game.events.off("blur", reset);
  });
}
