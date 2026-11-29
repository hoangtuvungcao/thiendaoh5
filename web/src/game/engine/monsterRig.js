// Soft skinning for the game's painted creatures. Joints are in normalized
// source-image coordinates; each limb moves around its own root while the
// surrounding paint blends into the torso. No artwork is redrawn every RAF.
export const MONSTER_CLIPS = Object.freeze({
  idle: Object.freeze({ frames: 12 }),
  walk: Object.freeze({ frames: 16 }),
  attack: Object.freeze({ frames: 12 }),
  cast: Object.freeze({ frames: 8 }),
  hurt: Object.freeze({ frames: 4 }),
});

const TAU = Math.PI * 2;
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
const smooth = (low, high, value) => {
  const t = clamp((value - low) / (high - low), 0, 1);
  return t * t * (3 - 2 * t);
};
const part = (kind, root, tip, width, phase = 0, near = false) =>
  ({ kind, root, tip, width, phase, near });

const biped = () => [
  part('leg', [0.43, 0.69], [0.34, 0.95], 0.105, Math.PI),
  part('leg', [0.60, 0.69], [0.69, 0.95], 0.105, 0, true),
  part('arm', [0.39, 0.43], [0.24, 0.69], 0.13, 0),
  part('arm', [0.65, 0.43], [0.80, 0.66], 0.14, Math.PI, true),
  part('head', [0.53, 0.40], [0.55, 0.22], 0.21),
];
const quadruped = () => [
  part('leg', [0.44, 0.70], [0.47, 0.91], 0.075, 0),
  part('leg', [0.78, 0.69], [0.89, 0.90], 0.085, Math.PI),
  part('leg', [0.30, 0.68], [0.22, 0.94], 0.10, Math.PI, true),
  part('leg', [0.67, 0.72], [0.65, 0.94], 0.10, 0, true),
  part('tail', [0.20, 0.55], [0.08, 0.32], 0.14),
  part('head', [0.66, 0.60], [0.78, 0.39], 0.22),
];
const profiles = {
  biped: () => ({ parts: biped(), center: [0.52, 0.55] }),
  quadruped: () => ({ parts: quadruped(), center: [0.48, 0.59] }),
  boar: () => ({ parts: [
    ...[0.12, 0.36, 0.62, 0.82].map((x, index) =>
      part('leg', [x + 0.015, 0.69], [x, 0.93], 0.085,
        index === 0 || index === 3 ? Math.PI : 0, index % 2 === 0)),
    part('tail', [0.22, 0.54], [0.12, 0.32], 0.095),
    part('head', [0.66, 0.65], [0.78, 0.48], 0.24),
  ], center: [0.49, 0.60] }),
  fox: () => ({ parts: [
    part('leg', [0.59, 0.74], [0.55, 0.94], 0.09, Math.PI),
    part('leg', [0.78, 0.73], [0.84, 0.94], 0.09, 0, true),
    part('tail', [0.50, 0.69], [0.17, 0.30], 0.28),
    part('tail', [0.47, 0.71], [0.12, 0.60], 0.19, Math.PI * 0.65),
    part('head', [0.73, 0.61], [0.80, 0.40], 0.20),
  ], center: [0.67, 0.67] }),
  rabbit: () => ({ parts: [
    part('leg', [0.31, 0.76], [0.30, 0.94], 0.13, Math.PI),
    part('leg', [0.67, 0.76], [0.72, 0.94], 0.12, 0, true),
    part('ear', [0.55, 0.36], [0.42, 0.08], 0.15),
    part('tail', [0.28, 0.67], [0.12, 0.63], 0.13),
    part('head', [0.64, 0.69], [0.73, 0.51], 0.22),
  ], center: [0.47, 0.72] }),
  frog: () => ({ parts: [
    part('leg', [0.30, 0.67], [0.15, 0.92], 0.14, Math.PI),
    part('leg', [0.71, 0.67], [0.85, 0.92], 0.13, 0, true),
    part('arm', [0.48, 0.65], [0.47, 0.93], 0.10, 0),
    part('arm', [0.73, 0.63], [0.70, 0.91], 0.10, Math.PI, true),
    part('head', [0.57, 0.60], [0.60, 0.36], 0.30),
  ], center: [0.50, 0.66] }),
  ape: () => ({ parts: [
    part('leg', [0.29, 0.76], [0.20, 0.95], 0.105, Math.PI),
    part('leg', [0.49, 0.77], [0.48, 0.94], 0.09, 0),
    part('arm', [0.55, 0.60], [0.56, 0.94], 0.11, 0),
    part('arm', [0.80, 0.61], [0.86, 0.94], 0.12, Math.PI, true),
    part('tail', [0.26, 0.73], [0.12, 0.28], 0.14),
    part('head', [0.67, 0.56], [0.73, 0.36], 0.22),
  ], center: [0.55, 0.63] }),
  stoneApe: () => ({ heavy: true, parts: [
    part('leg', [0.26, 0.73], [0.17, 0.96], 0.13, Math.PI),
    part('leg', [0.55, 0.74], [0.56, 0.95], 0.13, 0),
    part('arm', [0.35, 0.51], [0.42, 0.87], 0.16, 0),
    part('arm', [0.72, 0.52], [0.83, 0.89], 0.16, Math.PI, true),
    part('head', [0.62, 0.49], [0.66, 0.30], 0.21),
  ], center: [0.53, 0.63] }),
  brute: () => ({ heavy: true, parts: [
    part('leg', [0.39, 0.75], [0.29, 0.95], 0.15, Math.PI),
    part('leg', [0.60, 0.75], [0.70, 0.95], 0.15, 0, true),
    part('arm', [0.30, 0.52], [0.18, 0.77], 0.15, 0),
    part('arm', [0.68, 0.52], [0.84, 0.74], 0.16, Math.PI, true),
    part('head', [0.52, 0.49], [0.54, 0.28], 0.26),
  ], center: [0.50, 0.61] }),
  bird: () => ({ idleMs: 700, parts: [
    part('wing', [0.46, 0.50], [0.16, 0.20], 0.20),
    part('wing', [0.65, 0.51], [0.89, 0.31], 0.19, Math.PI, true),
    part('leg', [0.58, 0.69], [0.55, 0.88], 0.075, 0),
    part('leg', [0.69, 0.69], [0.74, 0.86], 0.075, Math.PI),
    part('tail', [0.37, 0.65], [0.14, 0.67], 0.16),
    part('head', [0.71, 0.48], [0.77, 0.31], 0.15),
  ], center: [0.56, 0.58] }),
  insect: () => ({ idleMs: 510, parts: [
    part('wing', [0.49, 0.43], [0.17, 0.08], 0.20),
    part('wing', [0.53, 0.44], [0.53, 0.10], 0.16, 0, true),
    part('leg', [0.55, 0.64], [0.62, 0.92], 0.085, 0),
    part('leg', [0.69, 0.61], [0.83, 0.82], 0.075, Math.PI),
    part('tail', [0.47, 0.60], [0.18, 0.84], 0.17),
    part('head', [0.65, 0.52], [0.80, 0.45], 0.19),
  ], center: [0.55, 0.56] }),
  moth: () => ({ idleMs: 780, parts: [
    part('wing', [0.50, 0.43], [0.17, 0.13], 0.25),
    part('wing', [0.54, 0.44], [0.25, 0.66], 0.23, Math.PI, true),
    part('arm', [0.67, 0.49], [0.84, 0.68], 0.105, Math.PI, true),
    part('leg', [0.51, 0.66], [0.45, 0.91], 0.095, 0),
    part('leg', [0.70, 0.65], [0.84, 0.91], 0.10, Math.PI),
    part('head', [0.68, 0.42], [0.70, 0.27], 0.15),
  ], center: [0.56, 0.60] }),
  specter: () => ({ robe: true, parts: biped().filter(p => p.kind !== 'leg'), center: [0.52, 0.52] }),
  serpent: () => ({ parts: [
    part('neck', [0.53, 0.75], [0.61, 0.45], 0.22),
    part('head', [0.62, 0.49], [0.71, 0.27], 0.22),
    part('tail', [0.42, 0.79], [0.16, 0.81], 0.13),
  ], center: [0.55, 0.67] }),
  whale: () => ({ idleMs: 2300, parts: [
    part('tail', [0.36, 0.53], [0.10, 0.43], 0.25),
    part('fin', [0.53, 0.61], [0.66, 0.85], 0.15),
    part('fin', [0.74, 0.47], [0.89, 0.58], 0.12, Math.PI, true),
    part('head', [0.66, 0.53], [0.83, 0.42], 0.24),
  ], center: [0.54, 0.52] }),
  scuttle: () => ({ parts: [
    ...[0.49, 0.64, 0.78].flatMap((y, index) => [
      part('leg', [0.40, y - 0.05], [0.16, y + 0.12], 0.075, index % 2 ? 0 : Math.PI),
      part('leg', [0.64, y - 0.05], [0.88, y + 0.12], 0.075, index % 2 ? Math.PI : 0, true),
    ]), part('head', [0.59, 0.40], [0.66, 0.29], 0.18),
  ], center: [0.52, 0.57] }),
  spirit: () => ({ idleMs: 2200, energy: true, parts: [], center: [0.50, 0.50] }),
};

const groups = {
  quadruped: 'huyetLang hacLang tuyetLang vanThu kiepHoaThu honDonThu lietAnhLang ngocKyLan tinhHaThu tinhSaThu beNgan huyetNguyetThienCau nvMaLang nvMaLangVuong',
  boar: 'daTru baoNhaTruVuong',
  fox: 'hoMi cuuViHo',
  rabbit: 'linhTho huyetNguyetTho',
  frog: 'docCoc khoHaMaGiao',
  ape: 'thachHau',
  stoneApe: 'thachHauVuong',
  brute: 'thuYeu nhamTinh tuyetNhan hanSonCuVuong hanQuy thienMonThuTuong daoSonThachNhan kiepVanThu huyenThienLinh banDaoTinh queThuTinh nguyetThiem',
  bird: 'phongUng hanPhongUng vanHac phongLoiUng huyetNguyetQua loiPhuong thienHac oThuocLinh maTuoc nvVanUng',
  insect: 'hoangPhong tieuCoTrung thucTinhTrung',
  moth: 'coMauNuVuong',
  specter: 'amBinh hoangTuyenQuy cuuUMinhVuong huyetNguyetMaTon doKiepHon hanCungBangCo hanBangChanQuan huyetThienDe tanKiemLinh thienKiepSu thienDaoSu thienDaoHoaThan nghichVanLinh huAnhSu amDuongLinh xichUyenMaTo nguyetAnhCo lietAnhChiChu baiKiepHon tamMa kiepHoaMaQuan thienHaThuyQuan nguyetLietAnh huyetNguyetThienMa',
  serpent: 'huyetMang huyetMangVuong loiLongKiepVuong lietNguyetMaLong',
  whale: 'huKhongNgu huKhongKinhVuong',
  scuttle: 'thietGiapTrung',
  spirit: 'loiLinh bangLinh phongLinh tinhThachKhoi huyetTinhKhoi kiepLoiTu nguyetQuangLinh nvMaLinh',
};
const anatomy = new Map(Object.entries(groups).flatMap(([type, names]) =>
  names.split(' ').map(name => [name, type])));
const structures = /^(?:siege(?!Guard)|tieuXa|tinhTru|tinhToa)/;

export function getMonsterRig(textureKey, definition = {}) {
  if (typeof textureKey !== 'string' || !textureKey.startsWith('mob/') ||
      definition.cart || definition.ward || definition.siege && definition.siege !== 'guard') return null;
  const id = textureKey.slice(4);
  if (structures.test(id) || /-(?:crack|broken|side|ally|foe)$/.test(id)) return null;
  const type = anatomy.get(id) ?? anatomy.get(definition.art) ?? anatomy.get(definition.base) ?? 'biped';
  return { id, type, boss: !!definition.boss, idleMs: 2000, ...profiles[type]() };
}

// Build the joint transforms once for a frame. The atlas worker samples this
// function on a small mesh and rasterizes with filtered, premultiplied pixels.
export function createMonsterDeformer(rig, clip, progress) {
  const p = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const cycle = p * TAU, walking = clip === 'walk', idle = clip === 'idle';
  const winding = clip === 'attack' && p < 0.30 ? Math.sin(p / 0.30 * Math.PI) : 0;
  const strike = clip === 'attack' && p >= 0.30 ? Math.sin((p - 0.30) / 0.70 * Math.PI) : 0;
  const casting = clip === 'cast' ? 0.65 + Math.sin(cycle) * 0.12 : 0;
  const recoil = clip === 'hurt' ? Math.sin(p * Math.PI) * (1 - p) : 0;
  const breath = (idle ? Math.sin(cycle) : Math.sin(cycle * 2) * 0.30) * (rig.heavy ? 0.012 : 0.007);
  const bones = rig.parts.map(joint => {
    const swing = Math.sin(cycle + joint.phase);
    let angle = 0, lift = 0, extension = 0;
    switch (joint.kind) {
      case 'leg':
        angle = walking ? swing * (rig.type === 'scuttle' ? 0.12 : rig.heavy ? 0.13 : 0.21) : 0;
        lift = walking ? Math.max(0, -swing) * (rig.type === 'rabbit' || rig.type === 'frog' ? 0.040 : 0.025) : 0;
        angle += (joint.near ? -1 : 1) * (strike * 0.04 + casting * 0.025);
        break;
      case 'arm':
        angle = walking ? -swing * (rig.heavy ? 0.14 : 0.21) : Math.sin(cycle + joint.phase) * 0.025;
        angle += joint.near ? winding * 0.25 - strike * 0.45 - casting * 0.32 : -winding * 0.12 + strike * 0.28 + casting * 0.24;
        angle += recoil * (joint.near ? 0.18 : -0.10);
        break;
      case 'wing':
        angle = Math.sin(cycle * (walking ? 2 : 1) + joint.phase) * (rig.type === 'insect' ? 0.25 : 0.20);
        extension = Math.cos(cycle * (walking ? 2 : 1) + joint.phase) * 0.07;
        angle += strike * 0.14;
        break;
      case 'tail':
        angle = Math.sin(cycle + joint.phase) * (walking ? 0.15 : 0.075) + strike * 0.08;
        break;
      case 'ear':
        angle = Math.sin(cycle + 0.45) * (walking ? 0.13 : 0.035) + winding * 0.10 - strike * 0.12;
        break;
      case 'fin':
        angle = Math.sin(cycle + joint.phase) * (walking ? 0.20 : 0.11) - strike * 0.10;
        break;
      case 'neck':
        angle = Math.sin(cycle) * (walking ? 0.09 : 0.04) - winding * 0.10 + strike * 0.15;
        break;
      case 'head':
        angle = Math.sin(cycle + 0.4) * (walking ? 0.035 : 0.018) - winding * 0.045 + strike * 0.07 - recoil * 0.06;
        break;
    }
    const [x, y] = joint.root, vx = joint.tip[0] - x, vy = joint.tip[1] - y;
    return { ...joint, x, y, vx, vy, length2: vx * vx + vy * vy,
      sin: Math.sin(angle), cos: Math.cos(angle), lift, extension };
  });

  return (u, v) => {
    let dx = 0, dy = 0, total = 0;
    for (const bone of bones) {
      const x = u - bone.x, y = v - bone.y;
      const along = (x * bone.vx + y * bone.vy) / bone.length2;
      if (along <= -0.18 || along >= 1.65) continue;
      const closest = clamp(along, 0, 1);
      const distance = Math.hypot(x - bone.vx * closest, y - bone.vy * closest);
      const weight = (1 - smooth(bone.width * 0.40, bone.width, distance)) *
        smooth(-0.18, 0.26, along) * (1 - smooth(1.12, 1.65, along));
      if (weight <= 0) continue;
      dx += (x * bone.cos - y * bone.sin - x + bone.vx * closest * bone.extension) * weight;
      dy += (x * bone.sin + y * bone.cos - y + bone.vy * closest * bone.extension - bone.lift * closest) * weight;
      total += weight;
    }
    dx /= Math.max(1, total);
    dy /= Math.max(1, total);
    const cx = rig.center[0], cy = rig.center[1];
    const body = Math.max(0, 1 - Math.hypot((u - cx) / 0.34, (v - cy) / 0.34));
    dx += (u - cx) * breath * body;
    dy -= breath * body * 0.35;
    if (rig.robe) {
      const hem = smooth(0.52, 0.92, v) * (1 - smooth(0.93, 1, v));
      dx += Math.sin(cycle + v * 4) * hem * (walking ? 0.021 : 0.012);
      dy += Math.cos(cycle + u * 5) * hem * 0.006;
    }
    if (rig.energy) {
      const radius = Math.hypot(u - cx, v - cy);
      const ripple = Math.sin(cycle + radius * 8) * 0.017;
      dx += (u - cx) * ripple;
      dy += (v - cy) * ripple;
    }
    if (rig.type === 'serpent') dx += Math.sin(cycle + v * 6) * (walking ? 0.019 : 0.008) * (1 - smooth(0.72, 0.90, v));
    dx = clamp(dx, -0.085, 0.085);
    dy = clamp(dy, -0.075, 0.075);
    // Edge pixels may move inward. Outward movement tapers at the canvas edge
    // so toes, ears and painted flame tips are retained without a foot offset.
    dx *= dx < 0 ? smooth(0, 0.055, u) : smooth(0, 0.055, 1 - u);
    dy *= dy < 0 ? smooth(0, 0.045, v) : smooth(0, 0.065, 1 - v);
    return [clamp(u + dx, 0, 1), clamp(v + dy, 0, 1)];
  };
}
