// Thiên Kiếp Lục — src/game/ui/theme.js
var e = { navy950: `#0f1626`, navy900: `#1d2a48`, navy800: `#2c4474`, navy700: `#3a5c9a`, navy600: `#4b74bd`, navy500: `#5d86cf`, navy300: `#93b4e9`, navy200: `#b6d0f6`, ink900: `#1f2a44`, ink800: `#2f3b59`, ink700: `#3f4d6e`, ink600: `#4a5876`, ink500: `#55627f`, ink400: `#6c7894`, sky50: `#fbfcff`, sky100: `#f4f7fd`, sky200: `#e4ebf7`, sky300: `#d4def0`, sky400: `#b5c3df`, sky500: `#9aaccf`, sky600: `#6f88b8`, blue500: `#2f6fd6`, gold100: `#fff6d8`, gold200: `#ffe39a`, gold300: `#f9c95f`, gold400: `#f2b134`, gold500: `#e09a18`, gold600: `#c48512`, gold700: `#a8700a`, gold800: `#8a5a00`, jade300: `#7ee3ad`, jade400: `#4ccb8a`, jade500: `#2fa866`, jade600: `#268b55`, rose200: `#ffd0d0`, rose500: `#e04040`, rose600: `#d63a3a`, rose700: `#9a2424`, purple600: `#9a3a86`, up: `#1f9a52`, navy400: `#6f98dc`, sky150: `#eef2fa`, sky700: `#5a74a6`, gold900: `#3a2400`, jade100: `#e6fff2`, jade200: `#b4f5d2`, jade700: `#1d6e44`, jade900: `#0d2a1a`, rose100: `#fff1f1`, pink500: `#e86d9b`, pink600: `#d4568a`, success: `#1f8a5a`, warn: `#a86a00`, danger: `#c8352a`, shade: `rgb(20 30 60`, powerRim: `#ffd36b`, powerInk: `#6b2a06`, powerLabel: `#ffe27a`, powerLabelInk: `#8a2b05`, tvSys: `#2b3a8f`, tvSysCore: `#eef2ff` }, t = (e2) => `rgba(20, 30, 60, ${e2})`, n = `rgba(44,68,116,0.8)`, r = { sm: 4, md: 6, lg: 9, xl: 12, x2: 16, pill: 999 }, i = { wide: { micro: 10.5, microSm: 10, xs: 11.5, sm: 13, md: 13, lg: 15, xl: 17, x2: 20, x3: 26 }, tablet: { micro: 9.5, microSm: 9, xs: 10.5, sm: 12, md: 12, lg: 14, xl: 16, x2: 18, x3: 24 }, narrow: { micro: 9.5, microSm: 9, xs: 9.5, sm: 10.5, md: 10.5, lg: 11.5, xl: 13, x2: 15.5, x3: 20.5 } }, a = [[15, `xs`], [19, `md`], [23, `lg`], [29, `xl`], [40, `x2`]], o = (e2, t2 = false) => a.find(([n2]) => e2 < (t2 ? n2 / 1.25 : n2))?.[1] ?? `x3`, s = `"M PLUS Rounded 1c", system-ui, sans-serif`, c = { hp: [`#ffaaaa`, e.rose500, e.rose700], mp: [`#b0d4ff`, `#3a7be0`, `#23509e`], tv: [`#fff4a8`, `#f0c030`, `#b8880a`], cast: [`#d2e8ff`, `#5fa8f0`, `#3a7be0`], ma: [`#ffd27a`, `#e0602a`, `#8e1f22`], boss: [`#ff9a8a`, e.rose600, `#8a1c14`] }, l = (e2, t2) => {
  let n2 = parseInt(e2.slice(1, 7), 16);
  return `rgba(${n2 >> 16 & 255}, ${n2 >> 8 & 255}, ${n2 & 255}, ${t2})`;
};
function u(e2, t2, n2) {
  let r2 = parseInt(e2.slice(1, 7), 16), i2 = parseInt(n2.slice(1, 7), 16), a2 = t2 / 100, o2 = (e3) => Math.round((r2 >> e3 & 255) * a2 + (i2 >> e3 & 255) * (1 - a2));
  return `#${(o2(16) << 16 | o2(8) << 8 | o2(0)).toString(16).padStart(6, `0`)}`;
}
var d = (t2) => t2 && t2.startsWith(`#`) ? u(t2, 55, e.ink900) : e.ink900;
function f(e2, t2) {
  let n2 = (e3) => {
    let t3 = parseInt(e3.slice(1, 7), 16), n3 = (e4) => {
      let n4 = (t3 >> e4 & 255) / 255;
      return n4 <= 0.03928 ? n4 / 12.92 : ((n4 + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * n3(16) + 0.7152 * n3(8) + 0.0722 * n3(0);
  }, [r2, i2] = [n2(e2), n2(t2)].sort((e3, t3) => t3 - e3);
  return (r2 + 0.05) / (i2 + 0.05);
}
function p(e2, t2, n2, r2 = `#ffffff`, i2 = 4.5) {
  for (let a2 = t2; a2 > 0; a2 -= 2) {
    let t3 = u(e2, a2, n2);
    if (f(t3, r2) >= i2) return t3;
  }
  return n2;
}
export { n as a, o as c, l as d, t as f, i, u as l, e as n, r as o, d as p, s as r, f as s, c as t, p as u };
