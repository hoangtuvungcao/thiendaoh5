// Thiên Kiếp Lục — src/game/shared/inspectEntry.js
import {win as modernWin} from '../windows/Inspect.js';
import {mountModern} from '../ui/modernWindowHost.js';
export {modernWin};
export const win={...modernWin,open:()=>false,mountModern};
