// Thiên Kiếp Lục — src/game/network/track.js
import { _n as e } from "../data/nguyenThan.js";
import { x as t } from "../data/artIndex.js";
import { t as n } from "../core/audioUrl.js";
import { c as r, l as i, p as a } from "../core/settings.js";
import { t as o } from "../core/version.v2.js";
import { createResourceLoadQueue } from "../shared/resourceLoadQueue.js";
import { hasBundledAmbientAudio } from "../shared/ambientAudio.js";
var s = { gong: [0, 2, 4, 7, 9], shang: [0, 2, 5, 7, 10], jue: [0, 3, 5, 8, 10], zhi: [0, 2, 5, 7, 9], yu: [0, 3, 5, 7, 10], hira: [0, 2, 3, 7, 8] }, c = (e2) => 240 / e2.bpm, l = [[0, 2, 1, 3, 2, 4, 3, 0], [0, 1, 2, 1, 3, 2, 1, 0], [2, 3, 4, 3, 2, 1, 2, 0], [0, 3, 2, 4, 3, 1, 2, 0]], u = [-2, -1, -1, -1, 0, 1, 1, 1, 2], d = { title: { root: 60, scale: `gong`, bpm: 66, density: 0.36, flute: 0.5, bell: 0.35, drone: true, drum: false, seed: 11 }, vanKhe: { root: 57, scale: `yu`, bpm: 52, density: 0.22, flute: 0.6, bell: 0.55, drone: true, drum: false, seed: 23 }, lacPhong: { root: 62, scale: `gong`, bpm: 84, density: 0.52, flute: 0.35, bell: 0.15, drone: false, drum: false, seed: 37 }, tranMon: { root: 60, scale: `yu`, bpm: 94, density: 0.6, flute: 0.25, bell: 0.15, drone: true, drum: true, seed: 432 }, bichThao: { root: 64, scale: `zhi`, bpm: 74, density: 0.42, flute: 0.5, bell: 0.1, drone: false, drum: false, seed: 41 }, meVu: { root: 62, scale: `jue`, bpm: 58, density: 0.28, flute: 0.7, bell: 0.4, drone: true, drum: false, seed: 53 }, hacThach: { root: 57, scale: `shang`, bpm: 68, density: 0.3, flute: 0.25, bell: 0.3, drone: true, drum: true, seed: 61 }, huyetTrach: { root: 55, scale: `hira`, bpm: 56, density: 0.2, flute: 0.3, bell: 0.45, drone: true, drum: false, seed: 73 }, coMo: { root: 52, scale: `hira`, bpm: 48, density: 0.15, flute: 0.2, bell: 0.6, drone: true, drum: false, seed: 89 }, namCuong: { root: 59, scale: `zhi`, bpm: 64, density: 0.34, flute: 0.65, bell: 0.2, drone: true, drum: true, seed: 111 }, cuuU: { root: 47, scale: `hira`, bpm: 50, density: 0.14, flute: 0.12, bell: 0.6, drone: true, drum: false, seed: 123 }, tuyetLinh: { root: 50, scale: `yu`, bpm: 58, density: 0.22, flute: 0.5, bell: 0.35, drone: true, drum: false, seed: 131 }, bangCung: { root: 53, scale: `hira`, bpm: 48, density: 0.12, flute: 0.2, bell: 0.7, drone: true, drum: false, seed: 143 }, thienMon: { root: 62, scale: `zhi`, bpm: 66, density: 0.3, flute: 0.7, bell: 0.45, drone: true, drum: false, seed: 157 }, loiKiep: { root: 45, scale: `hira`, bpm: 78, density: 0.36, flute: 0.25, bell: 0.3, drone: true, drum: true, seed: 169 }, kiepVan: { root: 48, scale: `hira`, bpm: 72, density: 0.3, flute: 0.3, bell: 0.4, drone: true, drum: true, seed: 181 }, phiThang: { root: 64, scale: `yu`, bpm: 54, density: 0.2, flute: 0.6, bell: 0.7, drone: true, drum: false, seed: 193 }, huKhong: { root: 59, scale: `yu`, bpm: 50, density: 0.16, flute: 0.45, bell: 0.75, drone: true, drum: false, seed: 205 }, honDon: { root: 46, scale: `hira`, bpm: 60, density: 0.24, flute: 0.3, bell: 0.55, drone: true, drum: true, seed: 217 }, lietThien: { root: 57, scale: `zhi`, bpm: 56, density: 0.22, flute: 0.65, bell: 0.35, drone: true, drum: false, seed: 229 }, coThanh: { root: 50, scale: `shang`, bpm: 52, density: 0.18, flute: 0.25, bell: 0.6, drone: true, drum: true, seed: 241 }, loiNguc: { root: 47, scale: `hira`, bpm: 70, density: 0.26, flute: 0.2, bell: 0.5, drone: true, drum: true, seed: 253 }, kiepHoa: { root: 45, scale: `shang`, bpm: 58, density: 0.2, flute: 0.35, bell: 0.3, drone: true, drum: true, seed: 263 }, phongLo: { root: 45, scale: `shang`, bpm: 76, density: 0.45, flute: 0.18, bell: 0.2, drone: true, drum: true, seed: 271 }, doanTien: { root: 62, scale: `gong`, bpm: 60, density: 0.24, flute: 0.65, bell: 0.55, drone: true, drum: false, seed: 271 }, thienHa: { root: 57, scale: `yu`, bpm: 52, density: 0.18, flute: 0.4, bell: 0.7, drone: true, drum: false, seed: 283 }, quangHan: { root: 64, scale: `yu`, bpm: 54, density: 0.2, flute: 0.5, bell: 0.75, drone: true, drum: false, seed: 293 }, nguyetTam: { root: 52, scale: `shang`, bpm: 62, density: 0.24, flute: 0.35, bell: 0.55, drone: true, drum: true, seed: 307 }, nvTuVan: { root: 55, scale: `shang`, bpm: 76, density: 0.28, flute: 0.45, bell: 0.35, drone: true, drum: true, seed: 401 }, nvTuHa: { root: 53, scale: `yu`, bpm: 58, density: 0.22, flute: 0.3, bell: 0.7, drone: true, drum: false, seed: 402 }, nvDoanThien: { root: 50, scale: `shang`, bpm: 84, density: 0.3, flute: 0.2, bell: 0.3, drone: true, drum: true, seed: 403 }, chienTruong: { root: 57, scale: `shang`, bpm: 92, density: 0.34, flute: 0.2, bell: 0.2, drone: true, drum: true, seed: 97 }, tinhVucChien: { root: 62, scale: `yu`, bpm: 96, density: 0.32, flute: 0.25, bell: 0.45, drone: true, drum: true, seed: 131 }, matThat: { root: 50, scale: `hira`, bpm: 66, density: 0.22, flute: 0.15, bell: 0.45, drone: true, drum: true, seed: 103 }, tranYeuThap: { root: 48, scale: `hira`, bpm: 72, density: 0.26, flute: 0.15, bell: 0.5, drone: true, drum: true, seed: 229 }, tienMinhDai: { root: 60, scale: `gong`, bpm: 96, density: 0.38, flute: 0.35, bell: 0.3, drone: true, drum: true, seed: 311 }, phongThanCoDia: { root: 55, scale: `shang`, bpm: 88, density: 0.34, flute: 0.25, bell: 0.25, drone: true, drum: true, seed: 337 }, siegeCamp: { root: 57, scale: `jue`, bpm: 92, density: 0.34, flute: 0.35, bell: 0.3, drone: true, drum: true, seed: 431 }, siegeTown: { root: 55, scale: `shang`, bpm: 96, density: 0.38, flute: 0.3, bell: 0.3, drone: true, drum: true, seed: 433 }, siegeCity: { root: 53, scale: `gong`, bpm: 100, density: 0.42, flute: 0.3, bell: 0.35, drone: true, drum: true, seed: 439 }, luanKiemDai: { root: 62, scale: `gong`, bpm: 84, density: 0.3, flute: 0.45, bell: 0.35, drone: true, drum: true, seed: 359 }, dienVoTruong: { root: 60, scale: `shang`, bpm: 92, density: 0.36, flute: 0.5, bell: 0.3, drone: true, drum: true, seed: 443 }, chuyenMonDai: { root: 62, scale: `gong`, bpm: 76, density: 0.26, flute: 0.5, bell: 0.4, drone: true, drum: true, seed: 467 }, tongMonDia: { root: 57, scale: `yu`, bpm: 60, density: 0.26, flute: 0.6, bell: 0.4, drone: true, drum: false, seed: 353 }, dongPhu: { root: 60, scale: `yu`, bpm: 58, density: 0.22, flute: 0.55, bell: 0.45, drone: true, drum: false, seed: 461 }, dongPhuTinh: { root: 62, scale: `yu`, bpm: 54, density: 0.2, flute: 0.4, bell: 0.6, drone: true, drum: false, seed: 462 }, dongPhuTuyet: { root: 59, scale: `yu`, bpm: 52, density: 0.18, flute: 0.5, bell: 0.5, drone: true, drum: false, seed: 463 }, dongPhuThu: { root: 57, scale: `yu`, bpm: 60, density: 0.24, flute: 0.6, bell: 0.35, drone: true, drum: false, seed: 464 }, hoangLang1: { root: 52, scale: `shang`, bpm: 80, density: 0.3, flute: 0.2, bell: 0.35, drone: true, drum: true, seed: 401 }, hoangLang2: { root: 55, scale: `hira`, bpm: 70, density: 0.24, flute: 0.2, bell: 0.6, drone: true, drum: true, seed: 409 }, hoangLang3: { root: 48, scale: `shang`, bpm: 66, density: 0.22, flute: 0.15, bell: 0.55, drone: true, drum: true, seed: 419 }, hoangLangBiKho: { root: 50, scale: `hira`, bpm: 92, density: 0.34, flute: 0.15, bell: 0.45, drone: true, drum: true, seed: 431 }, tinhKhu: { root: 55, scale: `yu`, bpm: 76, density: 0.3, flute: 0.3, bell: 0.6, drone: true, drum: true, seed: 487 }, tinhKieu: { root: 57, scale: `shang`, bpm: 72, density: 0.26, flute: 0.45, bell: 0.45, drone: true, drum: true, seed: 503 }, smThaiHu: { root: 62, scale: `gong`, bpm: 66, density: 0.24, flute: 0.6, bell: 0.35, drone: true, drum: false, seed: 509 } };
for (let [e2, [t2, n2]] of [[`smTinhLien`, `dongPhu`], [`smViemHoang`, `hacThach`], [`smUMinh`, `nguyetTam`], [`smVanCo`, `namCuong`], [`smMiAnh`, `lacPhong`], [`smThienCo`, `hacThach`], [`smTuLa`, `cuuU`], [`smBangTam`, `bangCung`], [`smBiNgan`, `vanKhe`], [`smBatCuc`, `hacThach`], [`smNguThi`, `huyetTrach`], [`smThanhTruc`, `dongPhu`], [`smHacGiao`, `bichThao`], [`smMinhDuc`, `dongPhu`], [`smThaiAm`, `quangHan`]].entries()) d[t2] = { ...d[n2], seed: 511 + e2 };
var f = (e2) => d[e2] ?? d.title;
function p(e2, t2) {
  let n2 = s[e2.scale];
  return e2.root + 12 * Math.floor(t2 / 5) + n2[(t2 % 5 + 5) % 5];
}
function ee(t2, n2, r2 = 0) {
  let i2 = (n2 % 8 + 8) % 8, a2 = e(t2.seed * 1009 + i2 * 17 + Math.floor(n2 / 8) % 4 * 131), o2 = [], s2 = l[t2.seed % l.length][i2] + (a2() < 0.25 ? 5 : 0), c2 = Math.min(1, t2.density * (1 + r2 * 0.8)), d2 = s2;
  for (let e2 = 0; e2 < 8; e2++) {
    let n3 = e2 % 4 == 0 ? 1 : e2 % 2 == 0 ? 0.75 : 0.5;
    if (a2() > c2 * n3 * 1.4) continue;
    let r3 = u[Math.floor(a2() * u.length)];
    Math.abs(d2 - s2) > 3 && (r3 = Math.sign(s2 - d2)), d2 = Math.max(-2, Math.min(9, d2 + r3)), o2.push({ t: e2 / 2, dur: 1, midi: p(t2, d2), vel: 0.45 + a2() * 0.4, kind: `pluck` });
  }
  if (i2 === 7) {
    for (let e2 = o2.length - 1; e2 >= 0; e2--) o2[e2].t >= 3 && o2.splice(e2, 1);
    o2.push({ t: 3, dur: 1.5, midi: p(t2, 0), vel: 0.8, kind: `pluck` });
  }
  if (i2 % 2 == 1 && a2() < t2.flute) {
    let e2 = 1 + Math.floor(a2() * 2);
    for (let n3 = 0; n3 < e2; n3++) {
      let e3 = n3 === 0 ? Math.floor(a2() * 2) : 2;
      o2.push({ t: e3, dur: 2 + a2() * 1.5, midi: p(t2, Math.min(9, s2 + 5 + (a2() < 0.5 ? 0 : 2))), vel: 0.55, kind: `flute` });
    }
  }
  return (i2 === 0 || i2 === 4) && a2() < t2.bell * (i2 === 0 ? 1 : 0.5) && o2.push({ t: 0, dur: 8, midi: p(t2, 5), vel: 0.5, kind: `bell` }), t2.drone && (i2 === 0 || i2 === 4) && (o2.push({ t: 0, dur: 16, midi: t2.root - 24, vel: 0.4, kind: `drone` }), o2.push({ t: 0, dur: 16, midi: t2.root - 24 + 7, vel: 0.28, kind: `drone` })), r2 >= 0.5 ? (o2.push({ t: 0, dur: 1, midi: 0, vel: 0.95, kind: `drum` }, { t: 2, dur: 1, midi: 0, vel: 0.7, kind: `drum` }), r2 >= 0.8 && o2.push({ t: 1.5, dur: 0.5, midi: 0, vel: 0.5, kind: `rim` }, { t: 3.5, dur: 0.5, midi: 0, vel: 0.5, kind: `rim` })) : t2.drum && o2.push({ t: 0, dur: 1, midi: 0, vel: 0.45, kind: `drum` }), o2.sort((e2, t3) => e2.t - t3.t);
}
var m = (e2) => 440 * 2 ** ((e2 - 69) / 12), h = 1e-4;
function te(e2, t2, n2, r2, i2) {
  e2.setValueAtTime(h, t2), e2.linearRampToValueAtTime(r2, t2 + Math.max(1e-3, n2)), e2.exponentialRampToValueAtTime(h, t2 + n2 + i2);
}
function g(e2, t2, n2, r2) {
  let i2 = e2.ac.createOscillator(), a2 = e2.ac.createGain();
  i2.type = r2.type ?? `sine`, i2.frequency.setValueAtTime(r2.f, n2), r2.to && i2.frequency.exponentialRampToValueAtTime(Math.max(1, r2.to), n2 + (r2.a ?? 0) + r2.d), r2.detune && (i2.detune.value = r2.detune), te(a2.gain, n2, r2.a ?? 2e-3, r2.peak, r2.d);
  let o2 = i2;
  if (r2.lp) {
    let t3 = e2.ac.createBiquadFilter();
    t3.type = `lowpass`, t3.frequency.value = r2.lp, i2.connect(t3), o2 = t3;
  }
  o2.connect(a2).connect(t2), i2.start(n2), i2.stop(n2 + (r2.a ?? 2e-3) + r2.d + 0.05);
}
function _(e2, t2, n2, r2) {
  let i2 = e2.ac.createBufferSource(), a2 = e2.ac.createBiquadFilter(), o2 = e2.ac.createGain();
  i2.buffer = e2.noise, i2.loop = true, a2.type = r2.kind ?? `bandpass`, a2.Q.value = r2.q ?? 1, a2.frequency.setValueAtTime(r2.f, n2), r2.to && a2.frequency.exponentialRampToValueAtTime(Math.max(20, r2.to), n2 + (r2.a ?? 0) + r2.d), te(o2.gain, n2, r2.a ?? 2e-3, r2.peak, r2.d), i2.connect(a2).connect(o2).connect(t2), i2.start(n2, n2 * 7.31 % 0.8), i2.stop(n2 + (r2.a ?? 2e-3) + r2.d + 0.05);
}
function ne(e2, t2, n2, r2, i2, a2) {
  let o2 = m(r2), s2 = Math.min(a2 + 0.4, 1.9 - r2 / 70), c2 = e2.ac.createBiquadFilter();
  c2.type = `lowpass`, c2.frequency.setValueAtTime(Math.min(5e3, o2 * 7), n2), c2.frequency.exponentialRampToValueAtTime(Math.max(500, o2 * 1.5), n2 + s2), c2.connect(t2), g(e2, c2, n2, { type: `triangle`, f: o2, d: s2, peak: 0.2 * i2 }), g(e2, c2, n2, { f: o2 * 2, d: s2 * 0.6, peak: 0.07 * i2, detune: 4 }), g(e2, c2, n2, { f: o2 * 3.01, d: s2 * 0.35, peak: 0.03 * i2 }), _(e2, t2, n2, { kind: `highpass`, f: 3500, d: 0.012, peak: 0.05 * i2 });
}
function re(e2, t2, n2, r2, i2, a2) {
  let o2 = m(r2), s2 = e2.ac.createOscillator(), c2 = e2.ac.createGain(), l2 = e2.ac.createOscillator(), u2 = e2.ac.createGain();
  s2.type = `sine`, s2.frequency.value = o2, l2.frequency.value = 5.2, u2.gain.setValueAtTime(0, n2), u2.gain.linearRampToValueAtTime(o2 * 6e-3, n2 + 0.5), l2.connect(u2).connect(s2.frequency);
  let d2 = 0.13 * i2, f2 = n2 + a2;
  c2.gain.setValueAtTime(h, n2), c2.gain.linearRampToValueAtTime(d2, n2 + 0.16), c2.gain.setValueAtTime(d2, Math.max(n2 + 0.17, f2 - 0.25)), c2.gain.exponentialRampToValueAtTime(h, f2 + 0.1), s2.connect(c2).connect(t2), s2.start(n2), l2.start(n2), s2.stop(f2 + 0.15), l2.stop(f2 + 0.15), g(e2, t2, n2, { f: o2 * 2, a: 0.2, d: a2 * 0.8, peak: 0.02 * i2 }), _(e2, t2, n2, { f: o2 * 2, q: 6, a: 0.12, d: a2, peak: 0.035 * i2 });
}
var ie = [[1, 1, 1], [2, 0.5, 0.7], [2.76, 0.34, 0.5], [5.4, 0.18, 0.3], [8.93, 0.1, 0.18]];
function v(e2, t2, n2, r2, i2, a2) {
  let o2 = m(r2);
  for (let [r3, s2, c2] of ie) g(e2, t2, n2, { f: o2 * r3, d: a2 * c2, peak: 0.09 * i2 * s2 });
}
function ae(e2, t2, n2, r2, i2, a2) {
  let o2 = m(r2), s2 = e2.ac.createBiquadFilter(), c2 = e2.ac.createGain();
  s2.type = `lowpass`, s2.frequency.value = 260, s2.Q.value = 0.7;
  let l2 = 0.16 * i2, u2 = n2 + a2;
  c2.gain.setValueAtTime(h, n2), c2.gain.linearRampToValueAtTime(l2, n2 + 2.2), c2.gain.setValueAtTime(l2, u2 - 2.5), c2.gain.exponentialRampToValueAtTime(h, u2), s2.connect(c2).connect(t2);
  for (let t3 of [-7, 7]) {
    let r3 = e2.ac.createOscillator();
    r3.type = `sawtooth`, r3.frequency.value = o2, r3.detune.value = t3, r3.connect(s2), r3.start(n2), r3.stop(u2 + 0.1);
  }
}
function oe(e2, t2, n2, r2) {
  g(e2, t2, n2, { f: 120, to: 46, d: 0.45, peak: 0.55 * r2 }), _(e2, t2, n2, { kind: `lowpass`, f: 700, d: 0.09, peak: 0.22 * r2 });
}
function se(e2, t2, n2, r2) {
  g(e2, t2, n2, { type: `triangle`, f: 920, d: 0.05, peak: 0.1 * r2 }), _(e2, t2, n2, { kind: `highpass`, f: 3200, d: 0.04, peak: 0.06 * r2 });
}
function ce(e2, t2, n2, r2, i2) {
  let a2 = r2.dur * i2;
  switch (r2.kind) {
    case `pluck`:
      return ne(e2, t2, n2, r2.midi, r2.vel, a2);
    case `flute`:
      return re(e2, t2, n2, r2.midi, r2.vel, a2);
    case `bell`:
      return v(e2, t2, n2, r2.midi, r2.vel, a2);
    case `drone`:
      return ae(e2, t2, n2, r2.midi, r2.vel, a2);
    case `drum`:
      return oe(e2, t2, n2, r2.vel);
    case `rim`:
      return se(e2, t2, n2, r2.vel);
  }
}
function le(e2, t2, n2, r2, i2) {
  switch (r2) {
    case `kim`:
      g(e2, t2, n2, { type: `triangle`, f: 1900, to: 1500, d: 0.22, peak: 0.1 * i2 }), g(e2, t2, n2, { f: 2870, d: 0.14, peak: 0.05 * i2 });
      break;
    case `moc`:
      g(e2, t2, n2, { type: `triangle`, f: 230, to: 150, d: 0.12, peak: 0.2 * i2, lp: 900 });
      break;
    case `thuy`:
      g(e2, t2, n2, { f: 380, to: 900, d: 0.1, peak: 0.12 * i2 });
      break;
    case `hoa`:
      _(e2, t2, n2, { kind: `highpass`, f: 2400, d: 0.14, peak: 0.12 * i2 }), _(e2, t2, n2 + 0.05, { kind: `highpass`, f: 3200, d: 0.08, peak: 0.08 * i2 });
      break;
    case `tho`:
      g(e2, t2, n2, { f: 95, to: 55, d: 0.2, peak: 0.3 * i2 });
  }
}
var y = { "root-up": (e2, t2, n2) => (g(e2, t2, n2, { f: 1760, d: 0.25, peak: 0.08 }), g(e2, t2, n2 + 0.04, { f: 2637, d: 0.2, peak: 0.05 }), 0.35), "root-talent": (e2, t2, n2) => ([659, 784, 988, 1319].forEach((r2, i2) => v(e2, t2, n2 + i2 * 0.08, 12 * Math.log2(r2 / 440) + 69, 0.8, 1)), 1.4), "root-song": (e2, t2, n2) => ([[523, 659, 784], [698, 880, 1047]].forEach((r2, i2) => r2.forEach((r3, a2) => v(e2, t2, n2 + i2 * 0.12 + a2 * 0.03, 12 * Math.log2(r3 / 440) + 69, 0.9, 1.2))), 1.6), "tier-array": (e2, t2, n2) => ([880, 1175, 1568].forEach((r2, i2) => v(e2, t2, n2 + i2 * 0.07, 12 * Math.log2(r2 / 440) + 69, 0.5, 0.9)), _(e2, t2, n2, { f: 1800, to: 3600, q: 2, d: 0.5, peak: 0.03 }), 1.1), "root-mutate": (e2, t2, n2) => ([523, 784, 1047].forEach((r2, i2) => v(e2, t2, n2 + i2 * 0.12, 12 * Math.log2(r2 / 440) + 69, 1, 1.4)), _(e2, t2, n2, { f: 2500, to: 5e3, q: 2, d: 0.6, peak: 0.06 }), 1.8), "phap-tuong": (e2, t2, n2) => (_(e2, t2, n2 + 0.05, { f: 400, to: 3e3, q: 1, d: 0.5, peak: 0.08 }), g(e2, t2, n2 + 420 / 1e3, { f: 55, to: 40, d: 0.5, peak: 0.3 }), [392, 523, 784].forEach((r2, i2) => v(e2, t2, n2 + 0.8 + i2 * 0.1, 12 * Math.log2(r2 / 440) + 69, 1, 1.4)), 2.4), "phap-hit": (e2, t2, n2) => (_(e2, t2, n2, { f: 600, to: 2400, q: 1, d: 0.25, peak: 0.1 }), g(e2, t2, n2 + 0.18, { f: 90, to: 50, d: 0.25, peak: 0.25 }), 0.6), drop: (e2, t2, n2, r2) => (g(e2, t2, n2, { type: `triangle`, f: 240, to: 150, d: 0.08, peak: 0.08 }), g(e2, t2, n2 + 0.03, { f: 2637, d: 0.1, peak: 0.07 }), g(e2, t2, n2 + 0.1, { f: 3136, d: 0.14, peak: 0.05 }), r2.crit && [1568, 2093, 2637].forEach((r3, i2) => v(e2, t2, n2 + 0.16 + i2 * 0.06, 12 * Math.log2(r3 / 440) + 69, 0.5, 0.8)), r2.crit ? 0.9 : 0.3), "gv-plant": (e2, t2, n2) => (_(e2, t2, n2, { kind: `bandpass`, f: 900, q: 1.5, d: 0.05, peak: 0.06 }), _(e2, t2, n2 + 0.1, { kind: `bandpass`, f: 900, q: 1.5, d: 0.05, peak: 0.06 }), g(e2, t2, n2 + 0.22, { f: 880, to: 1760, d: 0.08, peak: 0.08 }), 0.4), "gv-harvest": (e2, t2, n2) => (_(e2, t2, n2, { kind: `bandpass`, f: 2600, q: 1.2, d: 0.18, peak: 0.05 }), [1319, 1760].forEach((r2, i2) => v(e2, t2, n2 + 0.2 + i2 * 0.09, 12 * Math.log2(r2 / 440) + 69, 0.5, 0.8)), 0.7), "gv-care": (e2, t2, n2) => {
  for (let r2 = 0; r2 < 6; r2++) g(e2, t2, n2 + r2 * 0.06, { f: 2400 + r2 % 3 * 400, to: 1800, d: 0.04, peak: 0.04 });
  return _(e2, t2, n2 + 0.35, { kind: `highpass`, f: 6e3, d: 0.3, peak: 0.03 }), 0.7;
}, "gv-steal": (e2, t2, n2) => (_(e2, t2, n2, { kind: `bandpass`, f: 2800, q: 1.5, d: 0.1, peak: 0.05 }), _(e2, t2, n2 + 0.14, { f: 1500, to: 5e3, q: 1, d: 0.2, peak: 0.05 }), 0.4), "gv-repel": (e2, t2, n2) => (g(e2, t2, n2, { type: `triangle`, f: 1760, to: 2637, d: 0.12, peak: 0.08 }), g(e2, t2, n2 + 0.1, { type: `triangle`, f: 2637, to: 1319, d: 0.18, peak: 0.07 }), 0.4), "gv-lo": (e2, t2, n2) => (g(e2, t2, n2, { type: `triangle`, f: 1400, to: 1200, d: 0.08, peak: 0.08 }), _(e2, t2, n2 + 0.1, { f: 400, to: 2500, q: 0.8, d: 0.45, peak: 0.06 }), 0.7), "gv-eat": (e2, t2, n2) => (g(e2, t2, n2, { f: 300, to: 520, d: 0.08, peak: 0.08 }), [784, 1047, 1319].forEach((r2, i2) => v(e2, t2, n2 + 0.15 + i2 * 0.08, 12 * Math.log2(r2 / 440) + 69, 0.6, 0.8)), 0.9), "gv-up": (e2, t2, n2) => (g(e2, t2, n2, { type: `triangle`, f: 520, to: 420, d: 0.05, peak: 0.1 }), g(e2, t2, n2 + 0.13, { type: `triangle`, f: 560, to: 450, d: 0.05, peak: 0.1 }), [1047, 1319, 1568].forEach((r2, i2) => v(e2, t2, n2 + 0.3 + i2 * 0.08, 12 * Math.log2(r2 / 440) + 69, 0.6, 0.8)), 1), "gv-fish-up": (e2, t2, n2) => (g(e2, t2, n2, { f: 500, to: 900, d: 0.08, peak: 0.06 }), 0.3), "gv-fish": (e2, t2, n2) => (g(e2, t2, n2, { f: 600, to: 1200, d: 0.07, peak: 0.08 }), _(e2, t2, n2 + 0.08, { kind: `bandpass`, f: 3e3, q: 1, d: 0.15, peak: 0.05 }), 0.5), "gv-camly": (e2, t2, n2) => (_(e2, t2, n2, { kind: `bandpass`, f: 3e3, q: 1, d: 0.15, peak: 0.05 }), [1319, 1568, 1976, 2637].forEach((r2, i2) => v(e2, t2, n2 + 0.18 + i2 * 0.08, 12 * Math.log2(r2 / 440) + 69, 0.6, 0.8)), 1.1), "gv-bug": (e2, t2, n2) => (g(e2, t2, n2, { type: `triangle`, f: 2200, to: 1600, d: 0.03, peak: 0.07 }), 0.15), "gv-water": (e2, t2, n2) => (_(e2, t2, n2, { kind: `bandpass`, f: 2400, q: 0.8, d: 1.1, peak: 0.04 }), 1.2), "gv-smoke": (e2, t2, n2) => (_(e2, t2, n2, { f: 600, to: 3e3, q: 0.8, d: 0.3, peak: 0.05 }), 0.35), "gv-seal": (e2, t2, n2) => (g(e2, t2, n2, { type: `triangle`, f: 380, to: 300, d: 0.06, peak: 0.12 }), [1760, 2093].forEach((r2, i2) => v(e2, t2, n2 + 0.2 + i2 * 0.1, 12 * Math.log2(r2 / 440) + 69, 0.5, 0.5)), 0.7), "gv-place": (e2, t2, n2) => (g(e2, t2, n2, { type: `triangle`, f: 600, to: 480, d: 0.05, peak: 0.09 }), 0.2), "gv-wood": (e2, t2, n2) => (g(e2, t2, n2, { type: `triangle`, f: 520, to: 420, d: 0.05, peak: 0.1 }), g(e2, t2, n2 + 0.15, { type: `triangle`, f: 540, to: 430, d: 0.05, peak: 0.1 }), _(e2, t2, n2 + 0.3, { kind: `bandpass`, f: 2600, q: 1.2, d: 0.2, peak: 0.04 }), 0.6), "gv-craft": (e2, t2, n2) => (g(e2, t2, n2, { type: `triangle`, f: 900, to: 800, d: 0.04, peak: 0.08 }), g(e2, t2, n2 + 0.12, { type: `triangle`, f: 950, to: 820, d: 0.04, peak: 0.08 }), v(e2, t2, n2 + 0.35, 12 * Math.log2(2) + 69, 0.5, 0.6), 0.9), "gv-ev": (e2, t2, n2) => (_(e2, t2, n2, { kind: `bandpass`, f: 1200, q: 1, d: 0.3, peak: 0.04 }), v(e2, t2, n2 + 0.3, 12 * Math.log2(1568 / 440) + 69, 0.5, 0.7), 0.9), "gv-shoo": (e2, t2, n2) => (_(e2, t2, n2, { f: 2e3, to: 800, q: 1, d: 0.18, peak: 0.05 }), 0.25), "war-horn": (e2, t2, n2) => (g(e2, t2, n2, { type: `sawtooth`, f: 147, to: 165, d: 1.1, peak: 0.12 }), g(e2, t2, n2, { type: `triangle`, f: 294, to: 330, d: 1.1, peak: 0.06 }), 1.3), "war-drum": (e2, t2, n2) => {
  for (let r2 = 0; r2 < 3; r2++) g(e2, t2, n2 + r2 * 0.16, { f: 110, to: 55, d: 0.18, peak: 0.28 - r2 * 0.04 });
  return 0.6;
}, "war-slay": (e2, t2, n2) => (_(e2, t2, n2, { f: 3e3, to: 900, q: 1, d: 0.15, peak: 0.09 }), g(e2, t2, n2 + 0.12, { f: 120, to: 50, d: 0.35, peak: 0.3 }), 0.6), "kd-shake": (e2, t2, n2) => {
  for (let r2 = 0; r2 < 9; r2++) _(e2, t2, n2 + r2 * 0.1 + r2 % 2 * 0.02, { kind: `bandpass`, f: 2200 + r2 % 3 * 500, q: 3, d: 0.05, peak: 0.07 });
  return 1;
}, "kd-stick": (e2, t2, n2) => (g(e2, t2, n2, { type: `triangle`, f: 1700, to: 1100, d: 0.04, peak: 0.1 }), g(e2, t2, n2 + 0.09, { type: `triangle`, f: 1500, to: 1e3, d: 0.03, peak: 0.05 }), 0.2), "kd-rare": (e2, t2, n2) => (v(e2, t2, n2, 12 * Math.log2(2) + 69, 1.2, 1), [1319, 1568, 2093, 2637, 3136].forEach((r2, i2) => v(e2, t2, n2 + 0.18 + i2 * 0.07, 12 * Math.log2(r2 / 440) + 69, 0.6, 0.8)), _(e2, t2, n2 + 0.4, { f: 6e3, to: 9e3, q: 2, d: 0.8, peak: 0.04 }), 1.6), "vt-huong": (e2, t2, n2) => (_(e2, t2, n2, { kind: `bandpass`, f: 1400, to: 3200, q: 1.5, d: 0.5, peak: 0.05 }), v(e2, t2, n2 + 0.35, 57, 0.8, 1.6), 1.8), "vt-than": (e2, t2, n2) => (v(e2, t2, n2, 45, 1.4, 2.2), _(e2, t2, n2 + 0.2, { f: 400, to: 3e3, q: 1, d: 1.2, peak: 0.06 }), [988, 1319, 1760].forEach((r2, i2) => v(e2, t2, n2 + 0.9 + i2 * 0.08, 12 * Math.log2(r2 / 440) + 69, 0.6, 0.9)), 2.4), "pu-conBang": (e2, t2, n2) => (_(e2, t2, n2, { kind: `bandpass`, f: 600, to: 2600, q: 1.2, d: 0.9, peak: 0.12 }), _(e2, t2, n2 + 0.5, { kind: `highpass`, f: 2500, d: 0.4, peak: 0.06 }), 1.2), "pu-chucLong": (e2, t2, n2) => (g(e2, t2, n2, { f: 220, to: 90, d: 0.9, peak: 0.16, lp: 900 }), [1568, 2093, 2637].forEach((r2, i2) => v(e2, t2, n2 + 0.6 + i2 * 0.12, 12 * Math.log2(r2 / 440) + 69, 0.5, 0.9)), 1.8), "pu-kimO": (e2, t2, n2) => (g(e2, t2, n2, { f: 2400, to: 700, d: 0.5, peak: 0.06 }), g(e2, t2, n2 + 0.5, { f: 140, to: 60, d: 0.4, peak: 0.3 }), _(e2, t2, n2 + 0.5, { kind: `highpass`, f: 2200, d: 0.7, peak: 0.12 }), 1.4), "pu-bachTrach": (e2, t2, n2) => (_(e2, t2, n2, { kind: `bandpass`, f: 2500, q: 1.5, d: 0.3, peak: 0.05 }), [659, 831, 988, 1319].forEach((r2, i2) => v(e2, t2, n2 + 0.3 + i2 * 0.1, 12 * Math.log2(r2 / 440) + 69, 0.7, 1.2)), 1.8), "pu-cauMang": (e2, t2, n2) => (_(e2, t2, n2, { kind: `bandpass`, f: 900, to: 1800, q: 0.9, d: 0.7, peak: 0.07 }), [392, 523, 659].forEach((r2, i2) => v(e2, t2, n2 + 0.35 + i2 * 0.12, 12 * Math.log2(r2 / 440) + 69, 0.8, 1.3)), 1.7), "kd-bag": (e2, t2, n2) => (_(e2, t2, n2, { kind: `bandpass`, f: 1800, q: 1.2, d: 0.25, peak: 0.05 }), g(e2, t2, n2 + 0.25, { f: 600, to: 900, d: 0.06, peak: 0.07 }), [1568, 2093, 2637].forEach((r2, i2) => v(e2, t2, n2 + 0.32 + i2 * 0.06, 12 * Math.log2(r2 / 440) + 69, 0.5, 0.7)), 0.9), claim: (e2, t2, n2) => ([784, 988, 1175, 1568].forEach((r2, i2) => v(e2, t2, n2 + i2 * 0.07, 12 * Math.log2(r2 / 440) + 69, 0.7, 0.9)), _(e2, t2, n2 + 0.2, { f: 5e3, to: 8e3, q: 2, d: 0.5, peak: 0.04 }), 1.2), buy: (e2, t2, n2) => (g(e2, t2, n2, { f: 2637, d: 0.12, peak: 0.08 }), g(e2, t2, n2 + 0.06, { f: 3520, d: 0.18, peak: 0.07 }), g(e2, t2, n2 + 0.12, { f: 2349, d: 0.22, peak: 0.06 }), 0.4), "forge-ok": (e2, t2, n2) => (g(e2, t2, n2, { type: `triangle`, f: 1320, d: 0.6, peak: 0.12 }), g(e2, t2, n2, { f: 2640, d: 0.4, peak: 0.05 }), [1047, 1319, 1568].forEach((r2, i2) => v(e2, t2, n2 + 0.15 + i2 * 0.08, 12 * Math.log2(r2 / 440) + 69, 0.6, 0.8)), 1.1), "forge-fail": (e2, t2, n2) => (g(e2, t2, n2, { type: `triangle`, f: 420, to: 260, d: 0.3, peak: 0.12 }), g(e2, t2, n2 + 0.12, { f: 330, to: 180, d: 0.4, peak: 0.09, lp: 1200 }), 0.6), hatch: (e2, t2, n2) => (_(e2, t2, n2, { kind: `highpass`, f: 3e3, d: 0.05, peak: 0.08 }), _(e2, t2, n2 + 0.12, { kind: `highpass`, f: 2500, d: 0.06, peak: 0.08 }), [659, 880, 1319].forEach((r2, i2) => v(e2, t2, n2 + 0.3 + i2 * 0.09, 12 * Math.log2(r2 / 440) + 69, 0.8, 1)), 1.3), click: (e2, t2, n2) => (g(e2, t2, n2, { type: `triangle`, f: 1400, to: 900, d: 0.035, peak: 0.1 }), _(e2, t2, n2, { kind: `highpass`, f: 4e3, d: 0.02, peak: 0.04 }), 0.07), open: (e2, t2, n2) => (g(e2, t2, n2, { f: 520, to: 780, d: 0.09, peak: 0.09 }), g(e2, t2, n2 + 0.05, { f: 780, to: 1040, d: 0.1, peak: 0.09 }), 0.2), close: (e2, t2, n2) => (g(e2, t2, n2, { f: 780, to: 520, d: 0.08, peak: 0.08 }), g(e2, t2, n2 + 0.05, { f: 520, to: 340, d: 0.1, peak: 0.08 }), 0.2), error: (e2, t2, n2) => {
  for (let r2 of [0, 0.11]) g(e2, t2, n2 + r2, { type: `square`, f: 190, to: 130, d: 0.14, peak: 0.07, lp: 900 });
  return 0.3;
}, loot: (e2, t2, n2) => (g(e2, t2, n2, { f: 1568, d: 0.22, peak: 0.12 }), g(e2, t2, n2, { f: 3136, d: 0.1, peak: 0.04 }), g(e2, t2, n2 + 0.07, { f: 2093, d: 0.35, peak: 0.13 }), g(e2, t2, n2 + 0.07, { f: 4186, d: 0.15, peak: 0.04 }), 0.5), quest: (e2, t2, n2) => ([523, 659, 784].forEach((r2, i2) => v(e2, t2, n2 + i2 * 0.09, 12 * Math.log2(r2 / 440) + 69, 0.9, 0.7)), 1), big: (e2, t2, n2) => (v(e2, t2, n2, 45, 1.6, 2.4), g(e2, t2, n2, { f: 90, to: 60, d: 0.5, peak: 0.25 }), 2.6), equip: (e2, t2, n2) => (_(e2, t2, n2, { f: 2500, q: 2, d: 0.08, peak: 0.1 }), g(e2, t2, n2, { type: `triangle`, f: 300, to: 200, d: 0.1, peak: 0.1 }), 0.16), potion: (e2, t2, n2) => {
  for (let r2 = 0; r2 < 3; r2++) g(e2, t2, n2 + r2 * 0.045, { f: 300 + r2 * 60, to: 700 + r2 * 90, d: 0.07, peak: 0.08 });
  return 0.28;
}, atk: (e2, t2, n2, r2) => (_(e2, t2, n2, { f: 600, to: 2400, q: 1.2, d: 0.12, peak: 0.1 }), g(e2, t2, n2, { f: 200, to: 120, d: 0.1, peak: 0.05 }), le(e2, t2, n2 + 0.02, r2.el, 0.35), 0.2), hit: (e2, t2, n2, r2) => {
  let i2 = Math.min(1, r2.wgt ?? 0), a2 = r2.crit ? 1.5 : 1;
  return _(e2, t2, n2, { f: 1200 * (1 - i2 * 0.3), q: 0.8, d: 0.07 + i2 * 0.05, peak: 0.2 * a2 }), g(e2, t2, n2, { f: 150 * (1 - i2 * 0.35), to: 65 * (1 - i2 * 0.3), d: 0.13 + i2 * 0.1, peak: 0.28 * a2 }), (i2 > 0.35 || r2.crit) && g(e2, t2, n2 + 0.01, { f: 140, to: 90, d: 0.25, peak: 0.12 }), le(e2, t2, n2, r2.el, a2), r2.crit && (g(e2, t2, n2, { f: 1760, d: 0.28, peak: 0.1 }), g(e2, t2, n2 + 0.02, { f: 2637, d: 0.2, peak: 0.06 })), r2.crit ? 0.45 : 0.3;
}, miss: (e2, t2, n2) => (_(e2, t2, n2, { f: 3e3, to: 1500, q: 1, d: 0.1, peak: 0.06 }), 0.14), hurt: (e2, t2, n2) => (g(e2, t2, n2, { f: 90, to: 50, d: 0.18, peak: 0.28 }), _(e2, t2, n2, { kind: `lowpass`, f: 500, d: 0.1, peak: 0.14 }), 0.25), cast: (e2, t2, n2, r2) => (g(e2, t2, n2, { f: 300, to: 900, a: 0.08, d: 0.2, peak: 0.1, lp: 2400 }), g(e2, t2, n2, { type: `triangle`, f: 600, to: 1800, a: 0.08, d: 0.2, peak: 0.04 }), _(e2, t2, n2, { f: 1500, to: 4e3, q: 2, a: 0.06, d: 0.22, peak: 0.06 }), le(e2, t2, n2 + 0.25, r2.el, 0.5), 0.5), boom: (e2, t2, n2) => (g(e2, t2, n2, { f: 80, to: 35, d: 0.6, peak: 0.45 }), _(e2, t2, n2, { kind: `lowpass`, f: 1500, to: 200, d: 0.5, peak: 0.3 }), 0.7), warn: (e2, t2, n2) => (g(e2, t2, n2, { type: `triangle`, f: 220, d: 0.25, peak: 0.14, lp: 700 }), g(e2, t2, n2 + 0.28, { type: `triangle`, f: 196, d: 0.3, peak: 0.14, lp: 700 }), _(e2, t2, n2, { kind: `lowpass`, f: 400, d: 0.4, peak: 0.05 }), 0.6), bolt: (e2, t2, n2) => (_(e2, t2, n2, { kind: `highpass`, f: 800, d: 0.06, peak: 0.35 }), _(e2, t2, n2 + 0.02, { kind: `lowpass`, f: 220, d: 1.2, peak: 0.35 }), g(e2, t2, n2, { f: 60, to: 40, d: 0.9, peak: 0.3 }), 1.3), heal: (e2, t2, n2) => ([659, 784, 988, 1319].forEach((r2, i2) => g(e2, t2, n2 + i2 * 0.07, { f: r2, d: 0.3, peak: 0.08 })), 0.65), lvl: (e2, t2, n2) => ([523, 659, 784, 1047].forEach((r2, i2) => {
  v(e2, t2, n2 + i2 * 0.11, 12 * Math.log2(r2 / 440) + 69, 1, 0.9), g(e2, t2, n2 + i2 * 0.11, { type: `triangle`, f: r2, d: 0.5, peak: 0.07 });
}), [523, 784, 1047].forEach((r2) => g(e2, t2, n2 + 0.5, { f: r2, d: 1.2, peak: 0.06 })), 1.8), death: (e2, t2, n2) => (g(e2, t2, n2, { f: 400, to: 80, d: 0.9, peak: 0.2, lp: 1200 }), _(e2, t2, n2, { kind: `lowpass`, f: 900, to: 150, d: 0.6, peak: 0.12 }), 1), move: (e2, t2, n2) => (_(e2, t2, n2, { f: 400, to: 3e3, q: 1.5, d: 0.18, peak: 0.09 }), g(e2, t2, n2, { f: 300, to: 1200, d: 0.15, peak: 0.05 }), 0.25), stinger: (e2, t2, n2) => (oe(e2, t2, n2, 1), g(e2, t2, n2, { type: `sawtooth`, f: 98, to: 82, a: 0.05, d: 0.8, peak: 0.12, lp: 500 }), 1), whoosh: (e2, t2, n2) => (_(e2, t2, n2, { f: 500, to: 3200, q: 1.4, d: 0.2, peak: 0.12 }), g(e2, t2, n2, { f: 160, to: 900, d: 0.16, peak: 0.05 }), 0.26), zap: (e2, t2, n2) => (_(e2, t2, n2, { kind: `highpass`, f: 2600, d: 0.05, peak: 0.22 }), g(e2, t2, n2, { type: `square`, f: 2100, to: 300, d: 0.09, peak: 0.06, lp: 3200 }), 0.12), dv: (...e2) => y.cast(...e2), "dv-break": (...e2) => y.lvl(...e2), "tk-crack": (...e2) => y.warn(...e2), "tk-fall": (...e2) => y.boom(...e2), "tk-pit": (...e2) => y.hurt(...e2), "tk-gnaw": (...e2) => y.hit(...e2), "tk-pillar": (...e2) => y.boom(...e2), "yv-open": (...e2) => y.stinger(...e2), "yv-break": (...e2) => y.boom(...e2), "roar-doaTinhThienQuan": (...e2) => y.stinger(...e2), "roar-huyetThanhHoang": (...e2) => y.stinger(...e2), "roar-phanHaHanBat": (...e2) => y.stinger(...e2), "tkieu-gnaw": (...e2) => y.hit(...e2), "tkieu-block": (...e2) => y.warn(...e2), "tkieu-toa": (...e2) => y.move(...e2), "tkieu-bridge": (...e2) => y.quest(...e2), "roar-khoHaMaGiao": (...e2) => y.stinger(...e2), "roar-nvTuVanMaSoai": (...e2) => y.stinger(...e2), "roar-nvHaYemMaCo": (...e2) => y.stinger(...e2), "roar-nvDoanThienMaTuong": (...e2) => y.stinger(...e2), "tt-light": (...e2) => y.loot(...e2), "tt-tu": (...e2) => y.quest(...e2), "tt-quynhat": (...e2) => y.lvl(...e2), "qt-flip": (...e2) => y.loot(...e2), "qt-top": (...e2) => y.quest(...e2), "tt-thanhLong": (...e2) => y.stinger(...e2), "tt-huyenVu": (...e2) => y.stinger(...e2), "tt-bachHo": (...e2) => y.stinger(...e2), "tt-chuTuoc": (...e2) => y.stinger(...e2), "lk-warn": (...e2) => y.warn(...e2), "lk-xich": (...e2) => y.zap(...e2), "lk-mua": (...e2) => y.zap(...e2), "lk-duoi": (...e2) => y.bolt(...e2), "lk-pass": (...e2) => y.quest(...e2), "lk-tier": (...e2) => y.lvl(...e2), "dq-set": (...e2) => y.quest(...e2), "dq-dai": (...e2) => y.lvl(...e2), "dq-up": (...e2) => y.quest(...e2), "dq-dn": (...e2) => y.loot(...e2) }, ue = [`kim`, `moc`, `thuy`, `hoa`, `tho`], de = /* @__PURE__ */ new Set([`pu-conBang`, `pu-chucLong`, `pu-kimO`, `pu-bachTrach`, `pu-cauMang`]), fe = /* @__PURE__ */ new Set([`roar-doaTinhThienQuan`, `roar-huyetThanhHoang`, `roar-phanHaHanBat`, `roar-khoHaMaGiao`, `roar-nvTuVanMaSoai`, `roar-nvHaYemMaCo`, `roar-nvDoanThienMaTuong`]), pe = /* @__PURE__ */ new Set([`swordQi`, `pierce`, `dashSlash`, `windSlash`, `doubleStab`, `claw`, `shadowStep`, `shadowDance`, `markCut`, `crescentWave`, `petalSlash`, `shadowClone`]), me = [`click`, `open`, `close`, `error`, `loot`, `quest`, `big`, `equip`, `potion`, `crit`, `miss`, `hurt`, `cast`, `boom`, `warn`, `bolt`, `claim`, `buy`, `drop`, `drop-rare`, `kd-shake`, `kd-stick`, `kd-rare`, `kd-bag`, `forge-ok`, `forge-fail`, `hatch`, `phap-tuong`, `phap-hit`, `gv-plant`, `gv-harvest`, `gv-care`, `gv-steal`, `gv-repel`, `gv-lo`, `gv-eat`, `gv-up`, `gv-fish-up`, `gv-fish`, `gv-camly`, `gv-bug`, `gv-water`, `gv-smoke`, `gv-seal`, `gv-place`, `gv-wood`, `gv-craft`, `gv-ev`, `gv-shoo`, `war-horn`, `war-drum`, `war-slay`, `vt-huong`, `vt-than`, `pu-conBang`, `pu-chucLong`, `pu-kimO`, `pu-bachTrach`, `pu-cauMang`, ...ue.map((e2) => `dv-${e2}`), `dv-break`, `tk-crack`, `tk-fall`, `tk-pit`, `tk-gnaw`, `tk-pillar`, `yv-open`, `yv-break`, `roar-doaTinhThienQuan`, `roar-huyetThanhHoang`, `roar-phanHaHanBat`, `tkieu-gnaw`, `tkieu-block`, `tkieu-toa`, `tkieu-bridge`, `roar-khoHaMaGiao`, `roar-nvTuVanMaSoai`, `roar-nvHaYemMaCo`, `roar-nvDoanThienMaTuong`, `tt-light`, `tt-tu`, `tt-thanhLong`, `tt-huyenVu`, `tt-bachHo`, `tt-chuTuoc`, `tt-quynhat`, `qt-flip`, `qt-top`, `lk-warn`, `lk-xich`, `lk-mua`, `lk-duoi`, `lk-pass`, `lk-tier`, `dq-set`, `dq-dai`, `dq-up`, `dq-dn`, `heal`, `lvl`, `death`, `move`, `stinger`, `zap`, `whoosh`, `root-song`, `root-up`, `root-talent`, `root-mutate`, `atk-1`, `atk-2`, `atk-3`, `hit-1`, `hit-2`, `hit-3`, `hit-4`, ...ue.flatMap((e2) => [`hit-${e2}`, `hit-${e2}-2`, `hit-${e2}-3`, `cast-${e2}`]), `hit-loi`, `hit-bang`, `hit-phong`, `tier-array`], b = /* @__PURE__ */ new Map(), he = a ? 8 << 20 : 1 / 0, ge = 0, _e = (e2) => e2.length * e2.numberOfChannels * 4;
function ve(e2, t2, n2, r2, i2) {
  for (let [a2, o2] of e2) {
    if (t2 <= n2) break;
    a2.startsWith(`sk-`) && a2 !== r2 && (e2.delete(a2), i2(a2), t2 -= _e(o2));
  }
  return t2;
}
function ye(e2, t2) {
  ge = ve(b, ge + _e(t2), he, e2, (e3) => be.delete(e3));
}
var be = createResourceLoadQueue({
  load: (key, context, urgent) => fetch(n(`sfx/${key}`), { priority: urgent ? `auto` : `low` }).then((response) => response.ok ? response.arrayBuffer() : Promise.reject()).then((data) => context.decodeAudioData(data)),
  onLoad: (key, sample) => {
    b.set(key, sample), key.startsWith(`sk-`) && ye(key, sample);
  }
});
function x(e2, t2, urgent = true) {
  return be.request(t2, e2, urgent);
}
var xe = /* @__PURE__ */ new Set([`click`, `open`, `close`, `error`, `lvl`]), Se = false;
function Ce(e2) {
  for (let t2 of me) (Se || xe.has(t2)) && x(e2, t2, false);
}
function we(e2, t2) {
  let n2 = (...e3) => {
    if (S) for (let key of e3) x(S.ac, key);
    let t3 = e3.flatMap((e4) => b.get(e4) ?? []);
    return t3[Math.floor(Math.random() * t3.length)];
  };
  switch (e2) {
    case `hit`:
      t2.vr && S && x(S.ac, `hit-${t2.vr}`);
      return t2.vr && b.get(`hit-${t2.vr}`) || t2.el && n2(`hit-${t2.el}`, `hit-${t2.el}-2`, `hit-${t2.el}-3`) || n2(`hit-1`, `hit-2`, `hit-3`, `hit-4`);
    case `cast`: {
      S && (x(S.ac, `cast`), t2.el && x(S.ac, `cast-${t2.el}`));
      let e3 = t2.fx ? b.get(`sk-${t2.fx}`) : void 0;
      return e3 ? (b.delete(`sk-${t2.fx}`), b.set(`sk-${t2.fx}`, e3), e3) : (t2.fx && S && x(S.ac, `sk-${t2.fx}`), t2.el && b.get(`cast-${t2.el}`) || b.get(`cast`));
    }
    case `atk`:
      return n2(`atk-1`, `atk-2`, `atk-3`);
    case `drop`:
      S && (x(S.ac, `drop`), t2.crit && x(S.ac, `drop-rare`));
      return t2.crit && b.get(`drop-rare`) || b.get(`drop`);
    case `dv`:
      t2.el && S && x(S.ac, `dv-${t2.el}`);
      return t2.el && b.get(`dv-${t2.el}`);
    default:
      S && x(S.ac, e2);
      return b.get(e2);
  }
}
var Te = /* @__PURE__ */ new Set([`hit`, `atk`, `miss`, `hurt`, `move`, `whoosh`, `gv-bug`, `gv-smoke`, `gv-place`, `gv-shoo`]), Ee = { "phap-tuong": 420 / 1e3 - 0.03 };
function De(e2, t2, n2, r2, i2 = 1) {
  let a2 = e2.createBufferSource();
  return a2.buffer = r2, a2.playbackRate.value = i2, a2.connect(t2), a2.start(n2), r2.duration / i2;
}
var Oe = { lvl: 400, drop: 80, hit: 45, atk: 70, miss: 90, heal: 130, hurt: 120, click: 30, cast: 60, warn: 350, boom: 80, move: 90, whoosh: 90, zap: 110, "gv-harvest": 300, "gv-plant": 200, "gv-eat": 300, "war-drum": 600, "war-slay": 400, loot: 90, "gv-fish-up": 300, "gv-bug": 60, "gv-smoke": 80, "gv-place": 120, "gv-shoo": 120, "gv-water": 1300, "gv-ev": 1e3, "gv-fish": 900, "tk-gnaw": 700, "tk-pit": 900, "tk-crack": 1200, "tk-fall": 1200, "tk-pillar": 2500, "yv-open": 2500, "yv-break": 2500, dv: 150, "dv-break": 400, "tkieu-gnaw": 700, "tkieu-block": 4e3, "tkieu-toa": 4e3, "tkieu-bridge": 3e3, "qt-flip": 110, "lk-warn": 600, "lk-xich": 500, "lk-mua": 400, "lk-duoi": 300, "dq-dn": 1500 }, ke = 28, Ae = /* @__PURE__ */ new Set([`hit`, `atk`, `hurt`]), je = /* @__PURE__ */ new Map(), Me = [-5, -3, -1, 2, 4], Ne = /* @__PURE__ */ new Set([`atk`, `hit`, `miss`, `hurt`, `cast`, `whoosh`, `zap`, `move`, `heal`, `death`]), Pe = { lvl: [0.35, 1.6], big: [0.4, 2.2], "kd-rare": [0.5, 1.4], "phap-tuong": [0.5, 1.2], bolt: [0.35, 1.4], stinger: [0.5, 1.2], quest: [0.6, 0.9], boom: [0.7, 0.5], "war-horn": [0.4, 1.8], "war-slay": [0.6, 0.8], "vt-than": [0.4, 2.2], "dv-break": [0.35, 1.6], "lk-tier": [0.35, 1.8], "dq-dai": [0.4, 1.8], "lk-pass": [0.5, 1.2], "tk-fall": [0.7, 0.5], "tk-pillar": [0.6, 1], "yv-open": [0.5, 1.2], "yv-break": [0.6, 1], "roar-doaTinhThienQuan": [0.5, 1.2], "roar-huyetThanhHoang": [0.5, 1.2], "roar-phanHaHanBat": [0.5, 1.2], "roar-khoHaMaGiao": [0.5, 1.2], "tkieu-bridge": [0.45, 1.8], "roar-nvTuVanMaSoai": [0.5, 1.5], "roar-nvHaYemMaCo": [0.5, 1.2], "roar-nvDoanThienMaTuong": [0.5, 1.2], "tt-thanhLong": [0.5, 1.4], "tt-huyenVu": [0.5, 1.4], "tt-bachHo": [0.5, 1.4], "tt-chuTuoc": [0.5, 1.4], "tt-quynhat": [0.4, 1.8] }, S = null, C = { music: 0.6, sfx: 0.8, mute: false }, w = false, T = { track: null, intensity: 0, amb: null }, E = /* @__PURE__ */ new Set(), D = null, Fe, O = 0, Ie = /* @__PURE__ */ new Map(), Le = 120, k = { played: {}, dropped: 0 };
function Re(e2) {
  let t2 = Math.floor(e2.sampleRate * 1.2), n2 = e2.createBuffer(1, t2, e2.sampleRate), r2 = n2.getChannelData(0), i2 = 12345;
  for (let e3 = 0; e3 < t2; e3++) i2 = i2 * 1664525 + 1013904223 >>> 0, r2[e3] = i2 / 2147483648 - 1;
  return n2;
}
function ze(e2, t2) {
  let n2 = Math.floor(e2.sampleRate * t2), r2 = e2.createBuffer(2, n2, e2.sampleRate);
  for (let e3 = 0; e3 < 2; e3++) {
    let t3 = r2.getChannelData(e3), i2 = 777 + e3 * 991, a2 = 0;
    for (let e4 = 0; e4 < n2; e4++) i2 = i2 * 1664525 + 1013904223 >>> 0, a2 += (i2 / 2147483648 - 1 - a2) * 0.35, t3[e4] = a2 * (1 - e4 / n2) ** 3.2;
  }
  return r2;
}
function Be() {
  let e2 = typeof window > `u` ? void 0 : window.AudioContext ?? window.webkitAudioContext;
  return e2 ? new e2({ latencyHint: `interactive` }) : null;
}
var A = null;
function Ve() {
  if (S) return S;
  let e2 = A ?? Be();
  if (A = null, !e2) return null;
  let t2 = e2.createGain(), n2 = e2.createDynamicsCompressor();
  n2.threshold.value = -8, n2.knee.value = 10, n2.ratio.value = 8, n2.attack.value = 3e-3, n2.release.value = 0.25, t2.connect(n2).connect(e2.destination);
  let r2 = e2.createGain(), i2 = e2.createGain(), a2 = e2.createGain(), o2 = e2.createGain(), s2 = e2.createGain(), c2 = e2.createGain();
  c2.connect(s2), s2.connect(t2), o2.connect(i2), a2.connect(s2);
  let l2 = e2.createConvolver();
  l2.buffer = ze(e2, 2.2);
  let u2 = e2.createGain();
  u2.gain.value = 0.45, r2.connect(s2), r2.connect(u2), i2.connect(t2);
  let d2 = e2.createGain();
  return d2.gain.value = 0.12, i2.connect(d2).connect(l2), u2.connect(l2).connect(t2), S = { r: { ac: e2, noise: Re(e2) }, ac: e2, master: t2, music: r2, file: a2, sfx: i2, combat: o2, duck: s2, amb: c2 }, Ue(), Ce(e2), S;
}
function He(e2, t2, n2) {
  let r2 = e2.ac.currentTime;
  for (let i2 of [e2.combat.gain, e2.duck.gain]) i2.cancelScheduledValues(r2), i2.setValueAtTime(i2.value, r2), i2.setTargetAtTime(t2, r2, 0.03), i2.setTargetAtTime(1, r2 + n2, 0.35);
}
function Ue() {
  if (!S) return;
  let e2 = S.ac.currentTime;
  S.master.gain.setTargetAtTime(+!C.mute, e2, 0.05);
  let t2 = w ? 0.3 : 1;
  S.music.gain.setTargetAtTime(C.music * 0.5 * t2, e2, 0.1), S.file.gain.setTargetAtTime(C.music * 0.45 * t2, e2, 0.1), S.sfx.gain.setTargetAtTime(C.sfx * 0.9, e2, 0.05), S.amb.gain.setTargetAtTime(C.sfx * 0.8 * t2, e2, 0.1);
}
function We() {
  if (!S || !D?.mood || S.ac.state !== `running`) return;
  let e2 = S.ac.currentTime + 0.7;
  for (; D.next < e2; ) {
    let e3 = D.mood, t2 = 60 / e3.bpm;
    for (let n2 of ee(e3, D.bar, T.intensity)) ce(S.r, D.gain, D.next + n2.t * t2, n2, t2);
    D.next += c(e3), D.bar++;
  }
}
function Ge() {
  if (!S || !D) return;
  let e2 = D;
  D = null, e2.gain.gain.setTargetAtTime(0, S.ac.currentTime, 0.5), setTimeout(() => {
    e2.gain.disconnect(), e2.el && (e2.el.pause(), e2.el.removeAttribute(`src`), e2.el.load());
  }, 3500);
}
function Ke(e2) {
  if (!S) return;
  let t2 = S.ac.currentTime, r2 = !E.has(e2);
  Ge();
  let i2 = S.ac.createGain();
  i2.gain.value = 0, i2.gain.setTargetAtTime(1, t2 + 0.1, 0.8), i2.connect(r2 ? S.file : S.music);
  let a2 = null;
  if (r2) {
    let t3 = a2 = new Audio();
    t3.crossOrigin = `anonymous`, t3.src = n(`music/${e2}`), t3.loop = true, S.ac.createMediaElementSource(t3).connect(i2), t3.addEventListener(`error`, () => {
      t3.getAttribute(`src`) && (E.add(e2), D?.el === t3 && Ge(), j());
    }, { once: true }), t3.play().catch(() => {
    });
  }
  D = { track: e2, mood: r2 ? null : f(e2), el: a2, bar: 0, next: t2 + 0.2, gain: i2 }, We();
}
var qe = () => C.mute || C.music <= 0 ? null : T.track && T.intensity >= 0.5 && !E.has(`boss`) ? `boss` : T.track;
function j() {
  if (!S || S.ac.state !== `running`) return;
  let e2 = qe();
  if (!e2) return Ge();
  D?.track === e2 ? D.el?.paused && D.el.play().catch(() => {
  }) : Ke(e2);
}
var Je = { dongPhuTinh: `dongPhu`, dongPhuTuyet: `dongPhu`, dongPhuThu: `dongPhu`, nvTuVan: `nguyetTam`, nvTuHa: `nguyetTam`, nvDoanThien: `nguyetTam` };
Object.assign(Je, { tranMon: `kiepVan`, phongLo: `kiepHoa`, tinhVucChien: `chienTruong`, tienMinhDai: `chienTruong`, siegeCity: `chienTruong`, phongThanCoDia: `hacThach`, siegeCamp: `hacThach`, luanKiemDai: `kiepVan`, dienVoTruong: `kiepVan`, siegeTown: `kiepVan`, chuyenMonDai: `thienMon`, tongMonDia: `lacPhong`, smThaiHu: `thienMon`, smTinhLien: `dongPhu`, smViemHoang: `hacThach`, smUMinh: `nguyetTam`, smVanCo: `namCuong`, smMiAnh: `lacPhong`, smThienCo: `hacThach`, smTuLa: `cuuU`, smBangTam: `bangCung`, smBiNgan: `vanKhe`, smBatCuc: `hacThach`, smNguThi: `huyetTrach`, smThanhTruc: `dongPhu`, smHacGiao: `bichThao`, smMinhDuc: `dongPhu`, smThaiAm: `quangHan` });
var Ye = { tranMon: `mountain`, phongLo: `fire`, vanKhe: `village`, lacPhong: `town`, bichThao: `meadow`, meVu: `forest`, hacThach: `mountain`, huyetTrach: `swamp`, coMo: `tomb`, namCuong: `jungle`, cuuU: `underworld`, tuyetLinh: `snow`, bangCung: `snow`, thienMon: `sky`, loiKiep: `thunder`, kiepVan: `thunder`, phiThang: `sky`, huKhong: `cosmic`, honDon: `cosmic`, lietThien: `battlefield`, coThanh: `underworld`, loiNguc: `thunder`, kiepHoa: `fire`, doanTien: `battlefield`, thienHa: `cosmic`, quangHan: `cosmic`, nguyetTam: `underworld`, chienTruong: `battlefield`, tinhVucChien: `battlefield`, matThat: `tomb`, tranYeuThap: `tomb`, tienMinhDai: `sky`, phongThanCoDia: `battlefield`, tongMonDia: `town`, luanKiemDai: `sky`, dienVoTruong: `town`, chuyenMonDai: `sky`, smThaiHu: `mountain`, smTinhLien: `garden`, smViemHoang: `fire`, smUMinh: `underworld`, smVanCo: `jungle`, smMiAnh: `town`, smThienCo: `mountain`, smTuLa: `underworld`, smBangTam: `snow`, smBiNgan: `meadow`, smBatCuc: `mountain`, smNguThi: `swamp`, smThanhTruc: `garden`, smHacGiao: `meadow`, smMinhDuc: `garden`, smThaiAm: `sky`, hoangLang1: `tomb`, hoangLang2: `tomb`, hoangLang3: `tomb`, hoangLangBiKho: `tomb`, tinhKhu: `starRuin`, tinhKieu: `starRiver`, nvTuVan: `thunder`, nvTuHa: `cosmic`, nvDoanThien: `battlefield`, siegeCamp: `meadow`, siegeTown: `battlefield`, siegeCity: `sky`, dongPhu: `garden`, dongPhuTinh: `cosmic`, dongPhuTuyet: `snow`, dongPhuThu: `forest` }, Xe = 1.2, Ze = Float32Array.from({ length: 32 }, (e2, t2) => Math.sin(t2 / 31 * Math.PI / 2)), Qe = Float32Array.from(Ze).reverse(), M = null, N = /* @__PURE__ */ new Map();
function $e() {
  if (!S || !M?.buf || S.ac.state !== `running`) return;
  let e2 = M.buf, t2 = S.ac, n2 = Math.min(Xe, e2.duration * 0.45);
  if (!(n2 < 0.05)) for (M.next < t2.currentTime && (M.next = t2.currentTime + 0.05); M.next < t2.currentTime + 0.6; ) {
    let r2 = M.next, i2 = t2.createBufferSource(), a2 = t2.createGain();
    i2.buffer = e2, a2.gain.value = 0, a2.gain.setValueCurveAtTime(Ze, r2, n2), a2.gain.setValueCurveAtTime(Qe, r2 + e2.duration - n2, n2), i2.connect(a2).connect(M.gain), i2.start(r2), i2.stop(r2 + e2.duration + 0.05), i2.onended = () => a2.disconnect(), M.next = r2 + e2.duration - n2;
  }
}
function P() {
  if (!S || S.ac.state !== `running`) return;
  let e2 = T.amb ? Ye[T.amb] ?? null : null;
  if (M?.id === e2) return;
  let t2 = S, r2 = t2.ac.currentTime;
  if (M) {
    let e3 = M.gain;
    e3.gain.setTargetAtTime(0, r2, 0.6), setTimeout(() => e3.disconnect(), 4e3), M = null;
  }
  if (!e2 || !hasBundledAmbientAudio(e2)) return;
  let i2 = t2.ac.createGain();
  i2.gain.value = 0, i2.gain.setTargetAtTime(1, r2 + 0.1, 1.2), i2.connect(t2.amb);
  let a2 = M = { id: e2, buf: null, next: 0, gain: i2 };
  for (let t3 of N.keys()) t3 !== e2 && N.delete(t3);
  let o2 = N.get(e2);
  o2 || N.set(e2, o2 = fetch(n(`amb/${e2}`)).then((e3) => e3.ok ? e3.arrayBuffer() : Promise.reject()).then((e3) => t2.ac.decodeAudioData(e3)).catch(() => null)), o2.then((e3) => {
    M === a2 && e3 && (a2.buf = e3, $e());
  });
}
var et = { warm() {
  if (!Se && (Se = true, S)) {
    Ce(S.ac);
    for (let e2 of [`sk-mdLaw`, `sk-tmPha`, `sk-lgLyMoUyen`, `sk-lgTuyetKy`, `sk-lgTieuPham`, `sk-lgVuongLam`]) x(S.ac, e2, false);
  }
}, init() {
  if (typeof window > `u`) return () => {
  };
  let e2 = () => {
    let e3 = Ve();
    e3 && (e3.ac.state !== `running` && !document.hidden ? e3.ac.resume().then(() => {
      j(), P();
    }, () => {
    }) : (j(), P()));
  }, t2 = false, n2 = () => {
    if (S) return e2();
    t2 || (A ??= Be(), A && (t2 = true, A.resume().catch(() => {
    }), requestAnimationFrame(() => setTimeout(() => {
      t2 = false, e2();
    }, 0))));
  }, r2 = () => {
    S && (document.hidden ? (D?.el?.pause(), S.ac.suspend()) : S.ac.resume().then(() => {
      j(), P();
    }, () => {
    }));
  }, i2 = window.requestIdleCallback, a2 = () => {
    S || Ve();
  };
  i2 ? i2(a2, { timeout: 1500 }) : setTimeout(a2, 1e3);
  let o2 = [`pointerdown`, `touchend`, `keydown`];
  for (let e3 of o2) window.addEventListener(e3, n2, { capture: true, passive: true });
  return document.addEventListener(`visibilitychange`, r2), Fe ??= setInterval(() => {
    We(), $e();
  }, 120), () => {
    for (let e3 of o2) window.removeEventListener(e3, n2, { capture: true });
    document.removeEventListener(`visibilitychange`, r2), clearInterval(Fe), Fe = void 0;
  };
}, volumes(e2, t2, n2) {
  C = { music: Math.max(0, Math.min(1, e2)), sfx: Math.max(0, Math.min(1, t2)), mute: n2 }, Ue(), j();
}, duckVoice(e2) {
  w !== e2 && (w = e2, Ue());
}, music(e2) {
  T.track = e2 && (Je[e2] ?? e2), j();
}, ambience(e2) {
  T.amb = e2, P();
}, intensity(e2, t2) {
  let n2 = Math.max(0, Math.min(1, e2));
  n2 >= 0.5 && T.intensity < 0.5 && this.sfx(fe.has(`roar-${t2}`) ? `roar-${t2}` : `stinger`), T.intensity = n2, j();
}, sfx(e2, t2 = {}) {
  let n2 = S;
  if (!n2 || n2.ac.state !== `running` || C.mute || C.sfx <= 0) return;
  let r2 = t2.gain ?? 1;
  if (!(r2 >= 0.05)) return;
  t2.pan !== void 0 && !Number.isFinite(t2.pan) && (t2 = { ...t2, pan: 0 });
  let i2 = t2.minion ? `${e2}:minion` : t2.solo ? `fx:${t2.fx}${t2.rate ? `@${t2.rate}` : ``}` : e2, a2 = performance.now(), o2 = a2 - (Ie.get(i2) ?? -1e9);
  if (o2 < (t2.minion ? Le : t2.solo ?? Oe[e2] ?? 0) || O >= ke) {
    k.dropped++;
    return;
  }
  Ie.set(i2, a2);
  let s2 = Te.has(e2) || !!t2.solo;
  if (Ae.has(e2) || t2.solo) {
    let e3 = o2 < 400 ? (je.get(i2) ?? 0) + 1 : 0;
    je.set(i2, e3), r2 *= Math.max(0.55, 1 - 0.1 * e3);
  }
  s2 && (r2 *= 0.9 + Math.random() * 0.2);
  let c2 = Ne.has(e2) ? n2.combat : n2.sfx, l2 = c2;
  if (r2 !== 1 || t2.pan) {
    let e3 = n2.ac.createGain();
    if (e3.gain.value = r2, t2.pan && `createStereoPanner` in n2.ac) {
      let r3 = n2.ac.createStereoPanner();
      r3.pan.value = Math.max(-1, Math.min(1, t2.pan)), e3.connect(r3).connect(c2);
    } else e3.connect(c2);
    l2 = e3;
  }
  let u2 = Pe[e2];
  u2 && r2 >= 0.5 && He(n2, u2[0], u2[1]);
  let d2 = n2.ac.currentTime + 5e-3, f2 = we(e2, t2), p2;
  if (f2) {
    let r3 = t2.rate ?? (s2 ? 0.94 + Math.random() * 0.12 : 1);
    e2 === `hit` && (r3 *= 1 - Math.min(1, t2.wgt ?? 0) * 0.12);
    let i3 = Ee[e2] ?? 0;
    p2 = i3 + De(n2.ac, l2, d2 + i3, f2, r3);
    let a3 = e2 === `hit` && t2.crit && b.get(`crit`);
    a3 && (p2 = Math.max(p2, De(n2.ac, l2, d2, a3)));
  } else p2 = y[e2](n2.r, l2, d2, t2);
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
      return r2?.fx && !b.has(`sk-${r2.fx}`) && (r2.fx === `thunder` ? this.sfx(`zap`, { gain: n2(0.6), pan: t2.pan }) : pe.has(r2.fx) && this.sfx(`whoosh`, { gain: n2(0.55), pan: t2.pan })), t2.me && r2?.fx?.startsWith(`lg`) && S && He(S, 0.45, 1.8), this.sfx(`cast`, { gain: n2(0.8), pan: t2.pan, el: r2?.element, fx: e2.ln && r2?.fx === `hgThrust` ? `hgLongNo` : r2?.fx || void 0 });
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
      if (!b.has(`sk-mdLaw`)) {
        S && x(S.ac, `sk-mdLaw`);
        return;
      }
      return this.sfx(`cast`, { gain: n2(0.7), pan: t2.pan, fx: `mdLaw`, solo: 220 });
    case `death`:
      return this.sfx(`death`, { gain: n2(0.8), pan: t2.pan });
    case `petSkill`: {
      if (e2.skill.startsWith(`ult-`)) {
        let r3 = `pu-${e2.skill.slice(4)}`;
        return de.has(r3) ? this.sfx(r3, { gain: n2(t2.me ? 0.9 : 0.6), pan: t2.pan }) : void 0;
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
  if (!b.has(`sk-tmPha`)) {
    S && x(S.ac, `sk-tmPha`);
    return;
  }
  this.sfx(`cast`, { gain: 0.45, fx: `tmPha`, solo: 200, rate: 2 ** (([0, 2, 4, 7][e2] ?? 0) / 12) });
}, tmRam() {
  if (!b.has(`sk-tmPha`)) {
    S && x(S.ac, `sk-tmPha`);
    return;
  }
  this.sfx(`cast`, { gain: 0.5, fx: `tmPha`, solo: 160, rate: 2 });
}, qin(e2, t2, n2 = 0) {
  if (!b.has(`sk-csQin`)) {
    S && x(S.ac, `sk-csQin`);
    return;
  }
  this.sfx(`cast`, { gain: t2, pan: n2, fx: `csQin`, solo: 90, rate: 2 ** ((Me[e2 % 5] ?? 0) / 12) });
}, stats: () => ({ state: S?.ac.state ?? `none`, samples: b.size, amb: M ? `${M.id}${M.buf ? `` : ` (đang tải)`}` : null, track: D?.track ?? null, file: !!D?.el, bar: D?.bar ?? 0, active: O, played: { ...k.played }, dropped: k.dropped }) }, F = /* @__PURE__ */ new Map(), I = /* @__PURE__ */ new WeakSet(), tt = 65536, L = 0, R = 0, nt = 0, z = /* @__PURE__ */ new Set();
function rt() {
  for (; R < i && z.size; ) {
    let e2 = z.values().next().value;
    for (let t2 of z) if (t2.urgent()) {
      e2 = t2;
      break;
    }
    z.delete(e2), e2.go();
  }
}
function it(e2, t2 = true) {
  return new Promise((n2, r2) => {
    z.add({ go: () => {
      R++, nt = Math.max(nt, R), Promise.resolve().then(e2).then(n2, r2).finally(() => {
        R--, rt();
      });
    }, urgent: typeof t2 == `function` ? t2 : () => t2 }), rt();
  });
}
function at(e2, n2) {
  let i2 = F.get(e2);
  if (i2) return F.delete(e2), F.set(e2, i2), i2.priority ||= n2, i2;
  let a2 = new Image();
  a2.crossOrigin = `anonymous`, I.add(a2);
  let o2, s2 = { im: a2, p: new Promise((e3) => {
    o2 = e3;
  }), bytes: 0, priority: n2 };
  F.set(e2, s2);
  let c2 = () => typeof a2.decode == `function` ? a2.decode().catch(() => {
  }) : Promise.resolve(), l2 = () => {
    if (I.delete(a2), a2.onload = a2.onerror = null, F.get(e2) === s2) {
      s2.bytes = a2.naturalWidth * a2.naturalHeight * 4, L += s2.bytes;
      for (let [e3, t2] of F) {
        if (L <= r) break;
        t2.bytes && (F.delete(e3), L -= t2.bytes);
      }
    }
    o2(a2);
  }, u2 = () => {
    I.delete(a2), a2.onload = a2.onerror = null, F.get(e2) === s2 && F.delete(e2), o2(null);
  };
  return n2 ? (a2.onload = () => {
    (a2.naturalWidth * a2.naturalHeight <= tt ? c2() : it(c2)).then(l2, u2);
  }, a2.onerror = u2, a2.src = t(e2)) : it(() => new Promise((n3) => {
    a2.onload = () => {
      c2().then(() => {
        l2(), n3();
      });
    }, a2.onerror = () => {
      u2(), n3();
    }, a2.src = t(e2);
  }), () => s2.priority).catch(u2), s2;
}
var ot = (e2) => at(e2, true).im, st = (e2) => {
  let t2 = F.get(e2);
  return t2 && !I.has(t2.im) && t2.im.naturalWidth > 0 ? t2.im : null;
}, ct = (e2, t2 = true) => at(e2, t2).p, lt = (e2) => I.has(e2), ut = () => ({ bytes: L, images: F.size, active: R, queued: z.size, peak: nt, budget: r, parallel: i }), dt = 200, ft = 18e5, pt = `tkl_trk`, mt = `tkl_trk_src`, B = null, V = () => ({}), H = [], ht = 1500, gt = 1e4, _t = 100, U, W = 0, vt = 0, G = () => {
  try {
    return localStorage;
  } catch {
    return null;
  }
}, yt = () => crypto.randomUUID?.() ?? `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`, K = null;
function bt(e2 = Date.now()) {
  if (!K) try {
    K = JSON.parse(G()?.getItem(pt) ?? `null`);
  } catch {
    K = null;
  }
  (!K || e2 - K.last > ft) && (K = { id: `ses_${yt().replace(/-/g, ``).slice(0, 12)}`, n: (K?.n ?? 0) + 1, last: e2 }, zt().then((e3) => q(`game_session_start`, e3))), K.last = e2;
  try {
    G()?.setItem(pt, JSON.stringify(K));
  } catch {
  }
  return K;
}
var xt = (() => {
  let e2 = new URLSearchParams(location.search), t2 = (e2.get(`src`) ?? e2.get(`utm_source`) ?? ``).toLowerCase().replace(/[^a-z0-9_]/g, `_`).slice(0, 32), n2 = ``;
  try {
    n2 = sessionStorage.getItem(mt) ?? ``;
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
    sessionStorage.setItem(mt, a2);
  } catch {
  }
  return a2;
})(), St = /* @__PURE__ */ new Map();
function Ct(e2, t2, n2, r2 = {}, i2 = `tanThu`) {
  let a2 = Date.now(), o2 = St.get(t2);
  n2 === `show` && St.set(t2, a2), q(`tutorial_step`, { tutorial_id: i2, tutorial_step: e2, step_key: t2, action: n2, duration_sec: n2 !== `show` && o2 ? Math.round((a2 - o2) / 100) / 10 : void 0, ...r2 });
}
function q(e2, t2 = {}, n2 = {}) {
  let r2 = Date.now(), i2 = bt(r2), a2 = V(), s2 = { session_id: i2.id, role_id: a2.role_id, server_id: a2.server_id, level: n2.level ?? a2.level, power: n2.power ?? a2.power, vip_level: n2.vip ?? a2.vip_level, build_version: o, entry_source: xt, event_ts: r2, event_id: yt(), ...t2 };
  for (let e3 in s2) (s2[e3] === void 0 || s2[e3] === ``) && delete s2[e3];
  H.push([e2, JSON.stringify(s2), s2]) > dt && H.shift(), W ||= r2, Y();
}
var J = () => Math.max(0, W + gt - Date.now());
function Y(e2 = Math.min(ht, J())) {
  B && H.length && (clearTimeout(U), U = setTimeout(() => {
    U = void 0;
    let e3 = vt + ht - Date.now();
    if (e3 > 0 && J() > 0) {
      Y(Math.min(e3, J()));
      return;
    }
    wt(1), W = H.length ? Date.now() : 0, Y(_t);
  }, e2));
}
function wt(e2) {
  for (let [t2, n2, r2] of H.splice(0, e2)) try {
    B(t2, n2, r2);
  } catch (e3) {
    console.error(`[track]`, e3);
  }
}
function Tt() {
  B && (clearTimeout(U), U = void 0, wt(H.length), W = 0);
}
function Et(e2) {
  B = e2, H.length && (W = Date.now()), Y();
}
function Dt(e2) {
  V = e2;
}
var Ot = () => V().map_id, X = document.visibilityState === `visible` ? performance.now() : -1, Z = 0;
function Q(e2) {
  let t2 = performance.now();
  X >= 0 && (Z += t2 - X, X = e2 === `background` || e2 === `close_tab` ? -1 : t2), !(Z < 1e3) && (q(`game_engagement`, { engagement_time_msec: Math.round(Z), trigger: e2 }), Z = 0);
}
var kt = 0, At = 0, jt = false;
function Mt() {
  kt = performance.now();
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
  At = +!!e2, q(`loading_start`, { screen_name: `boot_loading`, is_first_time: At, network_type: It() }), document.addEventListener(`visibilitychange`, () => {
    document.visibilityState === `hidden` ? (Q(`background`), Tt()) : (X = performance.now(), bt());
  }), addEventListener(`pagehide`, () => {
    Ft(`abandon`), Q(`close_tab`), Tt();
  }), setInterval(() => {
    document.visibilityState === `visible` && Q(`heartbeat`);
  }, 6e4);
  let t2 = 0, n2 = () => {
    let e3 = Date.now();
    e3 - t2 > 3e4 && (t2 = e3, bt(e3));
  };
  addEventListener(`pointerdown`, n2, { passive: true, capture: true }), addEventListener(`keydown`, n2, { passive: true, capture: true });
  let r2 = () => {
    vt = Date.now();
  };
  for (let e3 of [`pointerdown`, `pointermove`, `keydown`, `wheel`]) addEventListener(e3, r2, { passive: true, capture: true });
}
function Nt(e2) {
  !jt && kt && (jt = true, q(`loading_complete`, { screen_name: `boot_loading`, loading_time_ms: Math.round(performance.now() - kt), is_first_time: At, network_type: It(), target_map_id: e2 }));
}
var $ = null, Pt = (e2, t2) => {
  $ = { map: e2, from: t2, at: performance.now() };
};
function Ft(e2 = `ok`) {
  $ &&= (q(`map_load`, { map_id: $.map, from_map_id: $.from, loading_time_ms: Math.round(performance.now() - $.at), result: e2, network_type: It() }), null);
}
function It() {
  let e2 = navigator.connection;
  return e2 ? e2.type === `wifi` || e2.type === `ethernet` ? `wifi` : e2.effectiveType === `4g` ? `4g` : e2.effectiveType === `3g` || e2.effectiveType === `2g` || e2.effectiveType === `slow-2g` ? `3g` : e2.type === `cellular` ? `4g` : `unknown` : `unknown`;
}
var Lt = 0;
function Rt(e2) {
  ++Lt > 20 || q(`client_error`, { error_type: e2, map_id: V().map_id });
}
async function zt() {
  let e2 = navigator.userAgent, t2 = navigator, n2 = await Promise.race([t2.userAgentData?.getHighEntropyValues?.([`model`]).catch(() => void 0), new Promise((e3) => setTimeout(e3, 1e3))]), r2 = /iPhone|iPad|iPod/.test(e2) || /Macintosh/.test(e2) && navigator.maxTouchPoints > 1, i2 = /Android/.test(e2), a2 = r2 || i2, o2 = r2 ? `iOS` : i2 ? `Android` : /Windows/.test(e2) ? `Windows` : /Mac OS X/.test(e2) ? `macOS` : `other`, s2 = (r2 ? /OS (\d+[._]\d+)/.exec(e2)?.[1]?.replace(`_`, `.`) : i2 ? /Android (\d+(?:\.\d+)?)/.exec(e2)?.[1] : /Windows NT (\d+\.\d+)/.exec(e2)?.[1] ?? /Mac OS X (\d+[._]\d+)/.exec(e2)?.[1]?.replace(`_`, `.`)) ?? void 0, c2 = /Zalo/i.test(e2) ? `Zalo_InApp_Browser` : /FBAN|FBAV|FB_IAB|Messenger/.test(e2) ? `Facebook_InApp_Browser` : /GiG/i.test(e2) ? `GiG_InApp_WebView` : a2 ? /CriOS|Chrome/.test(e2) ? `Chrome Mobile` : /Safari/.test(e2) ? `Mobile Safari` : `Mobile Other` : /Edg\//.test(e2) ? `Desktop Edge` : /Chrome/.test(e2) ? `Desktop Chrome` : /Firefox/.test(e2) ? `Desktop Firefox` : /Safari/.test(e2) ? `Desktop Safari` : `Desktop Other`, l2 = /iPhone/.test(e2) ? `iPhone` : r2 ? `iPad` : i2 ? n2?.model || /;\s*([^;)]+?)\s+Build\//.exec(e2)?.[1] || `Android` : `PC_${c2.replace(`Desktop `, ``)}`;
  return { session_number: K?.n, device_model: l2, browser_name: c2, os_name: o2, os_version: s2, device_memory_gb: t2.deviceMemory };
}
export { st as _, Pt as a, Nt as c, Ct as d, ot as f, ct as g, it as h, Ft as i, Rt as l, lt as m, Et as n, q as o, ut as p, Q as r, Mt as s, Dt as t, Ot as u, et as v };
