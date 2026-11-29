// Visual grammar for the abilities in the shared world catalog. Geometry and
// damage still come from the server; these profiles only choose their artwork.
const profile = (kind, anim, part, tint, ground) => Object.freeze({
  kind, anim, part, tint, ...(ground ? { ground } : {}),
});

const visuals = Object.freeze({
  charge: profile('charge', 'bcChargeAnim', 'chip', 0xd9b17b),
  pounce: profile('charge', 'clawAnim', 'wisp', 0xc4d7e9),
  dive: profile('charge', 'windBladesAnim', 'feather', 0xc4ebcd),
  thunderCharge: profile('charge', 'tcChargeAnim', 'zap', 0xffe88a),
  frostCharge: profile('charge', 'btFlowAnim', 'shard', 0xb5eaff),
  fireCharge: profile('charge', 'tuRendAnim', 'ember', 0xff9154),
  waterCharge: profile('charge', 'hgThrustAnim', 'drop', 0x83dce8),
  shadowCharge: profile('charge', 'shadowStabAnim', 'wisp', 0xc9a3e9),
  bloodCharge: profile('charge', 'tuSaberAnim', 'dot', 0xf58fa1),
  stomp: profile('stomp', 'bcStompAnim', 'chip', 0xd9b17b),
  slam: profile('stomp', 'bcSlamAnim', 'chip', 0xe7c18a),
  rockfall: profile('stomp', 'palmQuakeAnim', 'chip', 0xd5b58c),
  boneStomp: profile('stomp', 'boneNeedleAnim', 'shard', 0xe9e5cc),
  frostStomp: profile('stomp', 'btShatterAnim', 'shard', 0xc1ecff, 'frostFloor'),
  rootStomp: profile('root', 'ntPlantAnim', 'leaf', 0x99d568, 'threadFloor'),
  shield: profile('stomp', 'ptShellAnim', 'shard', 0xe0d29b),
  punch: profile('stomp', 'bcUppercutAnim', 'chip', 0xf4c77d),
  summonEarth: profile('summon', 'ptSummonThoAnim', 'chip', 0xdfb884),
  summonInsect: profile('summon', 'tcSummonAnim', 'drop', 0xafd55d, 'guSwarmFloor'),
  summonSoul: profile('summon', 'ntCallAnim', 'wisp', 0xb7a0f4, 'ghostFireFloor'),
  summonIce: profile('summon', 'ptSummonThuyAnim', 'shard', 0xb5eaff),
  summonGold: profile('summon', 'ptSummonKimAnim', 'spark', 0xffe5a0),
  summonFire: profile('summon', 'ptSummonHoaAnim', 'ember', 0xff9168),
  summonWater: profile('summon', 'ptSummonThuyAnim', 'drop', 0x8edcec),
  summonMoon: profile('summon', 'tmSwarmAnim', 'moonPetal', 0xddd2ff, 'tmMoonFloor'),
  root: profile('root', 'ntWrapAnim', 'leaf', 0x8fd470, 'threadFloor'),
  chain: profile('soul', 'umChainAnim', 'wisp', 0xb99ce8),
  web: profile('web', 'webAnim', 'drop', 0xc6da99, 'threadFloor'),
  venom: profile('venom', 'venomAnim', 'drop', 0xa7d75c, 'poisonFloor'),
  venomSpit: profile('venom', 'venomSplashAnim', 'drop', 0xb2de63, 'poisonFloor'),
  venomCloud: profile('venom', 'poisonCloudAnim', 'drop', 0x9aca70, 'poisonFloor'),
  insect: profile('venom', 'insectTideAnim', 'drop', 0xb2d75b, 'guSwarmFloor'),
  insectSwarm: profile('venom', 'swarmAnim', 'drop', 0xb3ce78, 'guSwarmFloor'),
  flame: profile('flame', 'flareAnim', 'ember', 0xff9854, 'fireLotusFloor'),
  fireBreath: profile('flame', 'fireSnakeAnim', 'ember', 0xff9154),
  fireRing: profile('flame', 'ptFireRingAnim', 'ember', 0xffae62, 'fireLotusFloor'),
  flameSweep: profile('flame', 'tuCleaveAnim', 'ember', 0xffa962),
  fireSlash: profile('blade', 'tuSlashAnim', 'ember', 0xffa562),
  fireRain: profile('flame', 'fireLotusAnim', 'ember', 0xffbe7d),
  foxFire: profile('flame', 'skCvBurstAnim', 'foxFur', 0xffb1b4),
  talismanFire: profile('flame', 'talismanFireAnim', 'ember', 0x98e7cf, 'ghostFireFloor'),
  hellFire: profile('flame', 'fireCageAnim', 'wisp', 0xb19be8, 'ghostFireFloor'),
  phoenix: profile('phoenix', 'phoenixAnim', 'feather', 0xffa39c),
  phoenixWing: profile('phoenix', 'vhPhoenixAnim', 'feather', 0xffc079),
  frost: profile('frost', 'btFrostAnim', 'shard', 0xb9eaff, 'frostFloor'),
  frostRain: profile('frost', 'btIceRainAnim', 'shard', 0xc8edff, 'frostFloor'),
  frostPillar: profile('frost', 'btGlacierAnim', 'shard', 0xb6edff),
  frostBlade: profile('frost', 'btNeedlesAnim', 'shard', 0xccefff),
  frostNova: profile('frost', 'btNovaAnim', 'shard', 0xaee5ff, 'iceLotusFloor'),
  frostClaw: profile('claw', 'clawAnim', 'shard', 0xbcecff),
  lightning: profile('lightning', 'thunderAnim', 'zap', 0xffe49b),
  lightningRain: profile('lightning', 'lgThunderAnim', 'zap', 0xe9d1ff, 'thunderHalo'),
  lightningBlade: profile('blade', 'thLoiCrescentAnim', 'zap', 0xffd8ba),
  lightningRing: profile('lightning', 'siegeLoiHoaAnim', 'zap', 0xe5c4ff, 'thunderHalo'),
  soul: profile('soul', 'umSoulAnim', 'wisp', 0xb9a6ed),
  curse: profile('soul', 'curseAnim', 'wisp', 0xd19ce8),
  drain: profile('soul', 'tmDrainAnim', 'moonPetal', 0xe49abf, 'tmMoonFloor'),
  portal: profile('soul', 'umJailAnim', 'wisp', 0xb29ae8, 'voidPitFloor'),
  shadow: profile('soul', 'shadowPuffAnim', 'wisp', 0xc69cde),
  void: profile('soul', 'shadowCycloneAnim', 'star', 0xbba9f3, 'voidPitFloor'),
  moon: profile('soul', 'tmEclipseAnim', 'moonPetal', 0xe1c5f0, 'tmMoonFloor'),
  moonRain: profile('soul', 'tmSwarmAnim', 'moonPetal', 0xd2bcf4, 'tmMoonFloor'),
  starRain: profile('soul', 'skCsShardAnim', 'star', 0xc8dcff),
  starfall: profile('stomp', 'skCsBurstAnim', 'star', 0xd7c7ff),
  nightmare: profile('charm', 'tmVeilAnim', 'wisp', 0xb6a0e9),
  charm: profile('charm', 'maDanceAnim', 'heart', 0xffb6d5),
  foxCharm: profile('charm', 'skCvBloomAnim', 'foxFur', 0xffc5d9),
  flower: profile('charm', 'petalStormAnim', 'petal', 0xffb7d5),
  silk: profile('sweep', 'skNtSweepAnim', 'petal', 0xeec4f4),
  water: profile('water', 'hgTideAnim', 'drop', 0x8adceb),
  waterWave: profile('water', 'ptWaveAnim', 'drop', 0x98e2ee),
  waterWhirl: profile('water', 'hgCoilAnim', 'drop', 0xa2d7e8),
  waterBind: profile('water', 'hgPinAnim', 'drop', 0xb1dceb),
  blade: profile('blade', 'slashAnim', 'spark', 0xffe4a2),
  bladeRain: profile('blade', 'bladeAuraAnim', 'shard', 0xe2e7ff),
  thrust: profile('blade', 'hgPierceAnim', 'spark', 0xffd793),
  arrow: profile('blade', 'ttSnipeAnim', 'spark', 0xffd69a),
  fireArrow: profile('blade', 'ttSnipeAnim', 'ember', 0xffab70),
  shadowBlade: profile('blade', 'shadowStabAnim', 'wisp', 0xd2afef),
  bloodBlade: profile('blade', 'tuSaberAnim', 'ember', 0xff8d9e),
  wind: profile('wind', 'windAnim', 'feather', 0xbce7d2),
  windBlade: profile('wind', 'windBladesAnim', 'feather', 0xc3e8da),
  seal: profile('seal', 'lgSealAnim', 'spark', 0xe9d9a8),
  bloodSeal: profile('seal', 'bloodBurstAnim', 'dot', 0xf58ca6),
  bloodPool: profile('soul', 'maBloodAnim', 'dot', 0xf491a8, 'ntDeathFloor'),
  edict: profile('seal', 'umVerdictAnim', 'wisp', 0xd4b3f0),
  judgment: profile('seal', 'judgeAnim', 'spark', 0xebddaa),
  moonSeal: profile('seal', 'tmCageAnim', 'moonPetal', 0xd3b9f2, 'tmMoonFloor'),
  claw: profile('claw', 'clawAnim', 'spark', 0xf1c2ad),
  fireClaw: profile('claw', 'tuRendAnim', 'ember', 0xff9c74),
  sweep: profile('sweep', 'tuCleaveAnim', 'spark', 0xe7c58f),
  saber: profile('blade', 'tuSlashAnim', 'shard', 0xeac08f),
  tail: profile('sweep', 'hgSweepAnim', 'drop', 0xa1ddda),
  foxTail: profile('sweep', 'skCvSweepAnim', 'foxFur', 0xffc1cc),
  ring: profile('sweep', 'tuWhirlAnim', 'shard', 0xebbd92),
  shadowRing: profile('sweep', 'shadowCycloneAnim', 'wisp', 0xc2aae8),
  roar: profile('roar', 'ntHowlAnim', 'wisp', 0xd6c2f0),
});

const registry = Object.create(null);
function register(visual, ids) {
  for (const id of ids.split(/\s+/).filter(Boolean)) {
    if (registry[id]) throw Error(`Duplicate monster ability visual: ${id}`);
    registry[id] = visuals[visual];
  }
}

// Exact IDs keep e.g. Lôi Long's lightning breath distinct from ordinary fire,
// and water-element serpents' venom distinct from water or frost attacks.
register('charge', `charge xungPhong baoNo thongLinhXung satThanXung thietKyXungPhong thuongAnhDot veBinhXung`);
register('pounce', `phucKich lietAnhVo thoNhay`);
register('dive', `boNhao`);
register('thunderCharge', `loiPhongXung loiTuXung`);
register('waterCharge', `tinhLangXung`);
register('stomp', `diaChan dapDat daiDiaChan dapNat donTho diaChanMan quyChan thienMonChan thienDiaChan tinhChan cuKhoiChan toaiGiapChan daoSonChan cuNhanChan ngucMonChan dauMucChan phaLuyChuy liecDiaChan sonBang minhChuUy dienDaoChan huyenGiapChan tranMonChanDia thachChanDiaChan`);
register('rockfall', `nemDa cuThachPhong`);
register('boneStomp', `coChan`);
register('frostStomp', `tuyetChan tuyetChanDia tuyetLoDap`);
register('rootStomp', `thuVuongChan coVuongChan`);
register('shield', `thuanKich thietThuanAp`);
register('punch', `phaSonQuyen maGiapChuy tranMonHoanhChuy`);
register('slam', `thiemNhay thienCanTruy`);
register('summonEarth', `goiBay binhMaTran trieuHuyetKhoi trieuMaGiap`);
register('summonInsect', `sinhSan trieuTinhTrung`);
register('summonSoul', `quyTrieu trieuMaBinh trieuNghichAnh trieuMaLinh phanThan huyetNo trieuUyenBinh trieuAmBinh`);
register('summonIce', `huLang huGoiSoi trieuGiap`);
register('summonGold', `trieuThienBinh trieuThienDaoSu trieuNgucTot trieuVeBinh trieuTienBinh trieuThienBinhQS`);
register('summonFire', `trieuKiepLinh trieuUng trieuQuy`);
register('summonWater', `trieuNgu trieuTanBinh`);
register('summonMoon', `trieuLang trieuTho trieuMaLang`);
register('root', `canTrien thienDangTroi daoCanhTroi queChiTroi`);
register('chain', `hoiBaoHon cauHonTac haiYemTroi`);
register('web', `phongNguc`);
register('venom', `docTri maLinhDoc`);
register('venomSpit', `coDocPhun thiemThietPhun`);
register('venomCloud', `docVuPhun`);
register('insect', `phongCo trungTrieu`);
register('insectSwarm', `coVu`);
register('flame', `tieuThoHoa giaoHoaBao viemMaPhun vanKiepGiang`);
register('fireBreath', `hoaDiemPhun thucNguyetPhun maDiem`);
register('fireRing', `phongLoBien cuuTrungLuan thienHoaLuan`);
register('flameSweep', `phongLoQuet`);
register('fireSlash', `kiepHoaTram`);
register('fireRain', `hoaVuTien`);
register('foxFire', `hoHoa`);
register('talismanFire', `minhHoa thiHoaPhu`);
register('hellFire', `minhHoaTran`);
register('phoenix', `phuongHuyetVu`);
register('phoenixWing', `maPhuongSiTram`);
register('frost', `hanSuong`);
register('frostRain', `baoTuyet nguyetSuongGiang`);
register('frostPillar', `bangTru`);
register('frostBlade', `bangPhongKiem bangKhauChe`);
register('frostNova', `bangPhongTran hanBangLinhVuc`);
register('frostClaw', `bangTraoQuet`);
register('lightning', `dienGiat honLoi thienLoiPhat kiepLoiGiang kiepLoiTri cuongLoi loiVuTri loiVuKich huyetLoi lietKhongLoi lietNguyetLoi`);
register('lightningRain', `kiepLoiTran cuuTrungGiang ngoLoiTran`);
register('lightningBlade', `huyetLoiKiem`);
register('lightningRing', `longViem ngucLoiPhun batQuaiLoi`);
register('soul', `thiKhi cuuUPhanPhan baiKiepOan thienQuanAnChia phanThanAnChia huyetAnChia uyenAnChia longAnChia hanBatAnChia`);
register('curse', `huyetChu tamMaGoi nguyetThucTamMa yemHonChu tamNiemAn`);
register('drain', `huyetNguyet huyetNguyetGiangLam`);
register('portal', `diNguc tienMonGiang`);
register('shadow', `huAnhTri kinhVoGiang vanLietGiang maVanGiang lietAnhTri`);
register('void', `nuotTroi thienQuanVuc honDonGiang tinhHaGiang canHaLac camThanhVuc`);
register('moon', `amDuongHoan amDuongLuan nguyetLacGiang nguyetTran`);
register('moonRain', `nguyetQuaTri nguyetAnhVu nguyetQuangTri`);
register('starRain', `tinhQuangTri`);
register('starfall', `doaTinhVu`);
register('nightmare', `tamMaHuyen`);
register('charm', `meVuKhuc thiemCa yemMong muonDien`);
register('silk', `tuTayVu`);
register('foxCharm', `meHon`);
register('flower', `hoaVuLien hoaVuLienHoa`);
register('water', `hoangTuyenCuon vanLang hoangTuyenLang kinhLangPhun`);
register('waterWave', `tinhLuuPhun tinhSaTuc tinhSaTri tinhHaDo thuyNganLao`);
register('waterWhirl', `thienHaXoay tuHaXoay`);
register('waterBind', `haiTriuLuan`);
register('blade', `quangTram kimQuangTram phatKiem thuVeTram phatLenh toaiTinhTram doanKieuTram nghichKiem thongLinhTram lietThienTram doanMonTram giaoUyTram nganHaTram tienTuongTram phuChieuTram langTieuKiem hoPhapTram`);
register('bladeRain', `kiemVu nghichVanTram vanNhanTram vanKiemQuyTong phanQuanBut`);
register('thrust', `kimThuong maThuong kyLanDot tanBinhThuong doanTuyenThuong songLongXuyen`);
register('arrow', `xuyenGiapTien cuuTienLienChau`);
register('fireArrow', `xaNhatTien`);
register('shadowBlade', `huKhongTram nghichAnhChuong tuVanTram amPhongTram`);
register('bloodBlade', `huyetThuong huyetNguyetTram huyetTram quyHoaXoa`);
register('wind', `cuongPhong vanUngPhong hacVuTri`);
register('windBlade', `phongNhan bangSiTramPhong hanPhongQuet`);
register('seal', `phongAn thienPhat phapTac phongLoAn phongDanh phungMenh thuyQuanLenh kiemTamAn`);
register('bloodSeal', `huyetAn huyetAnPT satKhiAn nguyetHuyetAn khoHaAn`);
register('bloodPool', `huyetTri`);
register('edict', `amTichAn`);
register('judgment', `dongMon`);
register('moonSeal', `kinhCa`);
register('claw', `thuTrao thienCauVo`);
register('fireClaw', `kiepHoaTrao`);
register('sweep', `thiTran bangTram maSoaiTram quyVuongTram quaTram mauTram truongThuongTao thanhMonQuet uyenNhanQuet`);
register('tail', `quetDuoi longVi giaoViQuet kinhViChan longViQuet kinhViPhach thiemThietQuat`);
register('foxTail', `cuuViTao`);
register('ring', `liemNguyetLuan doanThienLuan liemDaoToanPhong thienLietTran hoThanhTran`);
register('saber', `phaTranDao`);
register('shadowRing', `nghichChuyen huyetNguyetLuan`);
register('roar', `chanHong nuHong longHong thienCauHu beNganHong maLangHao hoSonHong chienMaHi longHongNguyet`);

export const MONSTER_SKILL_VISUALS = Object.freeze(registry);

const elemental = Object.freeze({ kim: visuals.blade, moc: visuals.root, thuy: visuals.water, hoa: visuals.flame, tho: visuals.stomp });
const chargedSpecies = Object.freeze({
  thietGiapTrung: visuals.thunderCharge,
  tuyetLangVuong: visuals.frostCharge,
  vanThu: visuals.waterCharge,
  phongLoiUng: visuals.dive,
  coThanhAmBinh: visuals.shadowCharge,
  kiepHoaLinh: visuals.fireCharge,
  oThuocLinh: visuals.dive,
  huyetTinhKhoi: visuals.bloodCharge,
  nvMaLang: visuals.pounce,
});

function chargeVisual(monster, element) {
  // Tower/instance copies retain the base species' signature.
  const species = (monster?.base || monster?.id || monster?.art || '').replace(/^(?:kt_|tn_)/, '');
  return chargedSpecies[species] || (element === 'hoa' ? visuals.fireCharge : element === 'thuy' ? visuals.waterCharge : visuals.charge);
}

function semanticVisual(ability, event) {
  const words = new Set([ability?.id, ability?.name, typeof event.ability === 'string' ? event.ability : '', event.name]
    .filter(Boolean).join(' ').replace(/([a-z])([A-Z])/g, '$1 $2')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd')
    .toLowerCase().split(/[^a-z]+/));
  for (const [tokens, visual] of [
    [['poison', 'venom', 'doc'], visuals.venom],
    [['charm', 'me'], visuals.charm],
    [['web', 'spider', 'nhen'], visuals.web],
    [['root', 'vine', 'can', 'dang', 'troi'], visuals.root],
    [['lightning', 'thunder', 'loi', 'dien'], visuals.lightning],
    [['phoenix', 'phuong'], visuals.phoenix],
    [['frost', 'ice', 'bang', 'tuyet', 'suong'], visuals.frost],
    [['soul', 'ghost', 'hon'], visuals.soul],
    [['wave', 'water', 'lang', 'trieu'], visuals.water],
    [['fire', 'flame', 'viem', 'hoa'], visuals.flame],
    [['wind', 'phong'], visuals.wind],
    [['blade', 'sword', 'kiem', 'tram', 'thuong'], visuals.blade],
    [['stomp', 'quake', 'chan'], visuals.stomp],
    [['roar', 'hong', 'hao'], visuals.roar],
    [['claw', 'trao'], visuals.claw],
    [['tail', 'duoi', 'quet'], visuals.tail],
  ]) if (tokens.some((token) => words.has(token))) return visual;
  return null;
}

function fallbackVisual(ability, event, monster) {
  const element = event.el || monster?.element;
  if (ability?.summon || event.summon) {
    return ({ kim: visuals.summonGold, moc: visuals.summonInsect, thuy: visuals.summonWater, hoa: visuals.summonFire, tho: visuals.summonEarth })[element] || visuals.summonSoul;
  }
  if (ability?.charge || event.charge) return chargeVisual(monster, element);
  const effects = ability?.effects || event.effects || [];
  const hasEffect = (id) => Array.isArray(effects) ? effects.some((effect) => effect?.id === id) : !!effects[id];
  // Mechanics win over element: a poison from a water creature is still venom.
  if (hasEffect('poison')) return visuals.venom;
  if (hasEffect('charm')) return visuals.charm;
  if (hasEffect('root')) return element === 'thuy' ? visuals.frostNova : visuals.root;
  if (hasEffect('burn')) return visuals.flame;
  if (hasEffect('corrupt')) return visuals.curse;
  if (hasEffect('silence')) return visuals.seal;
  const semantic = semanticVisual(ability, event);
  if (semantic) return semantic;
  const shape = ability?.shape?.kind || event.shape?.kind || event.shape;
  if (shape === 'cone') return element === 'hoa' ? visuals.fireBreath : visuals.sweep;
  if (shape === 'line') return element === 'thuy' ? visuals.waterWave : visuals.blade;
  if (shape === 'ring') return element === 'hoa' ? visuals.fireRing : element === 'thuy' ? visuals.waterWhirl : visuals.ring;
  return elemental[element] || visuals.stomp;
}

/** Resolve an authoritative monster cast without importing Phaser or catalogs. */
export function resolveMonsterSkillVisual(event, monsterDefinition) {
  if (!event || typeof event !== 'object') return null;
  const rawAbility = event.ability;
  let id = typeof rawAbility === 'string' ? rawAbility : rawAbility?.id || event.abilityId;
  const abilities = Array.isArray(monsterDefinition?.abilities) ? monsterDefinition.abilities : [];
  const ability = abilities.find((ability) => id ? ability.id === id : ability.name === event.name)
    || (rawAbility && typeof rawAbility === 'object' ? rawAbility : null);
  id ||= ability?.id;
  if (!id && !ability && !event.name && !event.shape && !event.charge && !event.summon) return null;
  const monster = monsterDefinition || (typeof event.monster === 'string' ? { id: event.monster } : null);
  let visual = id && MONSTER_SKILL_VISUALS[id];
  if (id === 'charge') visual = chargeVisual(monster, event.el || monster?.element);
  visual ||= fallbackVisual(ability, event, monster);
  return { ...visual, abilityId: id || '', name: event.name || ability?.name || '' };
}
