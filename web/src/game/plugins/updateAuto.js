// Thiên Kiếp Lục — src/game/plugins/updateAuto.js
export function autoSnapshot(character) {
  return { name: character.name, auto: character.auto === true };
}
export async function restoreUpdateAuto(saved, { session, character, send, now = Date.now, wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms)) }) {
  if (saved.auto !== true || !saved.name) return;
  const deadline = now() + 12e4;
  while (now() < deadline) {
    if (session.screen === "game" && character.name) {
      if (character.name === saved.name && character.auto !== true && character.hp > 0) send("auto", { on: true });
      return;
    }
    if (!["boot", "loading", "game"].includes(session.screen)) return;
    await wait(100);
  }
}
