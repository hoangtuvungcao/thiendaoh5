// Thiên Kiếp Lục — src/game/ui/fonts.kd.js
import { Q as e } from "./node.kd.js";
var t = e.split(`,`)[0].trim(), n = typeof document > `u` || !document.fonts ? Promise.resolve() : Promise.all([...[500, 700, 800, 900].map((e2) => `${e2} 16px ${t}`), `italic 900 16px ${t}`].map((e2) => document.fonts.load(e2, `Aaạ Ềỗ`))).then(() => void 0, () => void 0), r = `✦★☆◆◇◈▲▼▾▸▶◀●○→←↔⟶➜⇄⟳↻✓✗♥⚡⚔☠⌛≥≤≈≠≡⋮⋯☰⅓⅔⅕☱☲☳☴☵☶☷⟨⟩「」『』【】`;
function i() {
  let t2 = document.createElement(`canvas`).getContext(`2d`);
  if (t2) for (let n2 of [500, 700, 800, 900]) t2.font = `${n2} 16px ${e}`, t2.measureText(r);
}
n.then(() => {
  typeof document < `u` && document.fonts && i();
});
export { n as t };
