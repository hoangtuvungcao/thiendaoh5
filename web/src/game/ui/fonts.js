// Thiên Kiếp Lục — src/game/ui/fonts.js
import { $ as e } from "./canvasFlexLayoutNode.js";
var t = e.split(`,`)[0].trim(), n = typeof document > `u` || !document.fonts ? Promise.resolve() : Promise.all([...[500, 700, 800, 900].map((e2) => `${e2} 16px ${t}`), `italic 900 16px ${t}`].map((e2) => document.fonts.load(e2, `Aaạ Ềỗ`))).then(() => void 0, () => void 0), r = `✦★☆◆◇◈▲▼▾▸▶◀●○→←↔⟶➜⇄⟳↻✓✗♥⚡⚔☠⌛≥≤≈≠≡⋮⋯☰⅓⅔⅕☱☲☳☴☵☶☷⟨⟩`;
function i() {
  let t2 = document.createElement(`canvas`).getContext(`2d`);
  t2 && (t2.font = `500 16px ${e}`, t2.measureText(r));
}
n.then(() => {
  typeof document < `u` && document.fonts && i();
});
export { n as t };
