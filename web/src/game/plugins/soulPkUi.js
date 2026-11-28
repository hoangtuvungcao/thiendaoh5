// Thiên Kiếp Lục — src/game/plugins/soulPkUi.js
let active = null, seenKey = "";
export function installSoulPkUi(room) {
  active = room;
  seenKey = "";
  window.__tklSoulInfo = { karma: 0 };
  let timer;
  room.onMessage("soulInfo", (data) => {
    if (active !== room) return;
    if (data.enabled === false) clearInterval(timer);
    window.__tklSoulInfo = data;
    window.dispatchEvent(new Event("tkl-soul-status"));
    const hold = data.wait ?? data.jail;
    const key = hold ? `${hold.id}:${data.wait ? "wait" : "jail"}` : "";
    if (key && key !== seenKey) {
      import("../core/windowManagerStore.js").then(({ d: open }) => {
        if (active === room && (window.__tklSoulInfo.wait ?? window.__tklSoulInfo.jail)?.id === hold.id) open("soul", true);
      });
    }
    seenKey = key;
  });
  timer = setInterval(() => {
    if (active !== room) {
      clearInterval(timer);
      return;
    }
    room.send("soulInfo");
  }, 2e3);
  room.onLeave(() => {
    clearInterval(timer);
    if (active === room) {
      active = null;
      seenKey = "";
      window.__tklSoulInfo = { karma: 0 };
      window.dispatchEvent(new Event("tkl-soul-status"));
      import("../core/windowManagerStore.js").then(({ d: open }) => {
        if (!active) open("soul", false);
      });
    }
  });
  window.__tklSoulCommand = (name, p = {}) => active?.send(name, p);
  room.send("soulInfo");
}
