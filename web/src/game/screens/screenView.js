// Thiên Kiếp Lục — src/game/screens/screenView.js
import { o as e, r as t } from "../network/track.js";
var n = ``, r = ``;
function i(i2) {
  i2 !== n && (t(`screen_change`), e(`screen_view`, { screen_name: i2, previous_screen: n }), r = n, n = i2);
}
var a = (e2) => n === e2 ? r : n;
export { i as n, a as t };
