// Thiên Kiếp Lục — src/game/plugins/wsPing.js
import { net } from "../network/net.v4.js";
export let activePing = null;
export function startPing(onChange = () => {
}, connection = net) {
  const state = { text: "— ms", latestMs: null, samples: [], stop };
  let room, off, timer, pending, sequence = 0, stopped = false;
  const tag = `hud:${Math.random().toString(36).slice(2)}`;
  function changed() {
    if (!stopped) onChange(state);
  }
  function stop() {
    if (stopped) return;
    stopped = true;
    clearInterval(timer);
    off?.();
    if (activePing === state) activePing = null;
  }
  function tick() {
    if (document.visibilityState === "hidden") {
      pending = null;
      return;
    }
    const current = connection.room;
    if (current !== room) {
      off?.();
      room = current;
      pending = null;
      state.latestMs = null;
      state.text = "— ms";
      changed();
      off = room?.onMessage("pong", (data) => {
        if (document.visibilityState === "hidden") {
          pending = null;
          return;
        }
        if (!pending || data.localPing !== tag || data.seq !== pending.seq) return;
        const elapsed = performance.now() - pending.at;
        pending = null;
        state.latestMs = Math.round(elapsed);
        state.samples.push(elapsed);
        if (state.samples.length > 60) state.samples.shift();
        state.text = `${state.latestMs} ms`;
        changed();
      });
    }
    if (!room?.connection?.isOpen) {
      if (state.text !== "— ms") {
        state.text = "— ms";
        changed();
      }
      pending = null;
      return;
    }
    if (pending) {
      if (performance.now() - pending.at < 3e3) return;
      state.text = ">3000 ms";
      pending = null;
      changed();
    }
    pending = { seq: ++sequence, at: performance.now() };
    room.send("ping", { localPing: tag, seq: pending.seq });
  }
  activePing = state;
  timer = setInterval(tick, 1e3);
  return state;
}
