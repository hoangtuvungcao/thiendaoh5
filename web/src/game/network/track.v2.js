// Thiên Kiếp Lục — src/game/network/track.v2.js
import { $ as e, V as t, rt as n, tt as r } from "../core/client.js";
import { _n as i } from "../data/nguyenThan.js";
import { x as a } from "../data/artIndex.v2.js";
import { t as o } from "../core/audioUrl.v2.js";
import { c as s, l as c, p as l } from "../core/settings.js";
import { s as u } from "../core/gameSessionStore.js";
import { t as d } from "../core/version.js";
import { hasBundledAmbientAudio } from "../shared/ambientAudio.js";
var f = { gong: [0, 2, 4, 7, 9], shang: [0, 2, 5, 7, 10], jue: [0, 3, 5, 8, 10], zhi: [0, 2, 5, 7, 9], yu: [0, 3, 5, 7, 10], hira: [0, 2, 3, 7, 8] }, p = (e2) => 240 / e2.bpm, ee = [[0, 2, 1, 3, 2, 4, 3, 0], [0, 1, 2, 1, 3, 2, 1, 0], [2, 3, 4, 3, 2, 1, 2, 0], [0, 3, 2, 4, 3, 1, 2, 0]], te = [-2, -1, -1, -1, 0, 1, 1, 1, 2], m = { title: { root: 60, scale: `gong`, bpm: 66, density: 0.36, flute: 0.5, bell: 0.35, drone: true, drum: false, seed: 11 }, vanKhe: { root: 57, scale: `yu`, bpm: 52, density: 0.22, flute: 0.6, bell: 0.55, drone: true, drum: false, seed: 23 }, lacPhong: { root: 62, scale: `gong`, bpm: 84, density: 0.52, flute: 0.35, bell: 0.15, drone: false, drum: false, seed: 37 }, bichThao: { root: 64, scale: `zhi`, bpm: 74, density: 0.42, flute: 0.5, bell: 0.1, drone: false, drum: false, seed: 41 }, meVu: { root: 62, scale: `jue`, bpm: 58, density: 0.28, flute: 0.7, bell: 0.4, drone: true, drum: false, seed: 53 }, hacThach: { root: 57, scale: `shang`, bpm: 68, density: 0.3, flute: 0.25, bell: 0.3, drone: true, drum: true, seed: 61 }, huyetTrach: { root: 55, scale: `hira`, bpm: 56, density: 0.2, flute: 0.3, bell: 0.45, drone: true, drum: false, seed: 73 }, coMo: { root: 52, scale: `hira`, bpm: 48, density: 0.15, flute: 0.2, bell: 0.6, drone: true, drum: false, seed: 89 }, namCuong: { root: 59, scale: `zhi`, bpm: 64, density: 0.34, flute: 0.65, bell: 0.2, drone: true, drum: true, seed: 111 }, cuuU: { root: 47, scale: `hira`, bpm: 50, density: 0.14, flute: 0.12, bell: 0.6, drone: true, drum: false, seed: 123 }, tuyetLinh: { root: 50, scale: `yu`, bpm: 58, density: 0.22, flute: 0.5, bell: 0.35, drone: true, drum: false, seed: 131 }, bangCung: { root: 53, scale: `hira`, bpm: 48, density: 0.12, flute: 0.2, bell: 0.7, drone: true, drum: false, seed: 143 }, thienMon: { root: 62, scale: `zhi`, bpm: 66, density: 0.3, flute: 0.7, bell: 0.45, drone: true, drum: false, seed: 157 }, loiKiep: { root: 45, scale: `hira`, bpm: 78, density: 0.36, flute: 0.25, bell: 0.3, drone: true, drum: true, seed: 169 }, kiepVan: { root: 48, scale: `hira`, bpm: 72, density: 0.3, flute: 0.3, bell: 0.4, drone: true, drum: true, seed: 181 }, phiThang: { root: 64, scale: `yu`, bpm: 54, density: 0.2, flute: 0.6, bell: 0.7, drone: true, drum: false, seed: 193 }, huKhong: { root: 59, scale: `yu`, bpm: 50, density: 0.16, flute: 0.45, bell: 0.75, drone: true, drum: false, seed: 205 }, honDon: { root: 46, scale: `hira`, bpm: 60, density: 0.24, flute: 0.3, bell: 0.55, drone: true, drum: true, seed: 217 }, lietThien: { root: 57, scale: `zhi`, bpm: 56, density: 0.22, flute: 0.65, bell: 0.35, drone: true, drum: false, seed: 229 }, coThanh: { root: 50, scale: `shang`, bpm: 52, density: 0.18, flute: 0.25, bell: 0.6, drone: true, drum: true, seed: 241 }, loiNguc: { root: 47, scale: `hira`, bpm: 70, density: 0.26, flute: 0.2, bell: 0.5, drone: true, drum: true, seed: 253 }, kiepHoa: { root: 45, scale: `shang`, bpm: 58, density: 0.2, flute: 0.35, bell: 0.3, drone: true, drum: true, seed: 263 }, doanTien: { root: 62, scale: `gong`, bpm: 60, density: 0.24, flute: 0.65, bell: 0.55, drone: true, drum: false, seed: 271 }, thienHa: { root: 57, scale: `yu`, bpm: 52, density: 0.18, flute: 0.4, bell: 0.7, drone: true, drum: false, seed: 283 }, quangHan: { root: 64, scale: `yu`, bpm: 54, density: 0.2, flute: 0.5, bell: 0.75, drone: true, drum: false, seed: 293 }, nguyetTam: { root: 52, scale: `shang`, bpm: 62, density: 0.24, flute: 0.35, bell: 0.55, drone: true, drum: true, seed: 307 }, nvTuVan: { root: 55, scale: `shang`, bpm: 76, density: 0.28, flute: 0.45, bell: 0.35, drone: true, drum: true, seed: 401 }, nvTuHa: { root: 53, scale: `yu`, bpm: 58, density: 0.22, flute: 0.3, bell: 0.7, drone: true, drum: false, seed: 402 }, nvDoanThien: { root: 50, scale: `shang`, bpm: 84, density: 0.3, flute: 0.2, bell: 0.3, drone: true, drum: true, seed: 403 }, chienTruong: { root: 57, scale: `shang`, bpm: 92, density: 0.34, flute: 0.2, bell: 0.2, drone: true, drum: true, seed: 97 }, tinhVucChien: { root: 62, scale: `yu`, bpm: 96, density: 0.32, flute: 0.25, bell: 0.45, drone: true, drum: true, seed: 131 }, matThat: { root: 50, scale: `hira`, bpm: 66, density: 0.22, flute: 0.15, bell: 0.45, drone: true, drum: true, seed: 103 }, tranYeuThap: { root: 48, scale: `hira`, bpm: 72, density: 0.26, flute: 0.15, bell: 0.5, drone: true, drum: true, seed: 229 }, tienMinhDai: { root: 60, scale: `gong`, bpm: 96, density: 0.38, flute: 0.35, bell: 0.3, drone: true, drum: true, seed: 311 }, phongThanCoDia: { root: 55, scale: `shang`, bpm: 88, density: 0.34, flute: 0.25, bell: 0.25, drone: true, drum: true, seed: 337 }, siegeCamp: { root: 57, scale: `jue`, bpm: 92, density: 0.34, flute: 0.35, bell: 0.3, drone: true, drum: true, seed: 431 }, siegeTown: { root: 55, scale: `shang`, bpm: 96, density: 0.38, flute: 0.3, bell: 0.3, drone: true, drum: true, seed: 433 }, siegeCity: { root: 53, scale: `gong`, bpm: 100, density: 0.42, flute: 0.3, bell: 0.35, drone: true, drum: true, seed: 439 }, luanKiemDai: { root: 62, scale: `gong`, bpm: 84, density: 0.3, flute: 0.45, bell: 0.35, drone: true, drum: true, seed: 359 }, dienVoTruong: { root: 60, scale: `shang`, bpm: 92, density: 0.36, flute: 0.5, bell: 0.3, drone: true, drum: true, seed: 443 }, chuyenMonDai: { root: 62, scale: `gong`, bpm: 76, density: 0.26, flute: 0.5, bell: 0.4, drone: true, drum: true, seed: 467 }, tongMonDia: { root: 57, scale: `yu`, bpm: 60, density: 0.26, flute: 0.6, bell: 0.4, drone: true, drum: false, seed: 353 }, dongPhu: { root: 60, scale: `yu`, bpm: 58, density: 0.22, flute: 0.55, bell: 0.45, drone: true, drum: false, seed: 461 }, dongPhuTinh: { root: 62, scale: `yu`, bpm: 54, density: 0.2, flute: 0.4, bell: 0.6, drone: true, drum: false, seed: 462 }, dongPhuTuyet: { root: 59, scale: `yu`, bpm: 52, density: 0.18, flute: 0.5, bell: 0.5, drone: true, drum: false, seed: 463 }, dongPhuThu: { root: 57, scale: `yu`, bpm: 60, density: 0.24, flute: 0.6, bell: 0.35, drone: true, drum: false, seed: 464 }, hoangLang1: { root: 52, scale: `shang`, bpm: 80, density: 0.3, flute: 0.2, bell: 0.35, drone: true, drum: true, seed: 401 }, hoangLang2: { root: 55, scale: `hira`, bpm: 70, density: 0.24, flute: 0.2, bell: 0.6, drone: true, drum: true, seed: 409 }, hoangLang3: { root: 48, scale: `shang`, bpm: 66, density: 0.22, flute: 0.15, bell: 0.55, drone: true, drum: true, seed: 419 }, hoangLangBiKho: { root: 50, scale: `hira`, bpm: 92, density: 0.34, flute: 0.15, bell: 0.45, drone: true, drum: true, seed: 431 }, tinhKhu: { root: 55, scale: `yu`, bpm: 76, density: 0.3, flute: 0.3, bell: 0.6, drone: true, drum: true, seed: 487 }, tinhKieu: { root: 57, scale: `shang`, bpm: 72, density: 0.26, flute: 0.45, bell: 0.45, drone: true, drum: true, seed: 503 }, smThaiHu: { root: 62, scale: `gong`, bpm: 66, density: 0.24, flute: 0.6, bell: 0.35, drone: true, drum: false, seed: 509 } };
for (let [e2, [t2, n2]] of [[`smTinhLien`, `dongPhu`], [`smViemHoang`, `hacThach`], [`smUMinh`, `nguyetTam`], [`smVanCo`, `namCuong`], [`smMiAnh`, `lacPhong`], [`smThienCo`, `hacThach`], [`smTuLa`, `cuuU`], [`smBangTam`, `bangCung`], [`smBiNgan`, `vanKhe`], [`smBatCuc`, `hacThach`], [`smNguThi`, `huyetTrach`], [`smThanhTruc`, `dongPhu`], [`smHacGiao`, `bichThao`], [`smMinhDuc`, `dongPhu`], [`smThaiAm`, `quangHan`]].entries()) m[t2] = { ...m[n2], seed: 511 + e2 };
var ne = (e2) => m[e2] ?? m.title;
function h(e2, t2) {
  let n2 = f[e2.scale];
  return e2.root + 12 * Math.floor(t2 / 5) + n2[(t2 % 5 + 5) % 5];
}
function re(e2, t2, n2 = 0) {
  let r2 = (t2 % 8 + 8) % 8, a2 = i(e2.seed * 1009 + r2 * 17 + Math.floor(t2 / 8) % 4 * 131), o2 = [], s2 = ee[e2.seed % ee.length][r2] + (a2() < 0.25 ? 5 : 0), c2 = Math.min(1, e2.density * (1 + n2 * 0.8)), l2 = s2;
  for (let t3 = 0; t3 < 8; t3++) {
    let n3 = t3 % 4 == 0 ? 1 : t3 % 2 == 0 ? 0.75 : 0.5;
    if (a2() > c2 * n3 * 1.4) continue;
    let r3 = te[Math.floor(a2() * te.length)];
    Math.abs(l2 - s2) > 3 && (r3 = Math.sign(s2 - l2)), l2 = Math.max(-2, Math.min(9, l2 + r3)), o2.push({ t: t3 / 2, dur: 1, midi: h(e2, l2), vel: 0.45 + a2() * 0.4, kind: `pluck` });
  }
  if (r2 === 7) {
    for (let e3 = o2.length - 1; e3 >= 0; e3--) o2[e3].t >= 3 && o2.splice(e3, 1);
    o2.push({ t: 3, dur: 1.5, midi: h(e2, 0), vel: 0.8, kind: `pluck` });
  }
  if (r2 % 2 == 1 && a2() < e2.flute) {
    let t3 = 1 + Math.floor(a2() * 2);
    for (let n3 = 0; n3 < t3; n3++) {
      let t4 = n3 === 0 ? Math.floor(a2() * 2) : 2;
      o2.push({ t: t4, dur: 2 + a2() * 1.5, midi: h(e2, Math.min(9, s2 + 5 + (a2() < 0.5 ? 0 : 2))), vel: 0.55, kind: `flute` });
    }
  }
  return (r2 === 0 || r2 === 4) && a2() < e2.bell * (r2 === 0 ? 1 : 0.5) && o2.push({ t: 0, dur: 8, midi: h(e2, 5), vel: 0.5, kind: `bell` }), e2.drone && (r2 === 0 || r2 === 4) && (o2.push({ t: 0, dur: 16, midi: e2.root - 24, vel: 0.4, kind: `drone` }), o2.push({ t: 0, dur: 16, midi: e2.root - 24 + 7, vel: 0.28, kind: `drone` })), n2 >= 0.5 ? (o2.push({ t: 0, dur: 1, midi: 0, vel: 0.95, kind: `drum` }, { t: 2, dur: 1, midi: 0, vel: 0.7, kind: `drum` }), n2 >= 0.8 && o2.push({ t: 1.5, dur: 0.5, midi: 0, vel: 0.5, kind: `rim` }, { t: 3.5, dur: 0.5, midi: 0, vel: 0.5, kind: `rim` })) : e2.drum && o2.push({ t: 0, dur: 1, midi: 0, vel: 0.45, kind: `drum` }), o2.sort((e3, t3) => e3.t - t3.t);
}
var g = (e2) => 440 * 2 ** ((e2 - 69) / 12), _ = 1e-4;
function ie(e2, t2, n2, r2, i2) {
  e2.setValueAtTime(_, t2), e2.linearRampToValueAtTime(r2, t2 + Math.max(1e-3, n2)), e2.exponentialRampToValueAtTime(_, t2 + n2 + i2);
}
function v(e2, t2, n2, r2) {
  let i2 = e2.ac.createOscillator(), a2 = e2.ac.createGain();
  i2.type = r2.type ?? `sine`, i2.frequency.setValueAtTime(r2.f, n2), r2.to && i2.frequency.exponentialRampToValueAtTime(Math.max(1, r2.to), n2 + (r2.a ?? 0) + r2.d), r2.detune && (i2.detune.value = r2.detune), ie(a2.gain, n2, r2.a ?? 2e-3, r2.peak, r2.d);
  let o2 = i2;
  if (r2.lp) {
    let t3 = e2.ac.createBiquadFilter();
    t3.type = `lowpass`, t3.frequency.value = r2.lp, i2.connect(t3), o2 = t3;
  }
  o2.connect(a2).connect(t2), i2.start(n2), i2.stop(n2 + (r2.a ?? 2e-3) + r2.d + 0.05);
}
function y(e2, t2, n2, r2) {
  let i2 = e2.ac.createBufferSource(), a2 = e2.ac.createBiquadFilter(), o2 = e2.ac.createGain();
  i2.buffer = e2.noise, i2.loop = true, a2.type = r2.kind ?? `bandpass`, a2.Q.value = r2.q ?? 1, a2.frequency.setValueAtTime(r2.f, n2), r2.to && a2.frequency.exponentialRampToValueAtTime(Math.max(20, r2.to), n2 + (r2.a ?? 0) + r2.d), ie(o2.gain, n2, r2.a ?? 2e-3, r2.peak, r2.d), i2.connect(a2).connect(o2).connect(t2), i2.start(n2, n2 * 7.31 % 0.8), i2.stop(n2 + (r2.a ?? 2e-3) + r2.d + 0.05);
}
function ae(e2, t2, n2, r2, i2, a2) {
  let o2 = g(r2), s2 = Math.min(a2 + 0.4, 1.9 - r2 / 70), c2 = e2.ac.createBiquadFilter();
  c2.type = `lowpass`, c2.frequency.setValueAtTime(Math.min(5e3, o2 * 7), n2), c2.frequency.exponentialRampToValueAtTime(Math.max(500, o2 * 1.5), n2 + s2), c2.connect(t2), v(e2, c2, n2, { type: `triangle`, f: o2, d: s2, peak: 0.2 * i2 }), v(e2, c2, n2, { f: o2 * 2, d: s2 * 0.6, peak: 0.07 * i2, detune: 4 }), v(e2, c2, n2, { f: o2 * 3.01, d: s2 * 0.35, peak: 0.03 * i2 }), y(e2, t2, n2, { kind: `highpass`, f: 3500, d: 0.012, peak: 0.05 * i2 });
}
function oe(e2, t2, n2, r2, i2, a2) {
  let o2 = g(r2), s2 = e2.ac.createOscillator(), c2 = e2.ac.createGain(), l2 = e2.ac.createOscillator(), u2 = e2.ac.createGain();
  s2.type = `sine`, s2.frequency.value = o2, l2.frequency.value = 5.2, u2.gain.setValueAtTime(0, n2), u2.gain.linearRampToValueAtTime(o2 * 6e-3, n2 + 0.5), l2.connect(u2).connect(s2.frequency);
  let d2 = 0.13 * i2, f2 = n2 + a2;
  c2.gain.setValueAtTime(_, n2), c2.gain.linearRampToValueAtTime(d2, n2 + 0.16), c2.gain.setValueAtTime(d2, Math.max(n2 + 0.17, f2 - 0.25)), c2.gain.exponentialRampToValueAtTime(_, f2 + 0.1), s2.connect(c2).connect(t2), s2.start(n2), l2.start(n2), s2.stop(f2 + 0.15), l2.stop(f2 + 0.15), v(e2, t2, n2, { f: o2 * 2, a: 0.2, d: a2 * 0.8, peak: 0.02 * i2 }), y(e2, t2, n2, { f: o2 * 2, q: 6, a: 0.12, d: a2, peak: 0.035 * i2 });
}
var se = [[1, 1, 1], [2, 0.5, 0.7], [2.76, 0.34, 0.5], [5.4, 0.18, 0.3], [8.93, 0.1, 0.18]];
function b(e2, t2, n2, r2, i2, a2) {
  let o2 = g(r2);
  for (let [r3, s2, c2] of se) v(e2, t2, n2, { f: o2 * r3, d: a2 * c2, peak: 0.09 * i2 * s2 });
}
function ce(e2, t2, n2, r2, i2, a2) {
  let o2 = g(r2), s2 = e2.ac.createBiquadFilter(), c2 = e2.ac.createGain();
  s2.type = `lowpass`, s2.frequency.value = 260, s2.Q.value = 0.7;
  let l2 = 0.16 * i2, u2 = n2 + a2;
  c2.gain.setValueAtTime(_, n2), c2.gain.linearRampToValueAtTime(l2, n2 + 2.2), c2.gain.setValueAtTime(l2, u2 - 2.5), c2.gain.exponentialRampToValueAtTime(_, u2), s2.connect(c2).connect(t2);
  for (let t3 of [-7, 7]) {
    let r3 = e2.ac.createOscillator();
    r3.type = `sawtooth`, r3.frequency.value = o2, r3.detune.value = t3, r3.connect(s2), r3.start(n2), r3.stop(u2 + 0.1);
  }
}
function le(e2, t2, n2, r2) {
  v(e2, t2, n2, { f: 120, to: 46, d: 0.45, peak: 0.55 * r2 }), y(e2, t2, n2, { kind: `lowpass`, f: 700, d: 0.09, peak: 0.22 * r2 });
}
function ue(e2, t2, n2, r2) {
  v(e2, t2, n2, { type: `triangle`, f: 920, d: 0.05, peak: 0.1 * r2 }), y(e2, t2, n2, { kind: `highpass`, f: 3200, d: 0.04, peak: 0.06 * r2 });
}
function de(e2, t2, n2, r2, i2) {
  let a2 = r2.dur * i2;
  switch (r2.kind) {
    case `pluck`:
      return ae(e2, t2, n2, r2.midi, r2.vel, a2);
    case `flute`:
      return oe(e2, t2, n2, r2.midi, r2.vel, a2);
    case `bell`:
      return b(e2, t2, n2, r2.midi, r2.vel, a2);
    case `drone`:
      return ce(e2, t2, n2, r2.midi, r2.vel, a2);
    case `drum`:
      return le(e2, t2, n2, r2.vel);
    case `rim`:
      return ue(e2, t2, n2, r2.vel);
  }
}
function fe(e2, t2, n2, r2, i2) {
  switch (r2) {
    case `kim`:
      v(e2, t2, n2, { type: `triangle`, f: 1900, to: 1500, d: 0.22, peak: 0.1 * i2 }), v(e2, t2, n2, { f: 2870, d: 0.14, peak: 0.05 * i2 });
      break;
    case `moc`:
      v(e2, t2, n2, { type: `triangle`, f: 230, to: 150, d: 0.12, peak: 0.2 * i2, lp: 900 });
      break;
    case `thuy`:
      v(e2, t2, n2, { f: 380, to: 900, d: 0.1, peak: 0.12 * i2 });
      break;
    case `hoa`:
      y(e2, t2, n2, { kind: `highpass`, f: 2400, d: 0.14, peak: 0.12 * i2 }), y(e2, t2, n2 + 0.05, { kind: `highpass`, f: 3200, d: 0.08, peak: 0.08 * i2 });
      break;
    case `tho`:
      v(e2, t2, n2, { f: 95, to: 55, d: 0.2, peak: 0.3 * i2 });
  }
}
var x = { "root-up": (e2, t2, n2) => (v(e2, t2, n2, { f: 1760, d: 0.25, peak: 0.08 }), v(e2, t2, n2 + 0.04, { f: 2637, d: 0.2, peak: 0.05 }), 0.35), "root-talent": (e2, t2, n2) => ([659, 784, 988, 1319].forEach((r2, i2) => b(e2, t2, n2 + i2 * 0.08, 12 * Math.log2(r2 / 440) + 69, 0.8, 1)), 1.4), "root-song": (e2, t2, n2) => ([[523, 659, 784], [698, 880, 1047]].forEach((r2, i2) => r2.forEach((r3, a2) => b(e2, t2, n2 + i2 * 0.12 + a2 * 0.03, 12 * Math.log2(r3 / 440) + 69, 0.9, 1.2))), 1.6), "tier-array": (e2, t2, n2) => ([880, 1175, 1568].forEach((r2, i2) => b(e2, t2, n2 + i2 * 0.07, 12 * Math.log2(r2 / 440) + 69, 0.5, 0.9)), y(e2, t2, n2, { f: 1800, to: 3600, q: 2, d: 0.5, peak: 0.03 }), 1.1), "root-mutate": (e2, t2, n2) => ([523, 784, 1047].forEach((r2, i2) => b(e2, t2, n2 + i2 * 0.12, 12 * Math.log2(r2 / 440) + 69, 1, 1.4)), y(e2, t2, n2, { f: 2500, to: 5e3, q: 2, d: 0.6, peak: 0.06 }), 1.8), "phap-tuong": (e2, t2, n2) => (y(e2, t2, n2 + 0.05, { f: 400, to: 3e3, q: 1, d: 0.5, peak: 0.08 }), v(e2, t2, n2 + 420 / 1e3, { f: 55, to: 40, d: 0.5, peak: 0.3 }), [392, 523, 784].forEach((r2, i2) => b(e2, t2, n2 + 0.8 + i2 * 0.1, 12 * Math.log2(r2 / 440) + 69, 1, 1.4)), 2.4), "phap-hit": (e2, t2, n2) => (y(e2, t2, n2, { f: 600, to: 2400, q: 1, d: 0.25, peak: 0.1 }), v(e2, t2, n2 + 0.18, { f: 90, to: 50, d: 0.25, peak: 0.25 }), 0.6), drop: (e2, t2, n2, r2) => (v(e2, t2, n2, { type: `triangle`, f: 240, to: 150, d: 0.08, peak: 0.08 }), v(e2, t2, n2 + 0.03, { f: 2637, d: 0.1, peak: 0.07 }), v(e2, t2, n2 + 0.1, { f: 3136, d: 0.14, peak: 0.05 }), r2.crit && [1568, 2093, 2637].forEach((r3, i2) => b(e2, t2, n2 + 0.16 + i2 * 0.06, 12 * Math.log2(r3 / 440) + 69, 0.5, 0.8)), r2.crit ? 0.9 : 0.3), "gv-plant": (e2, t2, n2) => (y(e2, t2, n2, { kind: `bandpass`, f: 900, q: 1.5, d: 0.05, peak: 0.06 }), y(e2, t2, n2 + 0.1, { kind: `bandpass`, f: 900, q: 1.5, d: 0.05, peak: 0.06 }), v(e2, t2, n2 + 0.22, { f: 880, to: 1760, d: 0.08, peak: 0.08 }), 0.4), "gv-harvest": (e2, t2, n2) => (y(e2, t2, n2, { kind: `bandpass`, f: 2600, q: 1.2, d: 0.18, peak: 0.05 }), [1319, 1760].forEach((r2, i2) => b(e2, t2, n2 + 0.2 + i2 * 0.09, 12 * Math.log2(r2 / 440) + 69, 0.5, 0.8)), 0.7), "gv-care": (e2, t2, n2) => {
  for (let r2 = 0; r2 < 6; r2++) v(e2, t2, n2 + r2 * 0.06, { f: 2400 + r2 % 3 * 400, to: 1800, d: 0.04, peak: 0.04 });
  return y(e2, t2, n2 + 0.35, { kind: `highpass`, f: 6e3, d: 0.3, peak: 0.03 }), 0.7;
}, "gv-steal": (e2, t2, n2) => (y(e2, t2, n2, { kind: `bandpass`, f: 2800, q: 1.5, d: 0.1, peak: 0.05 }), y(e2, t2, n2 + 0.14, { f: 1500, to: 5e3, q: 1, d: 0.2, peak: 0.05 }), 0.4), "gv-repel": (e2, t2, n2) => (v(e2, t2, n2, { type: `triangle`, f: 1760, to: 2637, d: 0.12, peak: 0.08 }), v(e2, t2, n2 + 0.1, { type: `triangle`, f: 2637, to: 1319, d: 0.18, peak: 0.07 }), 0.4), "gv-lo": (e2, t2, n2) => (v(e2, t2, n2, { type: `triangle`, f: 1400, to: 1200, d: 0.08, peak: 0.08 }), y(e2, t2, n2 + 0.1, { f: 400, to: 2500, q: 0.8, d: 0.45, peak: 0.06 }), 0.7), "gv-eat": (e2, t2, n2) => (v(e2, t2, n2, { f: 300, to: 520, d: 0.08, peak: 0.08 }), [784, 1047, 1319].forEach((r2, i2) => b(e2, t2, n2 + 0.15 + i2 * 0.08, 12 * Math.log2(r2 / 440) + 69, 0.6, 0.8)), 0.9), "gv-up": (e2, t2, n2) => (v(e2, t2, n2, { type: `triangle`, f: 520, to: 420, d: 0.05, peak: 0.1 }), v(e2, t2, n2 + 0.13, { type: `triangle`, f: 560, to: 450, d: 0.05, peak: 0.1 }), [1047, 1319, 1568].forEach((r2, i2) => b(e2, t2, n2 + 0.3 + i2 * 0.08, 12 * Math.log2(r2 / 440) + 69, 0.6, 0.8)), 1), "gv-fish-up": (e2, t2, n2) => (v(e2, t2, n2, { f: 500, to: 900, d: 0.08, peak: 0.06 }), 0.3), "gv-fish": (e2, t2, n2) => (v(e2, t2, n2, { f: 600, to: 1200, d: 0.07, peak: 0.08 }), y(e2, t2, n2 + 0.08, { kind: `bandpass`, f: 3e3, q: 1, d: 0.15, peak: 0.05 }), 0.5), "gv-camly": (e2, t2, n2) => (y(e2, t2, n2, { kind: `bandpass`, f: 3e3, q: 1, d: 0.15, peak: 0.05 }), [1319, 1568, 1976, 2637].forEach((r2, i2) => b(e2, t2, n2 + 0.18 + i2 * 0.08, 12 * Math.log2(r2 / 440) + 69, 0.6, 0.8)), 1.1), "gv-bug": (e2, t2, n2) => (v(e2, t2, n2, { type: `triangle`, f: 2200, to: 1600, d: 0.03, peak: 0.07 }), 0.15), "gv-water": (e2, t2, n2) => (y(e2, t2, n2, { kind: `bandpass`, f: 2400, q: 0.8, d: 1.1, peak: 0.04 }), 1.2), "gv-smoke": (e2, t2, n2) => (y(e2, t2, n2, { f: 600, to: 3e3, q: 0.8, d: 0.3, peak: 0.05 }), 0.35), "gv-seal": (e2, t2, n2) => (v(e2, t2, n2, { type: `triangle`, f: 380, to: 300, d: 0.06, peak: 0.12 }), [1760, 2093].forEach((r2, i2) => b(e2, t2, n2 + 0.2 + i2 * 0.1, 12 * Math.log2(r2 / 440) + 69, 0.5, 0.5)), 0.7), "gv-place": (e2, t2, n2) => (v(e2, t2, n2, { type: `triangle`, f: 600, to: 480, d: 0.05, peak: 0.09 }), 0.2), "gv-wood": (e2, t2, n2) => (v(e2, t2, n2, { type: `triangle`, f: 520, to: 420, d: 0.05, peak: 0.1 }), v(e2, t2, n2 + 0.15, { type: `triangle`, f: 540, to: 430, d: 0.05, peak: 0.1 }), y(e2, t2, n2 + 0.3, { kind: `bandpass`, f: 2600, q: 1.2, d: 0.2, peak: 0.04 }), 0.6), "gv-craft": (e2, t2, n2) => (v(e2, t2, n2, { type: `triangle`, f: 900, to: 800, d: 0.04, peak: 0.08 }), v(e2, t2, n2 + 0.12, { type: `triangle`, f: 950, to: 820, d: 0.04, peak: 0.08 }), b(e2, t2, n2 + 0.35, 12 * Math.log2(2) + 69, 0.5, 0.6), 0.9), "gv-ev": (e2, t2, n2) => (y(e2, t2, n2, { kind: `bandpass`, f: 1200, q: 1, d: 0.3, peak: 0.04 }), b(e2, t2, n2 + 0.3, 12 * Math.log2(1568 / 440) + 69, 0.5, 0.7), 0.9), "gv-shoo": (e2, t2, n2) => (y(e2, t2, n2, { f: 2e3, to: 800, q: 1, d: 0.18, peak: 0.05 }), 0.25), "war-horn": (e2, t2, n2) => (v(e2, t2, n2, { type: `sawtooth`, f: 147, to: 165, d: 1.1, peak: 0.12 }), v(e2, t2, n2, { type: `triangle`, f: 294, to: 330, d: 1.1, peak: 0.06 }), 1.3), "war-drum": (e2, t2, n2) => {
  for (let r2 = 0; r2 < 3; r2++) v(e2, t2, n2 + r2 * 0.16, { f: 110, to: 55, d: 0.18, peak: 0.28 - r2 * 0.04 });
  return 0.6;
}, "war-slay": (e2, t2, n2) => (y(e2, t2, n2, { f: 3e3, to: 900, q: 1, d: 0.15, peak: 0.09 }), v(e2, t2, n2 + 0.12, { f: 120, to: 50, d: 0.35, peak: 0.3 }), 0.6), "kd-shake": (e2, t2, n2) => {
  for (let r2 = 0; r2 < 9; r2++) y(e2, t2, n2 + r2 * 0.1 + r2 % 2 * 0.02, { kind: `bandpass`, f: 2200 + r2 % 3 * 500, q: 3, d: 0.05, peak: 0.07 });
  return 1;
}, "kd-stick": (e2, t2, n2) => (v(e2, t2, n2, { type: `triangle`, f: 1700, to: 1100, d: 0.04, peak: 0.1 }), v(e2, t2, n2 + 0.09, { type: `triangle`, f: 1500, to: 1e3, d: 0.03, peak: 0.05 }), 0.2), "kd-rare": (e2, t2, n2) => (b(e2, t2, n2, 12 * Math.log2(2) + 69, 1.2, 1), [1319, 1568, 2093, 2637, 3136].forEach((r2, i2) => b(e2, t2, n2 + 0.18 + i2 * 0.07, 12 * Math.log2(r2 / 440) + 69, 0.6, 0.8)), y(e2, t2, n2 + 0.4, { f: 6e3, to: 9e3, q: 2, d: 0.8, peak: 0.04 }), 1.6), "vt-huong": (e2, t2, n2) => (y(e2, t2, n2, { kind: `bandpass`, f: 1400, to: 3200, q: 1.5, d: 0.5, peak: 0.05 }), b(e2, t2, n2 + 0.35, 57, 0.8, 1.6), 1.8), "vt-than": (e2, t2, n2) => (b(e2, t2, n2, 45, 1.4, 2.2), y(e2, t2, n2 + 0.2, { f: 400, to: 3e3, q: 1, d: 1.2, peak: 0.06 }), [988, 1319, 1760].forEach((r2, i2) => b(e2, t2, n2 + 0.9 + i2 * 0.08, 12 * Math.log2(r2 / 440) + 69, 0.6, 0.9)), 2.4), "pu-conBang": (e2, t2, n2) => (y(e2, t2, n2, { kind: `bandpass`, f: 600, to: 2600, q: 1.2, d: 0.9, peak: 0.12 }), y(e2, t2, n2 + 0.5, { kind: `highpass`, f: 2500, d: 0.4, peak: 0.06 }), 1.2), "pu-chucLong": (e2, t2, n2) => (v(e2, t2, n2, { f: 220, to: 90, d: 0.9, peak: 0.16, lp: 900 }), [1568, 2093, 2637].forEach((r2, i2) => b(e2, t2, n2 + 0.6 + i2 * 0.12, 12 * Math.log2(r2 / 440) + 69, 0.5, 0.9)), 1.8), "pu-kimO": (e2, t2, n2) => (v(e2, t2, n2, { f: 2400, to: 700, d: 0.5, peak: 0.06 }), v(e2, t2, n2 + 0.5, { f: 140, to: 60, d: 0.4, peak: 0.3 }), y(e2, t2, n2 + 0.5, { kind: `highpass`, f: 2200, d: 0.7, peak: 0.12 }), 1.4), "pu-bachTrach": (e2, t2, n2) => (y(e2, t2, n2, { kind: `bandpass`, f: 2500, q: 1.5, d: 0.3, peak: 0.05 }), [659, 831, 988, 1319].forEach((r2, i2) => b(e2, t2, n2 + 0.3 + i2 * 0.1, 12 * Math.log2(r2 / 440) + 69, 0.7, 1.2)), 1.8), "pu-cauMang": (e2, t2, n2) => (y(e2, t2, n2, { kind: `bandpass`, f: 900, to: 1800, q: 0.9, d: 0.7, peak: 0.07 }), [392, 523, 659].forEach((r2, i2) => b(e2, t2, n2 + 0.35 + i2 * 0.12, 12 * Math.log2(r2 / 440) + 69, 0.8, 1.3)), 1.7), "kd-bag": (e2, t2, n2) => (y(e2, t2, n2, { kind: `bandpass`, f: 1800, q: 1.2, d: 0.25, peak: 0.05 }), v(e2, t2, n2 + 0.25, { f: 600, to: 900, d: 0.06, peak: 0.07 }), [1568, 2093, 2637].forEach((r2, i2) => b(e2, t2, n2 + 0.32 + i2 * 0.06, 12 * Math.log2(r2 / 440) + 69, 0.5, 0.7)), 0.9), claim: (e2, t2, n2) => ([784, 988, 1175, 1568].forEach((r2, i2) => b(e2, t2, n2 + i2 * 0.07, 12 * Math.log2(r2 / 440) + 69, 0.7, 0.9)), y(e2, t2, n2 + 0.2, { f: 5e3, to: 8e3, q: 2, d: 0.5, peak: 0.04 }), 1.2), buy: (e2, t2, n2) => (v(e2, t2, n2, { f: 2637, d: 0.12, peak: 0.08 }), v(e2, t2, n2 + 0.06, { f: 3520, d: 0.18, peak: 0.07 }), v(e2, t2, n2 + 0.12, { f: 2349, d: 0.22, peak: 0.06 }), 0.4), "forge-ok": (e2, t2, n2) => (v(e2, t2, n2, { type: `triangle`, f: 1320, d: 0.6, peak: 0.12 }), v(e2, t2, n2, { f: 2640, d: 0.4, peak: 0.05 }), [1047, 1319, 1568].forEach((r2, i2) => b(e2, t2, n2 + 0.15 + i2 * 0.08, 12 * Math.log2(r2 / 440) + 69, 0.6, 0.8)), 1.1), "forge-fail": (e2, t2, n2) => (v(e2, t2, n2, { type: `triangle`, f: 420, to: 260, d: 0.3, peak: 0.12 }), v(e2, t2, n2 + 0.12, { f: 330, to: 180, d: 0.4, peak: 0.09, lp: 1200 }), 0.6), hatch: (e2, t2, n2) => (y(e2, t2, n2, { kind: `highpass`, f: 3e3, d: 0.05, peak: 0.08 }), y(e2, t2, n2 + 0.12, { kind: `highpass`, f: 2500, d: 0.06, peak: 0.08 }), [659, 880, 1319].forEach((r2, i2) => b(e2, t2, n2 + 0.3 + i2 * 0.09, 12 * Math.log2(r2 / 440) + 69, 0.8, 1)), 1.3), click: (e2, t2, n2) => (v(e2, t2, n2, { type: `triangle`, f: 1400, to: 900, d: 0.035, peak: 0.1 }), y(e2, t2, n2, { kind: `highpass`, f: 4e3, d: 0.02, peak: 0.04 }), 0.07), open: (e2, t2, n2) => (v(e2, t2, n2, { f: 520, to: 780, d: 0.09, peak: 0.09 }), v(e2, t2, n2 + 0.05, { f: 780, to: 1040, d: 0.1, peak: 0.09 }), 0.2), close: (e2, t2, n2) => (v(e2, t2, n2, { f: 780, to: 520, d: 0.08, peak: 0.08 }), v(e2, t2, n2 + 0.05, { f: 520, to: 340, d: 0.1, peak: 0.08 }), 0.2), error: (e2, t2, n2) => {
  for (let r2 of [0, 0.11]) v(e2, t2, n2 + r2, { type: `square`, f: 190, to: 130, d: 0.14, peak: 0.07, lp: 900 });
  return 0.3;
}, loot: (e2, t2, n2) => (v(e2, t2, n2, { f: 1568, d: 0.22, peak: 0.12 }), v(e2, t2, n2, { f: 3136, d: 0.1, peak: 0.04 }), v(e2, t2, n2 + 0.07, { f: 2093, d: 0.35, peak: 0.13 }), v(e2, t2, n2 + 0.07, { f: 4186, d: 0.15, peak: 0.04 }), 0.5), quest: (e2, t2, n2) => ([523, 659, 784].forEach((r2, i2) => b(e2, t2, n2 + i2 * 0.09, 12 * Math.log2(r2 / 440) + 69, 0.9, 0.7)), 1), big: (e2, t2, n2) => (b(e2, t2, n2, 45, 1.6, 2.4), v(e2, t2, n2, { f: 90, to: 60, d: 0.5, peak: 0.25 }), 2.6), equip: (e2, t2, n2) => (y(e2, t2, n2, { f: 2500, q: 2, d: 0.08, peak: 0.1 }), v(e2, t2, n2, { type: `triangle`, f: 300, to: 200, d: 0.1, peak: 0.1 }), 0.16), potion: (e2, t2, n2) => {
  for (let r2 = 0; r2 < 3; r2++) v(e2, t2, n2 + r2 * 0.045, { f: 300 + r2 * 60, to: 700 + r2 * 90, d: 0.07, peak: 0.08 });
  return 0.28;
}, atk: (e2, t2, n2, r2) => (y(e2, t2, n2, { f: 600, to: 2400, q: 1.2, d: 0.12, peak: 0.1 }), v(e2, t2, n2, { f: 200, to: 120, d: 0.1, peak: 0.05 }), fe(e2, t2, n2 + 0.02, r2.el, 0.35), 0.2), hit: (e2, t2, n2, r2) => {
  let i2 = Math.min(1, r2.wgt ?? 0), a2 = r2.crit ? 1.5 : 1;
  return y(e2, t2, n2, { f: 1200 * (1 - i2 * 0.3), q: 0.8, d: 0.07 + i2 * 0.05, peak: 0.2 * a2 }), v(e2, t2, n2, { f: 150 * (1 - i2 * 0.35), to: 65 * (1 - i2 * 0.3), d: 0.13 + i2 * 0.1, peak: 0.28 * a2 }), (i2 > 0.35 || r2.crit) && v(e2, t2, n2 + 0.01, { f: 140, to: 90, d: 0.25, peak: 0.12 }), fe(e2, t2, n2, r2.el, a2), r2.crit && (v(e2, t2, n2, { f: 1760, d: 0.28, peak: 0.1 }), v(e2, t2, n2 + 0.02, { f: 2637, d: 0.2, peak: 0.06 })), r2.crit ? 0.45 : 0.3;
}, miss: (e2, t2, n2) => (y(e2, t2, n2, { f: 3e3, to: 1500, q: 1, d: 0.1, peak: 0.06 }), 0.14), hurt: (e2, t2, n2) => (v(e2, t2, n2, { f: 90, to: 50, d: 0.18, peak: 0.28 }), y(e2, t2, n2, { kind: `lowpass`, f: 500, d: 0.1, peak: 0.14 }), 0.25), cast: (e2, t2, n2, r2) => (v(e2, t2, n2, { f: 300, to: 900, a: 0.08, d: 0.2, peak: 0.1, lp: 2400 }), v(e2, t2, n2, { type: `triangle`, f: 600, to: 1800, a: 0.08, d: 0.2, peak: 0.04 }), y(e2, t2, n2, { f: 1500, to: 4e3, q: 2, a: 0.06, d: 0.22, peak: 0.06 }), fe(e2, t2, n2 + 0.25, r2.el, 0.5), 0.5), boom: (e2, t2, n2) => (v(e2, t2, n2, { f: 80, to: 35, d: 0.6, peak: 0.45 }), y(e2, t2, n2, { kind: `lowpass`, f: 1500, to: 200, d: 0.5, peak: 0.3 }), 0.7), warn: (e2, t2, n2) => (v(e2, t2, n2, { type: `triangle`, f: 220, d: 0.25, peak: 0.14, lp: 700 }), v(e2, t2, n2 + 0.28, { type: `triangle`, f: 196, d: 0.3, peak: 0.14, lp: 700 }), y(e2, t2, n2, { kind: `lowpass`, f: 400, d: 0.4, peak: 0.05 }), 0.6), bolt: (e2, t2, n2) => (y(e2, t2, n2, { kind: `highpass`, f: 800, d: 0.06, peak: 0.35 }), y(e2, t2, n2 + 0.02, { kind: `lowpass`, f: 220, d: 1.2, peak: 0.35 }), v(e2, t2, n2, { f: 60, to: 40, d: 0.9, peak: 0.3 }), 1.3), heal: (e2, t2, n2) => ([659, 784, 988, 1319].forEach((r2, i2) => v(e2, t2, n2 + i2 * 0.07, { f: r2, d: 0.3, peak: 0.08 })), 0.65), lvl: (e2, t2, n2) => ([523, 659, 784, 1047].forEach((r2, i2) => {
  b(e2, t2, n2 + i2 * 0.11, 12 * Math.log2(r2 / 440) + 69, 1, 0.9), v(e2, t2, n2 + i2 * 0.11, { type: `triangle`, f: r2, d: 0.5, peak: 0.07 });
}), [523, 784, 1047].forEach((r2) => v(e2, t2, n2 + 0.5, { f: r2, d: 1.2, peak: 0.06 })), 1.8), death: (e2, t2, n2) => (v(e2, t2, n2, { f: 400, to: 80, d: 0.9, peak: 0.2, lp: 1200 }), y(e2, t2, n2, { kind: `lowpass`, f: 900, to: 150, d: 0.6, peak: 0.12 }), 1), move: (e2, t2, n2) => (y(e2, t2, n2, { f: 400, to: 3e3, q: 1.5, d: 0.18, peak: 0.09 }), v(e2, t2, n2, { f: 300, to: 1200, d: 0.15, peak: 0.05 }), 0.25), stinger: (e2, t2, n2) => (le(e2, t2, n2, 1), v(e2, t2, n2, { type: `sawtooth`, f: 98, to: 82, a: 0.05, d: 0.8, peak: 0.12, lp: 500 }), 1), whoosh: (e2, t2, n2) => (y(e2, t2, n2, { f: 500, to: 3200, q: 1.4, d: 0.2, peak: 0.12 }), v(e2, t2, n2, { f: 160, to: 900, d: 0.16, peak: 0.05 }), 0.26), zap: (e2, t2, n2) => (y(e2, t2, n2, { kind: `highpass`, f: 2600, d: 0.05, peak: 0.22 }), v(e2, t2, n2, { type: `square`, f: 2100, to: 300, d: 0.09, peak: 0.06, lp: 3200 }), 0.12), dv: (...e2) => x.cast(...e2), "dv-break": (...e2) => x.lvl(...e2), "tk-crack": (...e2) => x.warn(...e2), "tk-fall": (...e2) => x.boom(...e2), "tk-pit": (...e2) => x.hurt(...e2), "tk-gnaw": (...e2) => x.hit(...e2), "tk-pillar": (...e2) => x.boom(...e2), "yv-open": (...e2) => x.stinger(...e2), "yv-break": (...e2) => x.boom(...e2), "roar-doaTinhThienQuan": (...e2) => x.stinger(...e2), "roar-huyetThanhHoang": (...e2) => x.stinger(...e2), "roar-phanHaHanBat": (...e2) => x.stinger(...e2), "tkieu-gnaw": (...e2) => x.hit(...e2), "tkieu-block": (...e2) => x.warn(...e2), "tkieu-toa": (...e2) => x.move(...e2), "tkieu-bridge": (...e2) => x.quest(...e2), "roar-khoHaMaGiao": (...e2) => x.stinger(...e2), "roar-nvTuVanMaSoai": (...e2) => x.stinger(...e2), "roar-nvHaYemMaCo": (...e2) => x.stinger(...e2), "roar-nvDoanThienMaTuong": (...e2) => x.stinger(...e2), "tt-light": (...e2) => x.loot(...e2), "tt-tu": (...e2) => x.quest(...e2), "tt-quynhat": (...e2) => x.lvl(...e2), "qt-flip": (...e2) => x.loot(...e2), "qt-top": (...e2) => x.quest(...e2), "tt-thanhLong": (...e2) => x.stinger(...e2), "tt-huyenVu": (...e2) => x.stinger(...e2), "tt-bachHo": (...e2) => x.stinger(...e2), "tt-chuTuoc": (...e2) => x.stinger(...e2), "lk-warn": (...e2) => x.warn(...e2), "lk-xich": (...e2) => x.zap(...e2), "lk-mua": (...e2) => x.zap(...e2), "lk-duoi": (...e2) => x.bolt(...e2), "lk-pass": (...e2) => x.quest(...e2), "lk-tier": (...e2) => x.lvl(...e2), "dq-set": (...e2) => x.quest(...e2), "dq-dai": (...e2) => x.lvl(...e2), "dq-up": (...e2) => x.quest(...e2), "dq-dn": (...e2) => x.loot(...e2) }, pe = [`kim`, `moc`, `thuy`, `hoa`, `tho`], me = /* @__PURE__ */ new Set([`pu-conBang`, `pu-chucLong`, `pu-kimO`, `pu-bachTrach`, `pu-cauMang`]), he = /* @__PURE__ */ new Set([`roar-doaTinhThienQuan`, `roar-huyetThanhHoang`, `roar-phanHaHanBat`, `roar-khoHaMaGiao`, `roar-nvTuVanMaSoai`, `roar-nvHaYemMaCo`, `roar-nvDoanThienMaTuong`]), ge = /* @__PURE__ */ new Set([`swordQi`, `pierce`, `dashSlash`, `windSlash`, `doubleStab`, `claw`, `shadowStep`, `shadowDance`, `markCut`, `crescentWave`, `petalSlash`, `shadowClone`]), _e = [`click`, `open`, `close`, `error`, `loot`, `quest`, `big`, `equip`, `potion`, `crit`, `miss`, `hurt`, `cast`, `boom`, `warn`, `bolt`, `claim`, `buy`, `drop`, `drop-rare`, `kd-shake`, `kd-stick`, `kd-rare`, `kd-bag`, `forge-ok`, `forge-fail`, `hatch`, `phap-tuong`, `phap-hit`, `gv-plant`, `gv-harvest`, `gv-care`, `gv-steal`, `gv-repel`, `gv-lo`, `gv-eat`, `gv-up`, `gv-fish-up`, `gv-fish`, `gv-camly`, `gv-bug`, `gv-water`, `gv-smoke`, `gv-seal`, `gv-place`, `gv-wood`, `gv-craft`, `gv-ev`, `gv-shoo`, `war-horn`, `war-drum`, `war-slay`, `vt-huong`, `vt-than`, `pu-conBang`, `pu-chucLong`, `pu-kimO`, `pu-bachTrach`, `pu-cauMang`, ...pe.map((e2) => `dv-${e2}`), `dv-break`, `tk-crack`, `tk-fall`, `tk-pit`, `tk-gnaw`, `tk-pillar`, `yv-open`, `yv-break`, `roar-doaTinhThienQuan`, `roar-huyetThanhHoang`, `roar-phanHaHanBat`, `tkieu-gnaw`, `tkieu-block`, `tkieu-toa`, `tkieu-bridge`, `roar-khoHaMaGiao`, `roar-nvTuVanMaSoai`, `roar-nvHaYemMaCo`, `roar-nvDoanThienMaTuong`, `tt-light`, `tt-tu`, `tt-thanhLong`, `tt-huyenVu`, `tt-bachHo`, `tt-chuTuoc`, `tt-quynhat`, `qt-flip`, `qt-top`, `lk-warn`, `lk-xich`, `lk-mua`, `lk-duoi`, `lk-pass`, `lk-tier`, `dq-set`, `dq-dai`, `dq-up`, `dq-dn`, `heal`, `lvl`, `death`, `move`, `stinger`, `zap`, `whoosh`, `root-song`, `root-up`, `root-talent`, `root-mutate`, `atk-1`, `atk-2`, `atk-3`, `hit-1`, `hit-2`, `hit-3`, `hit-4`, ...pe.flatMap((e2) => [`hit-${e2}`, `hit-${e2}-2`, `hit-${e2}-3`, `cast-${e2}`]), `hit-loi`, `hit-bang`, `hit-phong`, `tier-array`], S = /* @__PURE__ */ new Map(), ve = l ? 8 << 20 : 1 / 0, ye = 0, be = (e2) => e2.length * e2.numberOfChannels * 4;
function xe(e2, t2, n2, r2, i2) {
  for (let [a2, o2] of e2) {
    if (t2 <= n2) break;
    a2.startsWith(`sk-`) && a2 !== r2 && (e2.delete(a2), i2(a2), t2 -= be(o2));
  }
  return t2;
}
function Se(e2, t2) {
  ye = xe(S, ye + be(t2), ve, e2, (e3) => Ce.delete(e3));
}
var Ce = /* @__PURE__ */ new Set();
function C(e2, t2) {
  Ce.has(t2) || (Ce.add(t2), fetch(o(`sfx/${t2}`)).then((e3) => e3.ok ? e3.arrayBuffer() : Promise.reject()).then((t3) => e2.decodeAudioData(t3)).then((e3) => {
    S.set(t2, e3), t2.startsWith(`sk-`) && Se(t2, e3);
  }, () => {
  }));
}
var we = /* @__PURE__ */ new Set([`click`, `open`, `close`, `error`, `lvl`]), Te = false;
function Ee(e2) {
  for (let t2 of _e) (Te || we.has(t2)) && C(e2, t2);
}
function De(e2, t2) {
  let n2 = (...e3) => {
    let t3 = e3.flatMap((e4) => S.get(e4) ?? []);
    return t3[Math.floor(Math.random() * t3.length)];
  };
  switch (e2) {
    case `hit`:
      return t2.vr && S.get(`hit-${t2.vr}`) || t2.el && n2(`hit-${t2.el}`, `hit-${t2.el}-2`, `hit-${t2.el}-3`) || n2(`hit-1`, `hit-2`, `hit-3`, `hit-4`);
    case `cast`: {
      let e3 = t2.fx ? S.get(`sk-${t2.fx}`) : void 0;
      return e3 ? (S.delete(`sk-${t2.fx}`), S.set(`sk-${t2.fx}`, e3), e3) : (t2.fx && w && C(w.ac, `sk-${t2.fx}`), t2.el && S.get(`cast-${t2.el}`) || S.get(`cast`));
    }
    case `atk`:
      return n2(`atk-1`, `atk-2`, `atk-3`);
    case `drop`:
      return t2.crit && S.get(`drop-rare`) || S.get(`drop`);
    case `dv`:
      return t2.el && S.get(`dv-${t2.el}`);
    default:
      return S.get(e2);
  }
}
var Oe = /* @__PURE__ */ new Set([`hit`, `atk`, `miss`, `hurt`, `move`, `whoosh`, `gv-bug`, `gv-smoke`, `gv-place`, `gv-shoo`]), ke = { "phap-tuong": 420 / 1e3 - 0.03 };
function Ae(e2, t2, n2, r2, i2 = 1) {
  let a2 = e2.createBufferSource();
  return a2.buffer = r2, a2.playbackRate.value = i2, a2.connect(t2), a2.start(n2), r2.duration / i2;
}
var je = { lvl: 400, drop: 80, hit: 45, atk: 70, miss: 90, heal: 130, hurt: 120, click: 30, cast: 60, warn: 350, boom: 80, move: 90, whoosh: 90, zap: 110, "gv-harvest": 300, "gv-plant": 200, "gv-eat": 300, "war-drum": 600, "war-slay": 400, loot: 90, "gv-fish-up": 300, "gv-bug": 60, "gv-smoke": 80, "gv-place": 120, "gv-shoo": 120, "gv-water": 1300, "gv-ev": 1e3, "gv-fish": 900, "tk-gnaw": 700, "tk-pit": 900, "tk-crack": 1200, "tk-fall": 1200, "tk-pillar": 2500, "yv-open": 2500, "yv-break": 2500, dv: 150, "dv-break": 400, "tkieu-gnaw": 700, "tkieu-block": 4e3, "tkieu-toa": 4e3, "tkieu-bridge": 3e3, "qt-flip": 110, "lk-warn": 600, "lk-xich": 500, "lk-mua": 400, "lk-duoi": 300, "dq-dn": 1500 }, Me = 28, Ne = /* @__PURE__ */ new Set([`hit`, `atk`, `hurt`]), Pe = /* @__PURE__ */ new Map(), Fe = /* @__PURE__ */ new Set([`atk`, `hit`, `miss`, `hurt`, `cast`, `whoosh`, `zap`, `move`, `heal`, `death`]), Ie = { lvl: [0.35, 1.6], big: [0.4, 2.2], "kd-rare": [0.5, 1.4], "phap-tuong": [0.5, 1.2], bolt: [0.35, 1.4], stinger: [0.5, 1.2], quest: [0.6, 0.9], boom: [0.7, 0.5], "war-horn": [0.4, 1.8], "war-slay": [0.6, 0.8], "vt-than": [0.4, 2.2], "dv-break": [0.35, 1.6], "lk-tier": [0.35, 1.8], "dq-dai": [0.4, 1.8], "lk-pass": [0.5, 1.2], "tk-fall": [0.7, 0.5], "tk-pillar": [0.6, 1], "yv-open": [0.5, 1.2], "yv-break": [0.6, 1], "roar-doaTinhThienQuan": [0.5, 1.2], "roar-huyetThanhHoang": [0.5, 1.2], "roar-phanHaHanBat": [0.5, 1.2], "roar-khoHaMaGiao": [0.5, 1.2], "tkieu-bridge": [0.45, 1.8], "roar-nvTuVanMaSoai": [0.5, 1.5], "roar-nvHaYemMaCo": [0.5, 1.2], "roar-nvDoanThienMaTuong": [0.5, 1.2], "tt-thanhLong": [0.5, 1.4], "tt-huyenVu": [0.5, 1.4], "tt-bachHo": [0.5, 1.4], "tt-chuTuoc": [0.5, 1.4], "tt-quynhat": [0.4, 1.8] }, w = null, T = { music: 0.6, sfx: 0.8, mute: false }, Le = false, E = { track: null, intensity: 0, amb: null }, Re = /* @__PURE__ */ new Set(), D = null, ze, O = 0, Be = /* @__PURE__ */ new Map(), Ve = 120, k = { played: {}, dropped: 0 };
function He(e2) {
  let t2 = Math.floor(e2.sampleRate * 1.2), n2 = e2.createBuffer(1, t2, e2.sampleRate), r2 = n2.getChannelData(0), i2 = 12345;
  for (let e3 = 0; e3 < t2; e3++) i2 = i2 * 1664525 + 1013904223 >>> 0, r2[e3] = i2 / 2147483648 - 1;
  return n2;
}
function Ue(e2, t2) {
  let n2 = Math.floor(e2.sampleRate * t2), r2 = e2.createBuffer(2, n2, e2.sampleRate);
  for (let e3 = 0; e3 < 2; e3++) {
    let t3 = r2.getChannelData(e3), i2 = 777 + e3 * 991, a2 = 0;
    for (let e4 = 0; e4 < n2; e4++) i2 = i2 * 1664525 + 1013904223 >>> 0, a2 += (i2 / 2147483648 - 1 - a2) * 0.35, t3[e4] = a2 * (1 - e4 / n2) ** 3.2;
  }
  return r2;
}
function We() {
  let e2 = typeof window > `u` ? void 0 : window.AudioContext ?? window.webkitAudioContext;
  return e2 ? new e2({ latencyHint: `interactive` }) : null;
}
var A = null;
function Ge() {
  if (w) return w;
  let e2 = A ?? We();
  if (A = null, !e2) return null;
  let t2 = e2.createGain(), n2 = e2.createDynamicsCompressor();
  n2.threshold.value = -8, n2.knee.value = 10, n2.ratio.value = 8, n2.attack.value = 3e-3, n2.release.value = 0.25, t2.connect(n2).connect(e2.destination);
  let r2 = e2.createGain(), i2 = e2.createGain(), a2 = e2.createGain(), o2 = e2.createGain(), s2 = e2.createGain(), c2 = e2.createGain();
  c2.connect(s2), s2.connect(t2), o2.connect(i2), a2.connect(s2);
  let l2 = e2.createConvolver();
  l2.buffer = Ue(e2, 2.2);
  let u2 = e2.createGain();
  u2.gain.value = 0.45, r2.connect(s2), r2.connect(u2), i2.connect(t2);
  let d2 = e2.createGain();
  return d2.gain.value = 0.12, i2.connect(d2).connect(l2), u2.connect(l2).connect(t2), w = { r: { ac: e2, noise: He(e2) }, ac: e2, master: t2, music: r2, file: a2, sfx: i2, combat: o2, duck: s2, amb: c2 }, qe(), Ee(e2), w;
}
function Ke(e2, t2, n2) {
  let r2 = e2.ac.currentTime;
  for (let i2 of [e2.combat.gain, e2.duck.gain]) i2.cancelScheduledValues(r2), i2.setValueAtTime(i2.value, r2), i2.setTargetAtTime(t2, r2, 0.03), i2.setTargetAtTime(1, r2 + n2, 0.35);
}
function qe() {
  if (!w) return;
  let e2 = w.ac.currentTime;
  w.master.gain.setTargetAtTime(+!T.mute, e2, 0.05);
  let t2 = Le ? 0.3 : 1;
  w.music.gain.setTargetAtTime(T.music * 0.5 * t2, e2, 0.1), w.file.gain.setTargetAtTime(T.music * 0.45 * t2, e2, 0.1), w.sfx.gain.setTargetAtTime(T.sfx * 0.9, e2, 0.05), w.amb.gain.setTargetAtTime(T.sfx * 0.8 * t2, e2, 0.1);
}
function Je() {
  if (!w || !D?.mood || w.ac.state !== `running`) return;
  let e2 = w.ac.currentTime + 0.7;
  for (; D.next < e2; ) {
    let e3 = D.mood, t2 = 60 / e3.bpm;
    for (let n2 of re(e3, D.bar, E.intensity)) de(w.r, D.gain, D.next + n2.t * t2, n2, t2);
    D.next += p(e3), D.bar++;
  }
}
function Ye() {
  if (!w || !D) return;
  let e2 = D;
  D = null, e2.gain.gain.setTargetAtTime(0, w.ac.currentTime, 0.5), setTimeout(() => {
    e2.gain.disconnect(), e2.el && (e2.el.pause(), e2.el.removeAttribute(`src`), e2.el.load());
  }, 3500);
}
function Xe(e2) {
  if (!w) return;
  let t2 = w.ac.currentTime, n2 = !Re.has(e2);
  Ye();
  let r2 = w.ac.createGain();
  r2.gain.value = 0, r2.gain.setTargetAtTime(1, t2 + 0.1, 0.8), r2.connect(n2 ? w.file : w.music);
  let i2 = null;
  if (n2) {
    let t3 = i2 = new Audio();
    t3.crossOrigin = `anonymous`, t3.src = o(`music/${e2}`), t3.loop = true, w.ac.createMediaElementSource(t3).connect(r2), t3.addEventListener(`error`, () => {
      t3.getAttribute(`src`) && (Re.add(e2), D?.el === t3 && Ye(), j());
    }, { once: true }), t3.play().catch(() => {
    });
  }
  D = { track: e2, mood: n2 ? null : ne(e2), el: i2, bar: 0, next: t2 + 0.2, gain: r2 }, Je();
}
var Ze = () => T.mute || T.music <= 0 ? null : E.track && E.intensity >= 0.5 && !Re.has(`boss`) ? `boss` : E.track;
function j() {
  if (!w || w.ac.state !== `running`) return;
  let e2 = Ze();
  if (!e2) return Ye();
  D?.track === e2 ? D.el?.paused && D.el.play().catch(() => {
  }) : Xe(e2);
}
var Qe = { dongPhuTinh: `dongPhu`, dongPhuTuyet: `dongPhu`, dongPhuThu: `dongPhu`, nvTuVan: `nguyetTam`, nvTuHa: `nguyetTam`, nvDoanThien: `nguyetTam` };
Object.assign(Qe, { tinhVucChien: `chienTruong`, tienMinhDai: `chienTruong`, siegeCity: `chienTruong`, phongThanCoDia: `hacThach`, siegeCamp: `hacThach`, luanKiemDai: `kiepVan`, dienVoTruong: `kiepVan`, siegeTown: `kiepVan`, chuyenMonDai: `thienMon`, tongMonDia: `lacPhong`, smThaiHu: `thienMon`, smTinhLien: `dongPhu`, smViemHoang: `hacThach`, smUMinh: `nguyetTam`, smVanCo: `namCuong`, smMiAnh: `lacPhong`, smThienCo: `hacThach`, smTuLa: `cuuU`, smBangTam: `bangCung`, smBiNgan: `vanKhe`, smBatCuc: `hacThach`, smNguThi: `huyetTrach`, smThanhTruc: `dongPhu`, smHacGiao: `bichThao`, smMinhDuc: `dongPhu`, smThaiAm: `quangHan` });
var $e = { vanKhe: `village`, lacPhong: `town`, bichThao: `meadow`, meVu: `forest`, hacThach: `mountain`, huyetTrach: `swamp`, coMo: `tomb`, namCuong: `jungle`, cuuU: `underworld`, tuyetLinh: `snow`, bangCung: `snow`, thienMon: `sky`, loiKiep: `thunder`, kiepVan: `thunder`, phiThang: `sky`, huKhong: `cosmic`, honDon: `cosmic`, lietThien: `battlefield`, coThanh: `underworld`, loiNguc: `thunder`, kiepHoa: `fire`, doanTien: `battlefield`, thienHa: `cosmic`, quangHan: `cosmic`, nguyetTam: `underworld`, chienTruong: `battlefield`, tinhVucChien: `battlefield`, matThat: `tomb`, tranYeuThap: `tomb`, tienMinhDai: `sky`, phongThanCoDia: `battlefield`, tongMonDia: `town`, luanKiemDai: `sky`, dienVoTruong: `town`, chuyenMonDai: `sky`, smThaiHu: `mountain`, smTinhLien: `garden`, smViemHoang: `fire`, smUMinh: `underworld`, smVanCo: `jungle`, smMiAnh: `town`, smThienCo: `mountain`, smTuLa: `underworld`, smBangTam: `snow`, smBiNgan: `meadow`, smBatCuc: `mountain`, smNguThi: `swamp`, smThanhTruc: `garden`, smHacGiao: `meadow`, smMinhDuc: `garden`, smThaiAm: `sky`, hoangLang1: `tomb`, hoangLang2: `tomb`, hoangLang3: `tomb`, hoangLangBiKho: `tomb`, tinhKhu: `starRuin`, tinhKieu: `starRiver`, nvTuVan: `thunder`, nvTuHa: `cosmic`, nvDoanThien: `battlefield`, siegeCamp: `meadow`, siegeTown: `battlefield`, siegeCity: `sky`, dongPhu: `garden`, dongPhuTinh: `cosmic`, dongPhuTuyet: `snow`, dongPhuThu: `forest` }, et = 1.2, tt = Float32Array.from({ length: 32 }, (e2, t2) => Math.sin(t2 / 31 * Math.PI / 2)), nt = Float32Array.from(tt).reverse(), M = null, N = /* @__PURE__ */ new Map();
function rt() {
  if (!w || !M?.buf || w.ac.state !== `running`) return;
  let e2 = M.buf, t2 = w.ac, n2 = Math.min(et, e2.duration * 0.45);
  if (!(n2 < 0.05)) for (M.next < t2.currentTime && (M.next = t2.currentTime + 0.05); M.next < t2.currentTime + 0.6; ) {
    let r2 = M.next, i2 = t2.createBufferSource(), a2 = t2.createGain();
    i2.buffer = e2, a2.gain.value = 0, a2.gain.setValueCurveAtTime(tt, r2, n2), a2.gain.setValueCurveAtTime(nt, r2 + e2.duration - n2, n2), i2.connect(a2).connect(M.gain), i2.start(r2), i2.stop(r2 + e2.duration + 0.05), i2.onended = () => a2.disconnect(), M.next = r2 + e2.duration - n2;
  }
}
function P() {
  if (!w || w.ac.state !== `running`) return;
  let e2 = E.amb ? $e[E.amb] ?? null : null;
  if (M?.id === e2) return;
  let t2 = w, n2 = t2.ac.currentTime;
  if (M) {
    let e3 = M.gain;
    e3.gain.setTargetAtTime(0, n2, 0.6), setTimeout(() => e3.disconnect(), 4e3), M = null;
  }
  if (!e2 || !hasBundledAmbientAudio(e2)) return;
  let r2 = t2.ac.createGain();
  r2.gain.value = 0, r2.gain.setTargetAtTime(1, n2 + 0.1, 1.2), r2.connect(t2.amb);
  let i2 = M = { id: e2, buf: null, next: 0, gain: r2 };
  for (let t3 of N.keys()) t3 !== e2 && N.delete(t3);
  let a2 = N.get(e2);
  a2 || N.set(e2, a2 = fetch(o(`amb/${e2}`)).then((e3) => e3.ok ? e3.arrayBuffer() : Promise.reject()).then((e3) => t2.ac.decodeAudioData(e3)).catch(() => null)), a2.then((e3) => {
    M === i2 && e3 && (i2.buf = e3, rt());
  });
}
var it = { warm() {
  if (!Te && (Te = true, w)) {
    Ee(w.ac);
    for (let e2 of [`sk-mdLaw`, `sk-tmPha`, `sk-lgLyMoUyen`, `sk-lgTuyetKy`, `sk-lgTieuPham`, `sk-lgVuongLam`]) C(w.ac, e2);
  }
}, init() {
  if (typeof window > `u`) return () => {
  };
  let e2 = () => {
    let e3 = Ge();
    e3 && (e3.ac.state !== `running` && !document.hidden ? e3.ac.resume().then(() => {
      j(), P();
    }, () => {
    }) : (j(), P()));
  }, t2 = false, n2 = () => {
    if (w) return e2();
    t2 || (A ??= We(), A && (t2 = true, A.resume().catch(() => {
    }), requestAnimationFrame(() => setTimeout(() => {
      t2 = false, e2();
    }, 0))));
  }, r2 = () => {
    w && (document.hidden ? (D?.el?.pause(), w.ac.suspend()) : w.ac.resume().then(() => {
      j(), P();
    }, () => {
    }));
  }, i2 = window.requestIdleCallback, a2 = () => {
    w || Ge();
  };
  i2 ? i2(a2, { timeout: 1500 }) : setTimeout(a2, 1e3);
  let o2 = [`pointerdown`, `touchend`, `keydown`];
  for (let e3 of o2) window.addEventListener(e3, n2, { capture: true, passive: true });
  return document.addEventListener(`visibilitychange`, r2), ze ??= setInterval(() => {
    Je(), rt();
  }, 120), () => {
    for (let e3 of o2) window.removeEventListener(e3, n2, { capture: true });
    document.removeEventListener(`visibilitychange`, r2), clearInterval(ze), ze = void 0;
  };
}, volumes(e2, t2, n2) {
  T = { music: Math.max(0, Math.min(1, e2)), sfx: Math.max(0, Math.min(1, t2)), mute: n2 }, qe(), j();
}, duckVoice(e2) {
  Le !== e2 && (Le = e2, qe());
}, music(e2) {
  E.track = e2 && (Qe[e2] ?? e2), j();
}, ambience(e2) {
  E.amb = e2, P();
}, intensity(e2, t2) {
  let n2 = Math.max(0, Math.min(1, e2));
  n2 >= 0.5 && E.intensity < 0.5 && this.sfx(he.has(`roar-${t2}`) ? `roar-${t2}` : `stinger`), E.intensity = n2, j();
}, sfx(e2, t2 = {}) {
  let n2 = w;
  if (!n2 || n2.ac.state !== `running` || T.mute || T.sfx <= 0) return;
  let r2 = t2.gain ?? 1;
  if (!(r2 >= 0.05)) return;
  t2.pan !== void 0 && !Number.isFinite(t2.pan) && (t2 = { ...t2, pan: 0 });
  let i2 = t2.minion ? `${e2}:minion` : t2.solo ? `fx:${t2.fx}${t2.rate ? `@${t2.rate}` : ``}` : e2, a2 = performance.now(), o2 = a2 - (Be.get(i2) ?? -1e9);
  if (o2 < (t2.minion ? Ve : t2.solo ?? je[e2] ?? 0) || O >= Me) {
    k.dropped++;
    return;
  }
  Be.set(i2, a2);
  let s2 = Oe.has(e2) || !!t2.solo;
  if (Ne.has(e2) || t2.solo) {
    let e3 = o2 < 400 ? (Pe.get(i2) ?? 0) + 1 : 0;
    Pe.set(i2, e3), r2 *= Math.max(0.55, 1 - 0.1 * e3);
  }
  s2 && (r2 *= 0.9 + Math.random() * 0.2);
  let c2 = Fe.has(e2) ? n2.combat : n2.sfx, l2 = c2;
  if (r2 !== 1 || t2.pan) {
    let e3 = n2.ac.createGain();
    if (e3.gain.value = r2, t2.pan && `createStereoPanner` in n2.ac) {
      let r3 = n2.ac.createStereoPanner();
      r3.pan.value = Math.max(-1, Math.min(1, t2.pan)), e3.connect(r3).connect(c2);
    } else e3.connect(c2);
    l2 = e3;
  }
  let u2 = Ie[e2];
  u2 && r2 >= 0.5 && Ke(n2, u2[0], u2[1]);
  let d2 = n2.ac.currentTime + 5e-3, f2 = De(e2, t2), p2;
  if (f2) {
    let r3 = t2.rate ?? (s2 ? 0.94 + Math.random() * 0.12 : 1);
    e2 === `hit` && (r3 *= 1 - Math.min(1, t2.wgt ?? 0) * 0.12);
    let i3 = ke[e2] ?? 0;
    p2 = i3 + Ae(n2.ac, l2, d2 + i3, f2, r3);
    let a3 = e2 === `hit` && t2.crit && S.get(`crit`);
    a3 && (p2 = Math.max(p2, Ae(n2.ac, l2, d2, a3)));
  } else p2 = x[e2](n2.r, l2, d2, t2);
  k.played[e2] = (k.played[e2] ?? 0) + 1, O++, setTimeout(() => {
    O--, l2 !== c2 && l2.disconnect();
  }, (p2 + 0.3) * 1e3);
}, fx(e2, t2) {
  let n2 = (e3) => e3 * (t2.me ? 1 : 0.7) * t2.near;
  switch (e2.k) {
    case `hit`:
      if (e2.dot || e2.resisted) return;
      if (e2.dodged) return this.sfx(`miss`, { gain: n2(0.8) * (t2.mine || t2.target || e2.from === void 0 ? 1 : 0.4), pan: t2.pan });
      if (t2.me && t2.target) return this.sfx(`hurt`, { gain: 0.9, pan: t2.pan });
      {
        let r2 = e2.by ? 0.5 : e2.from === void 0 ? 0.85 : t2.mine ? 1.15 : 0.35;
        return this.sfx(`hit`, { gain: n2(e2.crit ? 1 : 0.8) * r2, pan: t2.pan, el: e2.el, vr: t2.vr, crit: e2.crit && (t2.mine || e2.from === void 0), wgt: t2.wgt, minion: !!e2.by });
      }
    case `hurt`:
      return this.sfx(`hit`, { gain: n2(0.8) * 0.35, pan: t2.pan });
    case `heal`:
      return this.sfx(`heal`, { gain: n2(0.7), pan: t2.pan });
    case `link`:
      return e2.kind === `revive` ? this.sfx(`heal`, { gain: n2(1.2), pan: t2.pan }) : void 0;
    case `atk`:
      return e2.ctr ? this.sfx(`cast`, { gain: n2(0.7), pan: t2.pan, el: `thuy`, fx: `hgCounter` }) : this.sfx(`atk`, { gain: n2(0.6), pan: t2.pan });
    case `cast`: {
      let r2 = t2.sk;
      return r2?.fx && !S.has(`sk-${r2.fx}`) && (r2.fx === `thunder` ? this.sfx(`zap`, { gain: n2(0.6), pan: t2.pan }) : ge.has(r2.fx) && this.sfx(`whoosh`, { gain: n2(0.55), pan: t2.pan })), t2.me && r2?.fx?.startsWith(`lg`) && w && Ke(w, 0.45, 1.8), this.sfx(`cast`, { gain: n2(0.8), pan: t2.pan, el: r2?.element, fx: e2.ln && r2?.fx === `hgThrust` ? `hgLongNo` : r2?.fx || void 0 });
    }
    case `tele`:
      return this.sfx(`warn`, { gain: Math.max(t2.near, 0.35), pan: t2.pan });
    case `boom`:
      return this.sfx(`boom`, { gain: n2(0.9), pan: t2.pan });
    case `bolt`:
      return this.sfx(`bolt`, { gain: t2.me ? 1 : Math.max(0.3, t2.near) });
    case `move`:
      return this.sfx(`move`, { gain: n2(0.6), pan: t2.pan });
    case `lvl`:
      return this.sfx(`lvl`, { gain: t2.me ? 1 : 0.4 * t2.near });
    case `forge`:
      return e2.ok ? this.sfx(`lvl`, { gain: t2.me ? 1 : 0.25 * t2.near }) : void 0;
    case `proc`: {
      let n3 = { ltKimChung: [`cast`, `kim`], ltHoiLong: [`heal`], ltBatDiet: [`lvl`], ltLongTuong: [`boom`], ltThietBo: [`hit`, `kim`], ntGiangLam: [`phap-hit`] }[e2.skill];
      return n3 && (t2.me || t2.near > 0.4) ? this.sfx(n3[0], { gain: t2.me ? 0.6 : 0.25 * t2.near, pan: t2.pan, el: n3[1] }) : void 0;
    }
    case `phap`:
      return e2.hit ? this.sfx(`phap-hit`, { gain: t2.me ? 0.7 : 0.3 * t2.near, pan: t2.pan }) : this.sfx(`phap-tuong`, { gain: t2.me ? 1 : 0.5 * t2.near, pan: t2.pan });
    case `root`:
      return e2.kind === `up` ? t2.me ? this.sfx(`root-up`, { gain: 0.8 }) : void 0 : this.sfx(e2.kind === `mutate` || e2.kind === `awake` ? `root-mutate` : e2.kind === `song` ? `root-song` : `root-talent`, { gain: t2.me ? 1 : 0.4 * t2.near, pan: t2.pan });
    case `react`:
      return this.sfx(`boom`, { gain: n2(0.45), pan: t2.pan });
    case `puppetUp`:
      return this.sfx(`cast`, { gain: n2(0.5), pan: t2.pan, el: `kim`, fx: e2.i >= 4 ? `ntRise` : `puppetAssemble` });
    case `puppetBreak`:
      return e2.quiet ? void 0 : this.sfx(`cast`, { gain: n2(0.7), pan: t2.pan, el: `kim`, fx: `puppetBreak` });
    case `shatter`:
      return this.sfx(`cast`, { gain: n2(e2.half ? 0.55 : 0.85), pan: t2.pan, el: `thuy`, fx: e2.nova ? `btNova` : `btBreak` });
    case `law`:
      if (!S.has(`sk-mdLaw`)) {
        w && C(w.ac, `sk-mdLaw`);
        return;
      }
      return this.sfx(`cast`, { gain: n2(0.7), pan: t2.pan, fx: `mdLaw`, solo: 220 });
    case `death`:
      return this.sfx(`death`, { gain: n2(0.8), pan: t2.pan });
    case `petSkill`: {
      if (e2.skill.startsWith(`ult-`)) {
        let r3 = `pu-${e2.skill.slice(4)}`;
        return me.has(r3) ? this.sfx(r3, { gain: n2(t2.me ? 0.9 : 0.6), pan: t2.pan }) : void 0;
      }
      let r2 = { loiHong: [`zap`], huyenGiap: [`cast`, `thuy`], cuuSac: [`heal`], xuanSinh: [`heal`] }[e2.skill];
      return r2 ? this.sfx(r2[0], { gain: n2(0.45), pan: t2.pan, el: r2[1] }) : void 0;
    }
    case `thi`:
      return e2.snd ? this.sfx(`cast`, { gain: n2(e2.act === `guard` ? 0.6 : 0.8), pan: t2.pan, el: `kim`, fx: e2.act === `guard` ? `ntGuard` : `ntBurst` }) : void 0;
    default:
      return;
  }
}, tmPhase(e2) {
  if (!S.has(`sk-tmPha`)) {
    w && C(w.ac, `sk-tmPha`);
    return;
  }
  this.sfx(`cast`, { gain: 0.45, fx: `tmPha`, solo: 200, rate: 2 ** (([0, 2, 4, 7][e2] ?? 0) / 12) });
}, tmRam() {
  if (!S.has(`sk-tmPha`)) {
    w && C(w.ac, `sk-tmPha`);
    return;
  }
  this.sfx(`cast`, { gain: 0.5, fx: `tmPha`, solo: 160, rate: 2 });
}, stats: () => ({ state: w?.ac.state ?? `none`, samples: S.size, amb: M ? `${M.id}${M.buf ? `` : ` (đang tải)`}` : null, track: D?.track ?? null, file: !!D?.el, bar: D?.bar ?? 0, active: O, played: { ...k.played }, dropped: k.dropped }) }, at = new class {
  #e = n(null);
  get target() {
    return t(this.#e);
  }
  set target(e2) {
    r(this.#e, e2);
  }
  #t = n(null);
  get gvAt() {
    return t(this.#t);
  }
  set gvAt(e2) {
    r(this.#t, e2);
  }
  #n = n(``);
  get action() {
    return t(this.#n);
  }
  set action(e2) {
    r(this.#n, e2, true);
  }
  #r = n(``);
  get ride() {
    return t(this.#r);
  }
  set ride(e2) {
    r(this.#r, e2, true);
  }
  #i = n(0);
  get combatAt() {
    return t(this.#i);
  }
  set combatAt(e2) {
    r(this.#i, e2, true);
  }
  #a = n(false);
  get pathing() {
    return t(this.#a);
  }
  set pathing(e2) {
    r(this.#a, e2, true);
  }
  previewSkin = null;
  #o = n(``);
  get hitId() {
    return t(this.#o);
  }
  set hitId(e2) {
    r(this.#o, e2, true);
  }
  #s = n(0);
  get hitAt() {
    return t(this.#s);
  }
  set hitAt(e2) {
    r(this.#s, e2, true);
  }
  #c = n(null);
  get died() {
    return t(this.#c);
  }
  set died(e2) {
    r(this.#c, e2);
  }
  #l = n(null);
  get mech() {
    return t(this.#l);
  }
  set mech(e2) {
    r(this.#l, e2);
  }
  #u = n(false);
  get floorWarn() {
    return t(this.#u);
  }
  set floorWarn(e2) {
    r(this.#u, e2, true);
  }
  #d = n(``);
  get toaBite() {
    return t(this.#d);
  }
  set toaBite(e2) {
    r(this.#d, e2, true);
  }
  #f = n(-1);
  get trialHp() {
    return t(this.#f);
  }
  set trialHp(e2) {
    r(this.#f, e2, true);
  }
  reset() {
    this.target = null, this.gvAt = null, this.action = ``, this.ride = ``, this.combatAt = 0, this.pathing = false, this.previewSkin = null, this.hitId = ``, this.hitAt = 0, this.died = null, this.mech = null, this.floorWarn = false, this.trialHp = -1, this.toaBite = ``;
  }
}(), ot = new class {
  #e = n(null);
  get base() {
    return t(this.#e);
  }
  set base(e2) {
    r(this.#e, e2);
  }
  #t = n(null);
  get me() {
    return t(this.#t);
  }
  set me(e2) {
    r(this.#t, e2);
  }
  #n = n(null);
  get dest() {
    return t(this.#n);
  }
  set dest(e2) {
    r(this.#n, e2);
  }
  #r = n([]);
  get players() {
    return t(this.#r);
  }
  set players(e2) {
    r(this.#r, e2);
  }
  #i = n([]);
  get near() {
    return t(this.#i);
  }
  set near(e2) {
    r(this.#i, e2);
  }
  #a = n([]);
  get monsters() {
    return t(this.#a);
  }
  set monsters(e2) {
    r(this.#a, e2);
  }
  #o = n([]);
  get looks() {
    return t(this.#o);
  }
  set looks(e2) {
    r(this.#o, e2);
  }
  reset() {
    this.base = null, this.me = null, this.dest = null, this.players = [], this.near = [], this.monsters = [], this.looks = [];
  }
}(), st = { n: 0 }, ct = e({ fps: 0, target: 0 }), lt = e({ n: 0 }), ut = { scene: null };
u(() => {
  at.reset(), ot.reset(), ct.fps = 0, ct.target = 0, ut.scene = null;
});
var F = /* @__PURE__ */ new Map(), I = /* @__PURE__ */ new WeakSet(), dt = 65536, L = 0, R = 0, ft = 0, z = /* @__PURE__ */ new Set();
function pt() {
  for (; R < c && z.size; ) {
    let e2 = z.values().next().value;
    for (let t2 of z) if (t2.urgent()) {
      e2 = t2;
      break;
    }
    z.delete(e2), e2.go();
  }
}
function mt(e2, t2 = true) {
  return new Promise((n2, r2) => {
    z.add({ go: () => {
      R++, ft = Math.max(ft, R), Promise.resolve().then(e2).then(n2, r2).finally(() => {
        R--, pt();
      });
    }, urgent: typeof t2 == `function` ? t2 : () => t2 }), pt();
  });
}
function ht(e2, t2) {
  let n2 = F.get(e2);
  if (n2) return F.delete(e2), F.set(e2, n2), n2.priority ||= t2, n2;
  let r2 = new Image();
  r2.crossOrigin = `anonymous`, I.add(r2);
  let i2, o2 = { im: r2, p: new Promise((e3) => {
    i2 = e3;
  }), bytes: 0, priority: t2 };
  F.set(e2, o2);
  let c2 = () => typeof r2.decode == `function` ? r2.decode().catch(() => {
  }) : Promise.resolve(), l2 = () => {
    if (I.delete(r2), r2.onload = r2.onerror = null, F.get(e2) === o2) {
      o2.bytes = r2.naturalWidth * r2.naturalHeight * 4, L += o2.bytes;
      for (let [e3, t3] of F) {
        if (L <= s) break;
        t3.bytes && (F.delete(e3), L -= t3.bytes);
      }
    }
    i2(r2);
  }, u2 = () => {
    I.delete(r2), r2.onload = r2.onerror = null, F.get(e2) === o2 && F.delete(e2), i2(null);
  };
  return t2 ? (r2.onload = () => {
    (r2.naturalWidth * r2.naturalHeight <= dt ? c2() : mt(c2)).then(l2, u2);
  }, r2.onerror = u2, r2.src = a(e2)) : mt(() => new Promise((t3) => {
    r2.onload = () => {
      c2().then(() => {
        l2(), t3();
      });
    }, r2.onerror = () => {
      u2(), t3();
    }, r2.src = a(e2);
  }), () => o2.priority).catch(u2), o2;
}
var gt = (e2) => ht(e2, true).im, _t = (e2) => {
  let t2 = F.get(e2);
  return t2 && !I.has(t2.im) && t2.im.naturalWidth > 0 ? t2.im : null;
}, vt = (e2, t2 = true) => ht(e2, t2).p, yt = (e2) => I.has(e2), bt = () => ({ bytes: L, images: F.size, active: R, queued: z.size, peak: ft, budget: s, parallel: c }), xt = 200, St = 18e5, Ct = `tkl_trk`, wt = `tkl_trk_src`, B = null, V = () => ({}), H = [], Tt = 1500, Et = 1e4, Dt = 100, U, W = 0, Ot = 0, G = () => {
  try {
    return localStorage;
  } catch {
    return null;
  }
}, kt = () => crypto.randomUUID?.() ?? `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`, K = null;
function At(e2 = Date.now()) {
  if (!K) try {
    K = JSON.parse(G()?.getItem(Ct) ?? `null`);
  } catch {
    K = null;
  }
  (!K || e2 - K.last > St) && (K = { id: `ses_${kt().replace(/-/g, ``).slice(0, 12)}`, n: (K?.n ?? 0) + 1, last: e2 }, qt().then((e3) => q(`game_session_start`, e3))), K.last = e2;
  try {
    G()?.setItem(Ct, JSON.stringify(K));
  } catch {
  }
  return K;
}
var jt = (() => {
  let e2 = new URLSearchParams(location.search), t2 = (e2.get(`src`) ?? e2.get(`utm_source`) ?? ``).toLowerCase().replace(/[^a-z0-9_]/g, `_`).slice(0, 32), n2 = ``;
  try {
    n2 = sessionStorage.getItem(wt) ?? ``;
  } catch {
  }
  let r2 = (() => {
    try {
      return new URL(document.referrer).hostname;
    } catch {
      return ``;
    }
  })(), i2 = navigator.userAgent, a2 = t2 || n2 || (/GiG/i.test(i2) ? `gig_app` : /Zalo/i.test(i2) || /zalo/.test(r2) ? `zalo_link` : /FBAN|FBAV|FB_IAB|Messenger/.test(i2) || /facebook|fb\.com/.test(r2) ? `facebook` : /(^|\.)gig\.vn$/.test(r2) ? `gig_vn` : /tklgame\.com$/.test(location.hostname) ? `tklgame_com` : `other`);
  try {
    sessionStorage.setItem(wt, a2);
  } catch {
  }
  return a2;
})();
function q(e2, t2 = {}, n2 = {}) {
  let r2 = Date.now(), i2 = At(r2), a2 = V(), o2 = { session_id: i2.id, role_id: a2.role_id, server_id: a2.server_id, level: n2.level ?? a2.level, power: n2.power ?? a2.power, vip_level: n2.vip ?? a2.vip_level, build_version: d, entry_source: jt, event_ts: r2, event_id: kt(), ...t2 };
  for (let e3 in o2) (o2[e3] === void 0 || o2[e3] === ``) && delete o2[e3];
  H.push([e2, JSON.stringify(o2), o2]) > xt && H.shift(), W ||= r2, J();
}
var Mt = () => Math.max(0, W + Et - Date.now());
function J(e2 = Math.min(Tt, Mt())) {
  B && H.length && (clearTimeout(U), U = setTimeout(() => {
    U = void 0;
    let e3 = Ot + Tt - Date.now();
    if (e3 > 0 && Mt() > 0) {
      J(Math.min(e3, Mt()));
      return;
    }
    Nt(1), W = H.length ? Date.now() : 0, J(Dt);
  }, e2));
}
function Nt(e2) {
  for (let [t2, n2, r2] of H.splice(0, e2)) try {
    B(t2, n2, r2);
  } catch (e3) {
    console.error(`[track]`, e3);
  }
}
function Pt() {
  B && (clearTimeout(U), U = void 0, Nt(H.length), W = 0);
}
function Ft(e2) {
  B = e2, H.length && (W = Date.now()), J();
}
function It(e2) {
  V = e2;
}
var Lt = () => V().map_id, Y = document.visibilityState === `visible` ? performance.now() : -1, X = 0;
function Z(e2) {
  let t2 = performance.now();
  Y >= 0 && (X += t2 - Y, Y = e2 === `background` || e2 === `close_tab` ? -1 : t2), !(X < 1e3) && (q(`game_engagement`, { engagement_time_msec: Math.round(X), trigger: e2 }), X = 0);
}
var Rt = 0, zt = 0, Bt = false;
function Vt() {
  Rt = performance.now();
  let e2 = (() => {
    try {
      return !G()?.getItem(`tkl_trk_seen`);
    } catch {
      return false;
    }
  })();
  try {
    G()?.setItem(`tkl_trk_seen`, `1`);
  } catch {
  }
  zt = +!!e2, q(`loading_start`, { screen_name: `boot_loading`, is_first_time: zt, network_type: $() }), document.addEventListener(`visibilitychange`, () => {
    document.visibilityState === `hidden` ? (Z(`background`), Pt()) : (Y = performance.now(), At());
  }), addEventListener(`pagehide`, () => {
    Wt(`abandon`), Z(`close_tab`), Pt();
  }), setInterval(() => {
    document.visibilityState === `visible` && Z(`heartbeat`);
  }, 6e4);
  let t2 = 0, n2 = () => {
    let e3 = Date.now();
    e3 - t2 > 3e4 && (t2 = e3, At(e3));
  };
  addEventListener(`pointerdown`, n2, { passive: true, capture: true }), addEventListener(`keydown`, n2, { passive: true, capture: true });
  let r2 = () => {
    Ot = Date.now();
  };
  for (let e3 of [`pointerdown`, `pointermove`, `keydown`, `wheel`]) addEventListener(e3, r2, { passive: true, capture: true });
}
function Ht(e2) {
  !Bt && Rt && (Bt = true, q(`loading_complete`, { screen_name: `boot_loading`, loading_time_ms: Math.round(performance.now() - Rt), is_first_time: zt, network_type: $(), target_map_id: e2 }));
}
var Q = null, Ut = (e2, t2) => {
  Q = { map: e2, from: t2, at: performance.now() };
};
function Wt(e2 = `ok`) {
  Q &&= (q(`map_load`, { map_id: Q.map, from_map_id: Q.from, loading_time_ms: Math.round(performance.now() - Q.at), result: e2, network_type: $() }), null);
}
function $() {
  let e2 = navigator.connection;
  return e2 ? e2.type === `wifi` || e2.type === `ethernet` ? `wifi` : e2.effectiveType === `4g` ? `4g` : e2.effectiveType === `3g` || e2.effectiveType === `2g` || e2.effectiveType === `slow-2g` ? `3g` : e2.type === `cellular` ? `4g` : `unknown` : `unknown`;
}
var Gt = 0;
function Kt(e2) {
  ++Gt > 20 || q(`client_error`, { error_type: e2, map_id: V().map_id });
}
async function qt() {
  let e2 = navigator.userAgent, t2 = navigator, n2 = await Promise.race([t2.userAgentData?.getHighEntropyValues?.([`model`]).catch(() => void 0), new Promise((e3) => setTimeout(e3, 1e3))]), r2 = /iPhone|iPad|iPod/.test(e2) || /Macintosh/.test(e2) && navigator.maxTouchPoints > 1, i2 = /Android/.test(e2), a2 = r2 || i2, o2 = r2 ? `iOS` : i2 ? `Android` : /Windows/.test(e2) ? `Windows` : /Mac OS X/.test(e2) ? `macOS` : `other`, s2 = (r2 ? /OS (\d+[._]\d+)/.exec(e2)?.[1]?.replace(`_`, `.`) : i2 ? /Android (\d+(?:\.\d+)?)/.exec(e2)?.[1] : /Windows NT (\d+\.\d+)/.exec(e2)?.[1] ?? /Mac OS X (\d+[._]\d+)/.exec(e2)?.[1]?.replace(`_`, `.`)) ?? void 0, c2 = /Zalo/i.test(e2) ? `Zalo_InApp_Browser` : /FBAN|FBAV|FB_IAB|Messenger/.test(e2) ? `Facebook_InApp_Browser` : /GiG/i.test(e2) ? `GiG_InApp_WebView` : a2 ? /CriOS|Chrome/.test(e2) ? `Chrome Mobile` : /Safari/.test(e2) ? `Mobile Safari` : `Mobile Other` : /Edg\//.test(e2) ? `Desktop Edge` : /Chrome/.test(e2) ? `Desktop Chrome` : /Firefox/.test(e2) ? `Desktop Firefox` : /Safari/.test(e2) ? `Desktop Safari` : `Desktop Other`, l2 = /iPhone/.test(e2) ? `iPhone` : r2 ? `iPad` : i2 ? n2?.model || /;\s*([^;)]+?)\s+Build\//.exec(e2)?.[1] || `Android` : `PC_${c2.replace(`Desktop `, ``)}`;
  return { session_number: K?.n, device_model: l2, browser_name: c2, os_name: o2, os_version: s2, device_memory_gb: t2.deviceMemory };
}
export { it as C, ut as S, lt as _, Ut as a, at as b, Ht as c, gt as d, bt as f, _t as g, vt as h, Wt as i, Kt as l, mt as m, Ft as n, q as o, yt as p, Z as r, Vt as s, It as t, Lt as u, ct as v, ot as x, st as y };
