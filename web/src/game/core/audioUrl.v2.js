// Thiên Kiếp Lục — src/game/core/audioUrl.v2.js
import { S as e, T as t } from "../data/artIndex.v2.js";
var n = (n2, r = `mp3`) => {
  let i = e(n2);
  return i ? `${t}/assets/${n2}.${r}?v=${i}` : `/assets/${n2}.${r}`;
};
export { n as t };
