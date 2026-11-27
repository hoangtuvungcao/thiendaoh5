// Thiên Kiếp Lục — src/game/core/coach.js
import "../ui/canvasFlexLayoutNode.js";
function e(e2, t) {
  for (let e3 = t; e3; e3 = e3.parent) if (!e3.shown) return null;
  let n = t.c.getWorldTransformMatrix(), r = e2.game.canvas.getBoundingClientRect(), i = r.width / e2.scale.width;
  return new DOMRect(r.left + n.tx * i, r.top + n.ty * i, t.w * t.k * i, t.h * t.k * i);
}
export { e as t };
