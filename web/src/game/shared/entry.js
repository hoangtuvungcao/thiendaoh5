// Thiên Kiếp Lục — src/game/shared/entry.js
import {win as modernWin} from '../windows/KyDuyen.js';
import {mountModern} from '../ui/modernWindowHost.js';
export {modernWin};
export const win={...modernWin,open:()=>false,mountModern};
