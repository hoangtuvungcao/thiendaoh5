// Thiên Kiếp Lục — src/game/network/net.kd.js
export { Jn as $n, E as A, mo as Ao, wt as At, wo as Bo, C as D, xt as Dt, S as E, uo as Eo, j as F, An as Fn, yo as Fo, Bn as Gn, rr as Gr, Bt as Gt, I as H, M as I, ya as Ia, bo as Io, Mo as Jo, ir as Kr, jt as Lt, ha as Ma, go as Mo, k as N, w as O, fo as Oo, A as P, kn as Pn, vo as Po, Io as Qo, P as R, xa as Ra, Nn as Rn, gt as St, yt as Tt, Rn as Un, F as V, $n as Vr, Oo as Wo, Fo as Zo, lr as Zr, dt as _t, a, xi as ar, Ja as do, Yn as er, J as et, ot as ft, dn as gn, lt as ht, Ho as is, ma as ja, ho as jo, Tt as jt, Ct as kt, Ka as lo, ct as mt, Bo as ns, o, Ua as oo, Si as or, st as pt, jo as qo, ar as qr, Wa as so, Ci as sr, zo as ts, it as ut, ft as vt, oa as wa, co as wo, pt as yt, Sa as za } from "./net.js";
export { sa as Ta, bn as Tn, fa as ka, lo as To, $t as in } from "./net.js";
import { $ as reactive } from "../core/client.kd.js";
export const B = reactive({ bench: null, wait: false, err: false, rows: null, ver: 0, ms: 0, slice: 0, went: "" });
export const z = { id: 0 };
window.addEventListener("tkl-grow-bench", (event) => {
  B.bench = event.detail;
  B.wait = false;
  B.err = false;
  B.ver++;
  clearTimeout(z.id);
});
export { Ln as Hn, qn as Qn } from "./net.js";
export { Z as rt } from "./net.js";
