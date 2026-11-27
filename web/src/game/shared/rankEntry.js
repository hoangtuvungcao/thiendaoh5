// Thiên Kiếp Lục — src/game/shared/rankEntry.js
import {win as modernWin} from '../windows/Rank.js';
import {mountModern} from '../ui/modernWindowHost.js';
export {modernWin};
export const win={...modernWin,open:()=>false,mountModern};
