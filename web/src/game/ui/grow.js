// Thiên Kiếp Lục — src/game/ui/grow.js
import { U as e, dt as t } from "../core/client.kd.js";
import { Ia as n, Yu as r, Zn as i } from "../data/maps.kd.js";
import { Ir as a } from "../data/activityDrops.kd.js";
import { d as o, g as s, h as ee, i as c, l, o as te, p as u } from "../data/growth.js";
import { _ as d } from "../core/t.kd.js";
import { c as f, i as p, r as m } from "../core/session.js";
import { o as h } from "../network/track.kd.js";
import { d as ne, f as g, p as _, u as v } from "../core/windows.kd.js";
import { a as y, n as b } from "../data/shared.kd.js";
import { s as x } from "../data/reward.kd.js";
import { B as S, Eo as C, Mo as w, To as re, Wo as T, Zo as ie, ar as ae, in as oe, jo as E, mt as D, o as O, sr as k, z as A } from "../network/net.kd.js";
import { qr as j } from "../data/item.kd.js";
var M = 9, N = () => y(m) >= M && !w(), P = () => N() ? `` : d(`ui.unlock.level`, { name: d(`ui.grow.tab`), level: b(M) });
function F(t2 = false) {
  e(() => {
    let e2 = S.bench;
    S.wait || !t2 && (S.err || e2 && e2.realm === m.realm && e2.day === te(Date.now(), n)) || (S.wait = true, S.err = false, O(`growBench`, {}), clearTimeout(A.id), A.id = window.setTimeout(() => {
      S.wait && (S.wait = false, S.err = true);
    }, 5e3));
  });
}
var I = () => {
  let e2 = S.bench;
  return !!e2 && e2.realm === m.realm && e2.n >= 30 && !!e2.total;
}, L = (e2) => {
  let t2 = I() ? S.bench.sys?.[e2.sys] : void 0;
  return t2 ? o(e2.ratio, t2) : null;
}, R = () => I() ? u(m.power ?? 0, S.bench.total) : null, z = /* @__PURE__ */ new Set([`congPhap`, `matTich`, `kinhMach`, `luyenThe`, `nguyenThan`, `linhCan`, `daoVuc`, `loiKiep`, `tinhTu`, `daoQua`]);
function B(e2) {
  if (z.has(e2)) return E(e2);
  switch (e2) {
    case `tamPhap`:
    case `linhNgo`:
      return C(`skills`);
    case `jade`:
      return !!m.equipment?.jade;
    case `pet`:
      return C(`companion`) && !!m.pets?.list.length;
    case `nurture`:
      return C(`companion`) && !!m.pets;
    case `ring`:
      return !!m.ring?.with;
    case `thuCu`:
      return y(m) >= 15 && !!m.pets?.list.length;
    case `sword`:
      return C(`sword`);
    case `menhLuan`:
      return C(`menhLuan`);
    case `giaVien`:
      return C(`giaVien`) && T();
    case `guildArt`:
      return !!m.guildArts && Object.keys(m.guildArts).length > 0;
    default:
      return true;
  }
}
function V() {
  let e2 = y(m), t2 = [];
  for (let n2 of z) {
    let r2 = re[n2];
    r2 && Number.isFinite(r2.level) && r2.level < 999 && r2.level > e2 && t2.push({ sys: n2, level: r2.level });
  }
  for (let [n2, r2] of [[`sword`, 15], [`menhLuan`, 54], [`thuCu`, 15], ...T() ? [[`giaVien`, i]] : []]) r2 > e2 && t2.push({ sys: n2, level: r2 });
  return t2.sort((e3, t3) => e3.level - t3.level).slice(0, 3);
}
var se = (e2) => d(`ui.grow.at`, { level: b(e2) }), H = { tamPhap: `ui.skill.tabTamPhap`, linhNgo: `ui.skill.tabTree`, enhance: `ui.smith.tab.enhance`, refine: `ui.smith.tab.refine`, gem: `ui.smith.tab.socket`, jade: `ui.win.jade`, pet: `ui.companion.tab.pet`, nurture: `ui.nurture.pet`, ring: `ui.grow.sys.ring`, thuCu: `ui.win.thuCu`, sword: `ui.win.sword`, menhLuan: `ui.win.menhLuan`, giaVien: `ui.win.giaVien`, guildArt: `ui.grow.sys.guildArt`, look: `ui.grow.sys.look`, attr: `ui.char.potential` }, U = (e2) => d(H[e2] ?? `ui.tl.tab.${e2}`), W = { tamPhap: `yin-yang`, linhNgo: `spell-book`, enhance: `anvil-impact`, refine: `stars-stack`, gem: `gems`, jade: `mac-ngoc-g1`, pet: `wolf-howl`, nurture: `boi-linh`, ring: `linked-rings`, thuCu: `thu-cu-linh-hoan`, sword: `phi-kiem`, menhLuan: `menh-luan`, giaVien: `gia-vien`, guildArt: `pagoda`, look: `laurels`, attr: `sparkles` }, G = (e2) => W[e2] ?? oe[e2] ?? `upgrade`, K = (e2) => e2 === `enhance` || e2 === `refine` || e2 === `gem`;
function q(e2) {
  e2.step?.at && ae(e2.step.at), k(e2.sys === `gem` ? `socket` : `up`, e2.sys === `gem` ? `fuse` : void 0);
}
function ce(e2, t2, n2, r2 = `tab`) {
  let i2 = e2.sys, a2 = e2.step?.at;
  if (h(`grow_go`, { sys: i2, rank: t2, ok: +!!e2.ok, src: r2 }), S.went = i2, i2 === `attr` || i2 === `look`) return n2(i2 === `attr` ? `attrs` : `titles`);
  if (_.windows.character = false, i2 === `canhGioi` || z.has(i2)) return ne(i2);
  switch (i2) {
    case `tamPhap`:
      return v();
    case `linhNgo`:
      return _.skillTab = `tree`, g(`skills`, true);
    case `enhance`:
    case `refine`:
    case `gem`:
      return q(e2), D(`luuThietThu`);
    case `jade`:
      return a2 ? j(a2, `od`) : void 0;
    case `pet`:
    case `nurture`:
    case `ring`:
      return x.view = i2 === `ring` ? `partner` : i2, g(`companion`, true);
    case `thuCu`:
      return g(`thuCu`, true);
    case `sword`:
      return g(`sword`, true);
    case `menhLuan`:
      return g(`menhLuan`, true);
    case `giaVien`:
      return ie();
    case `guildArt`:
      return g(`guild`, true);
  }
}
var le = () => h(`grow_open`, { src: `tab` });
function ue(e2) {
  N() && h(`grow_open`, { src: e2 }), _.charTab = N() ? `grow` : `attrs`, g(`character`, true);
}
var J = (e2) => e2.id === `@cn` ? m.tuLuyen?.cn ?? 0 : e2.id === `@dn` ? (m.dq?.dn ?? 0) + f(r) : f(e2.id), Y = (e2) => e2.kind === `free` || !!e2.step && (m.linhThach ?? 0) >= e2.step.lt && e2.step.needs.every((e3) => J(e3) >= e3.need), X = (e2) => s(e2.map((e3) => ({ ...e3, ok: Y(e3) })), (e3) => +(L(e3) === `low`)), de = 8, Z = null, Q = ``, fe = () => `${m.power ?? 0}|${m.realm}|${m.layer}|${m.attrFree ?? 0}|${c.filter(B).join()}`;
function* pe(e2, t2) {
  let n2 = yield e2, r2 = yield* l(e2, n2);
  for (let i2 of t2) r2.push(yield* ee(i2, e2, n2));
  return r2;
}
function $() {
  let e2 = Z;
  if (!e2) return;
  let t2 = performance.now(), n2 = e2.next, r2 = 0;
  for (let i3 = 0; !n2.done && (i3 === 0 || performance.now() - t2 + r2 <= de); i3++) {
    let t3 = performance.now();
    n2 = e2.it.next(a(n2.value)), r2 = performance.now() - t3;
  }
  let i2 = performance.now() - t2;
  if (e2.next = n2, e2.ms += i2, e2.slice = Math.max(e2.slice, i2), !n2.done) {
    requestAnimationFrame($);
    return;
  }
  Z = null, Q = e2.key, S.rows = n2.value, S.ver++, S.ms = Math.round(e2.ms * 10) / 10, S.slice = Math.round(e2.slice * 10) / 10;
}
function me() {
  e(() => {
    let e2 = fe();
    if (e2 === Q || Z?.key === e2 || !p()) return;
    let n2 = performance.now(), r2 = pe(t(m), c.filter(B));
    Z = { key: e2, it: r2, next: r2.next(NaN), ms: performance.now() - n2, slice: performance.now() - n2 }, requestAnimationFrame($);
  });
}
var he = () => {
  S.ver;
  let e2 = S.rows;
  return e2 ? X(e2).first[0] ?? null : null;
};
export { J as _, se as a, ue as b, G as c, N as d, R as f, me as g, he as h, I as i, P as l, le as m, F as n, X as o, V as p, K as r, ce as s, q as t, U as u, L as v, Y as y };
