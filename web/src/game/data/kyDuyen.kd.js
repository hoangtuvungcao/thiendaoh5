// Thiên Kiếp Lục — src/game/data/kyDuyen.kd.js
export { D as A, L as B, b as C, w as D, C as E, M as F, H as G, z as H, N as I, G as J, U as K, P as L, k as M, A as N, T as O, j as P, F as R, S as T, B as U, R as V, V as W, h as _, a, v as b, l as d, u as f, m as g, p as h, i, O as j, E as k, s as l, f as m, n, d as p, W as q, r, o as s, t, c as u, g as v, x as w, y as x, _ as y, I as z } from "./kyDuyen.js";
export const S = (e) => e.prem?.peak ? 0 : e.prem?.top ? 1 : e.prem ? 2 : 3;
export const o = (e, t2) => S(e) - S(t2) || (t2.prem?.from ?? "").localeCompare(e.prem?.from ?? "");
export const c = (e, t2) => !t2.gender || t2.gender === e.appearance?.gender;
