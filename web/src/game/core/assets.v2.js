// Thiên Kiếp Lục — src/game/core/assets.v2.js
import { _ as coThanKeys, v as coThanImages } from "../data/artIndex.v2.js";
coThanKeys.add("vfx/skCtBladeAnim");
coThanImages.add("vfx/skCtBladeAnim");
coThanKeys.add("vfx/skCtFanAnim");
coThanImages.add("vfx/skCtFanAnim");
coThanKeys.add("vfx/skCtGiantAnim");
coThanImages.add("vfx/skCtGiantAnim");
coThanKeys.add("vfx/skCtRingAnim");
coThanImages.add("vfx/skCtRingAnim");
coThanKeys.add("vfx/skCtCutAnim");
coThanImages.add("vfx/skCtCutAnim");
coThanKeys.add("vfx/skCtOrbAnim");
coThanImages.add("vfx/skCtOrbAnim");
coThanKeys.add("vfx/skCtDragonAnim");
coThanImages.add("vfx/skCtDragonAnim");
coThanKeys.add("vfx/skCtShardAnim");
coThanImages.add("vfx/skCtShardAnim");
coThanKeys.add("vfx/skCtMark");
coThanImages.add("vfx/skCtMark");
import { r as __petPreviewState } from "./gameSessionStore.js";
import { Yf as e, h as t, m as n, ml as r } from "../data/maps.v2.js";
import { m as i } from "../data/tuLa.js";
import { Nl as a, Pl as o } from "./preloadHelper.js";
import { Ot as s } from "../data/companion.v3.js";
import { _ as c, b as ee, c as l, n as u, o as d, v as f, x as p, y as m } from "../data/artIndex.v2.js";
import { d as te, h as ne, p as h, s as re } from "./settings.js";
import { v as g } from "./t.js";
import { t as _ } from "../network/connDiag.v2.js";
import { c as ie, f as v } from "./uiScale.js";
function y(e2, t2) {
  let n2 = /* @__PURE__ */ new Set(), r2 = (e3) => {
    for (let t3 of e3) {
      let e4 = t3.texture;
      e4 && n2.add(e4.key);
      let i2 = t3.list;
      i2 && r2(i2);
    }
  };
  for (let n3 of e2.sys.game?.scene.getScenes(false) ?? [e2]) n3 !== t2 && n3.children && r2(n3.children.list);
  return n2;
}
function ae(e2, t2, n2, r2, i2) {
  let a2 = [];
  for (let o2 of e2) {
    if (t2(o2)) {
      n2.set(o2, r2);
      continue;
    }
    let e3 = n2.get(o2);
    e3 === void 0 ? n2.set(o2, r2) : r2 - e3 >= i2 && (a2.push(o2), n2.delete(o2));
  }
  return a2;
}
var b = { images: 3, motes: 7, particles: 6, floorWidth: 1.45, cycleMs: 3200, idleMs: 3e4 }, oe = [0, 3134346, 16756768, 12614655, 16738890, 4881407, 16748488, 6080767, 8019199, 2285760, 16767034], x = (e2, t2, n2, r2, i2) => ({ shape: e2, flip: t2, spin: n2, tilt: r2, size: i2 }), se = [null, x(`bambooLeaf`, true, 0, 0.4, 0.95), x(`pill`, false, 0, 0, 0.7), x(`lotusPetal`, true, 0, 0.35, 0.95), x(`flame`, false, 0, 0.22, 0.9), x(`crystal`, true, 0, 0.12, 0.85), x(`blossom`, false, 0.5, 0, 0.9), x(`crescent`, false, 0, 0.5, 0.9), x(`lightning`, false, 0, 0.25, 0.95), x(`feather`, true, 0, 0.45, 1.05), x(`flare`, false, 0.35, 0, 1)], ce = (e2) => e2 > 0 ? Math.min(b.motes, 3 + Math.ceil(e2 / 3)) : 0;
function le(e2, t2, n2, r2) {
  return e2 ? `back` : t2 ? `outfit` : n2 > 0 ? `realm` : r2 > 0 ? `ml` : `none`;
}
function ue(e2) {
  if (e2?.fest) return `fest:${e2.fest}`;
  let t2 = e2?.src;
  return t2?.by === `gacha` && t2.banner ? `gacha:${t2.banner}` : t2?.by === `phieu` && t2.set ? `phieu:${t2.set}` : ``;
}
function de(e2, t2, n2) {
  if (e2 === `outfit`) return t2?.fx ? t2 : void 0;
  if (e2 !== `back`) return;
  if (n2?.fx) return n2;
  let r2 = ue(t2);
  if (r2 && r2 === ue(n2) && t2?.fx) return t2;
}
function S(e2) {
  return /^(hq\/|back\/|ml\/ring-|spirit\/|vfx\/realm-|vfx\/prem-[a-zA-Z]+-floor$)/.test(e2) || /^title\/(?:sp-|.*-(?:aura|crest)$)/.test(e2) || /^vfx\/(?:sigil(?:Violet|Coral|Void|Pearl|Moon|Thunder|Peach|Sun)|gearAura[123]|goldenCore|miniSword|spiritChild|immortalRibbon|cloudPuff|sunMandorla|thunderHalo|moonDisk|haloDisk|voidOrb|yangOrb|yinOrb|titleCrest)$/.test(e2);
}
function fe(e2) {
  return S(e2) && e2 !== `vfx/sigilJade` && e2 !== `vfx/sigilGold`;
}
var pe = () => ne(g.narrow, v(), h, te), C = (e2) => {
  let t2 = /^(anim|walk|atk|atkv|act|idle)\//.test(e2) && pe() && ee.has(e2), n2 = t2 ? 0.5 : 1;
  if (f.has(e2) && !w.has(e2)) {
    let r2 = p(u(`${e2}.${t2 ? `as` : `a`}`));
    return { url: r2, k: n2, atlas: r2.replace(/\.webp(?=\?|$)/, `.json`) };
  }
  return { url: p(u(t2 ? `${e2}.s` : e2)), k: n2 };
}, w = /* @__PURE__ */ new Set(), T = /* @__PURE__ */ new WeakMap();
function E(e2, t2) {
  let n2 = T.get(e2);
  if (!n2) {
    let t3 = n2 = /* @__PURE__ */ new Set();
    T.set(e2, t3);
    let r2 = (n3) => {
      t3.delete(n3) && e2.sys?.game && !e2.textures.exists(n3) && (w.add(n3), console.error(`[tranh] atlas hỏng, dùng tờ lưới: ${n3}`), q(e2, n3), e2.load.isLoading() || e2.load.start());
    };
    e2.load.on(`loaderror`, (e3) => r2(e3.key)), e2.load.on(`complete`, () => {
      for (let e3 of [...t3]) r2(e3);
    }), e2.load.on(`filecomplete`, (n3, i2) => {
      if (i2 !== `atlasjson` || !t3.has(n3)) return;
      let a2 = e2.textures.get(n3), o2 = a2.customData.meta?.size, s2 = a2.source[0];
      o2 && s2 && (o2.w !== s2.width || o2.h !== s2.height) ? (e2.textures.remove(n3), r2(n3)) : t3.delete(n3);
    });
  }
  n2.add(t2);
}
var D = Math.min(re.sharp && !_ ? 3 : 2, Math.max(1, globalThis.devicePixelRatio || 1));
function me() {
  D = Math.min(D, 2);
}
var he = 0.62, ge = 0.52;
function _e(e2) {
  let t2 = e2.zoom / D, n2 = v();
  return t2 / (Math.max(ge, Math.max(he, Math.min(1, t2 / n2 / 1.5)) * n2) * ie());
}
var ve = (e2) => Math.min(1, Math.max(0.55, e2 / 262)), ye = { l: 0.62, r: 0.62, t: 0.62, b: 0.24 }, O = { w: 196, h: 216 }, be = { down: 0, up: 1, side: 2 }, k = { w: 420, h: 260 }, xe = { walk: { down: 0, up: 4, side: 8 }, windup: 12, strike: 13, cast: 14, hurt: 15 }, Se = { follow: 16, recover: 17, sit: 18, down: 19 }, A = { w: 320, h: 260 }, Ce = { down: 0, up: 8, side: 16 }, j = (e2, t2) => {
  let n2 = e2.replace(/^anim\//, `${t2}/`);
  return c.has(n2) ? n2 : ``;
}, we = (e2) => j(e2, `walk`), Te = { down: 0, up: 4, side: 8, sit: 12, lie: 14 }, Ee = (e2) => {
  let t2 = /^(?:big\/)?char\/(fit-[a-zA-Z]+|[a-zA-Z]+)(?:-(?!nam|nu)[a-zA-Z]+)?-(?:nam|nu)(-r\d+)?$/.exec(e2), n2 = t2 ? `back/${t2[1]}${t2[2] ?? ``}` : ``;
  return n2 && c.has(n2) ? n2 : ``;
}, De = { cols: 5, skillRow: 3, guard: 19 }, Oe = { up: 0, down: 10, slash: 0, smash: 5, guard: 4, cast: 20, hurtUp: 23, hurtDown: 24 }, ke = { cast: 0, hurt: 4, hurtHeavy: 5, stagger: 6, kneel: 7, seal: 8, sealHold: 9, sealPush: 10, surge: 11 }, M = (e2) => c.has(`char/${e2}-nam`) || c.has(`char/${e2}-nu`) ? e2 : `thaiHu`;
function N(e2, t2, n2 = 0) {
  for (let r2 = Math.min(n2, 10); r2 >= 1; r2--) if (c.has(`char/${e2}-${t2}-r${r2}`) && c.has(`anim/${e2}-${t2}-r${r2}`)) return `-r${r2}`;
  return ``;
}
var P = (e2, t2, n2) => {
  if (!t2) return ``;
  let i2 = r[t2]?.oneFit;
  t2 = r[t2]?.artOf ?? t2;
  for (let r2 of i2 ? [`fit-${t2}-${e2}`] : [`fit-${t2}-${n2}-${e2}`, `fit-${t2}-${e2}`]) if (c.has(`char/${r2}`) && c.has(`anim/${r2}`)) return r2;
  return ``;
};
function F(e2, t2 = 0) {
  for (let n2 = i(t2); n2 >= 1; n2--) if (c.has(`char/tuLa-ma-${e2}-t${n2}`) && c.has(`anim/tuLa-ma-${e2}-t${n2}`)) return `tuLa-ma-${e2}-t${n2}`;
  return ``;
}
var I = (e2, t2, n2 = 0, r2, i2 = false) => {
  let a2 = i2 ? F(t2, n2) : ``;
  if (a2) return `anim/${a2}`;
  let o2 = P(t2, r2, e2), s2 = M(e2);
  return o2 ? `anim/${o2}` : `anim/${s2}-${t2}${N(s2, t2, n2)}`;
}, L = (e2, t2, n2 = 0, r2, i2 = false) => {
  let a2 = i2 ? F(t2, n2) : ``;
  if (a2) return `char/${a2}`;
  let o2 = P(t2, r2, e2), s2 = M(e2);
  return o2 ? `char/${o2}` : `char/${s2}-${t2}${N(s2, t2, n2)}`;
}, R = (t2) => d(`pet/${t2}`) ? `pet/${t2}` : H(e[t2]?.art ?? t2), z = (e2) => B(s(e2, __petPreviewState.pets?.list?.some((p2) => p2.uid === e2.uid) ? __petPreviewState.cos?.star?.[e2.look] ?? 0 : void 0), e2.sp), Ae = (e2, t2 = false) => {
  let n2 = z(e2);
  return u(t2 && l(n2) ? `${n2}.big` : n2);
}, B = (e2, t2) => e2 && d(`pet/${e2}`) ? `pet/${e2}` : R(t2);
function je(e2) {
  let t2 = o.findIndex((t3) => t3.id === e2), n2 = o[t2]?.look.gender;
  for (let e3 = t2 - 1; e3 >= 0; e3--) if (o[e3].look.gender === n2 && d(`npc/${o[e3].id}`)) return o[e3].id;
  return e2;
}
var V = (e2) => {
  let t2 = a[e2];
  return t2?.body && t2.sect ? [t2.sect, t2.body] : null;
}, Me = (e2, t2) => {
  let n2 = V(e2);
  return n2 ? L(...n2) : `npc/${e2 === `envoy` ? `envoy_${t2}` : d(`npc/${e2}`) ? e2 : je(e2)}`;
}, Ne = (e2) => e2.startsWith(`char/`) ? 3 : 1, Pe = (e2) => {
  let t2 = V(e2);
  return t2 ? I(...t2) : ``;
};
function Fe(e2) {
  let n2 = t.filter((t2) => !!t2.boss == !!e2.boss && !t2.worldBoss && d(`mob/${t2.id}`));
  return (n2.some((t2) => t2.behavior === e2.behavior) ? n2.filter((t2) => t2.behavior === e2.behavior) : n2).reduce((t2, n3) => !t2 || Math.abs(n3.level - e2.level) < Math.abs(t2.level - e2.level) ? n3 : t2, void 0)?.id ?? e2.id;
}
var H = (e2) => {
  let t2 = n[e2];
  return !t2 || d(`mob/${e2}`) ? `mob/${e2}` : t2.art && t2.art !== e2 ? H(t2.art) : `mob/${Fe(t2)}`;
}, Ie = { ho: `huyetLang`, hac: `vanHac`, giap: `tinhThachKhoi`, ngu: `kiepVanThu`, thiBan: `thiQuy`, thiNo: `thiQuy`, thiVuong: `thiQuyTuong` }, Le = (e2, t2) => {
  for (let n2 = t2; n2 >= 1; n2--) if (d(`puppet/${e2}-${n2}`)) return `puppet/${e2}-${n2}`;
  return H(Ie[e2]);
}, U = [`grass`, `grass2`, `moss`, `path`, `sand`, `mud`, `marsh`, `ash`, `water`, `stone`, `wood`, `wall`, `tomb`, `tombwall`, `bridge`], W = `tree1.tree2.pine1.pine2.deadtree.blossom.rock1.rock2.rock3.bush.flowers.fence.fenceH.fenceV.fenceCorner.fenceEnd.lantern.tombstone.reeds.house1.house2.house3.house4.ruin1.ruin2.tuft.wildflower.pebbles.mushroom.leaves.lilypad.shrub.clover.rubble`.split(`.`);
function Re(e2, t2) {
  let n2 = `big/${t2}`;
  if (e2.textures.exists(n2)) return true;
  if (!l(t2)) return false;
  let r2 = p(u(`${t2}.big`)), i2 = { frameWidth: Math.round(O.w * 2.5), frameHeight: Math.round(O.h * 2.5) }, a2 = () => {
    e2.load.spritesheet(n2, r2, i2), e2.load.isLoading() || e2.load.start();
  };
  if (h || typeof createImageBitmap != `function`) return a2(), false;
  if (G.has(n2)) return false;
  G.add(n2);
  let o2 = e2.textures;
  return fetch(r2, { mode: `cors`, credentials: `omit` }).then((e3) => e3.ok ? e3.blob() : Promise.reject(Error(String(e3.status)))).then((e3) => createImageBitmap(e3)).then((e3) => {
    if (G.delete(n2), !o2.exists(n2)) {
      let t3 = Object.assign(document.createElement(`canvas`), { width: e3.width, height: e3.height });
      t3.getContext(`2d`).drawImage(e3, 0, 0), o2.addSpriteSheet(n2, t3, i2);
    }
    e3.close();
  }, () => {
    G.delete(n2), e2.sys?.game && !o2.exists(n2) && a2();
  }), false;
}
var G = /* @__PURE__ */ new Set(), K = { skCtBladeAnim: [320, 192], skCtFanAnim: [256, 256], skCtGiantAnim: [256, 384], skCtRingAnim: [320, 160], skCtCutAnim: [192, 192], skCtOrbAnim: [224, 160], skCtDragonAnim: [384, 192], skCtShardAnim: [192, 192], hitAnim: [192, 192], critAnim: [288, 288], poofAnim: [224, 224], levelAnim: [192, 384], ringAnim: [320, 160], healAnim: [192, 256], vhPhoenixAnim: [384, 384], vhShieldAnim: [256, 256], vhSpiritAnim: [128, 128], tuAuraAnim: [192, 192], umHandAnim: [192, 224], hitHoaAnim: [192, 192], hitKimAnim: [192, 192], hitThuyAnim: [192, 192], hitBangAnim: [192, 192], hitMocAnim: [192, 192], hitThoAnim: [192, 192], hitCritAnim: [224, 224], hitLoiAnim: [192, 192], hitPhongAnim: [192, 192], thLoiCrescentAnim: [320, 192], vhRingAnim: [320, 160], markCutAnim: [192, 288], crescentAnim: [320, 192], bladeAuraAnim: [256, 256], vajraAnim: [192, 288], mandalaAnim: [320, 160], buddhaAnim: [288, 384], flareAnim: [192, 192], fireCageAnim: [128, 256], phoenixAnim: [384, 224], curseAnim: [192, 192], bloodBurstAnim: [224, 224], judgeAnim: [224, 320], webAnim: [320, 160], wormAnim: [256, 256], venomAnim: [256, 256], petalSlashAnim: [224, 224], mistAnim: [320, 160], shadowStabAnim: [192, 192], lgLotusAnim: [320, 320], lgThunderAnim: [224, 384], lgSoulAnim: [256, 256], lgSealAnim: [384, 192], skBnSweepAnim: [320, 192], skBnBloomAnim: [256, 256], skBnShardAnim: [192, 192], skBnHaloAnim: [256, 256], skBnOrbAnim: [224, 160], skBnMoonAnim: [320, 384], skBnBurstAnim: [256, 256], skBnSigilAnim: [320, 160], skBnGoddessRiseAnim: [288, 384], skBnGoddessSweepAnim: [320, 320], skBmBladeAnim: [320, 192], skBmFanAnim: [256, 256], skBmGiantAnim: [256, 384], skBmRingAnim: [320, 160], skBmCutAnim: [192, 192], skBmOrbAnim: [224, 160], skBmDragonAnim: [384, 192], ptSummonMocAnim: [320, 320], ptSummonKimAnim: [320, 320], ptSummonHoaAnim: [320, 320], ptSummonThuyAnim: [320, 320], ptSummonThoAnim: [320, 320], ptDragonAnim: [288, 224], ptClawAnim: [224, 224], ptFireRingAnim: [320, 160], ptShellAnim: [256, 256], ptStompAnim: [320, 192], ptWaveAnim: [320, 192], "pu-conBang": [384, 192], "pu-chucLong": [320, 256], "pu-kimO": [320, 384], "pu-bachTrach": [320, 256], "pu-cauMang": [320, 256], slashAnim: [256, 192], palmAnim: [256, 256], bellAnim: [224, 256], fireLotusAnim: [256, 224], clawAnim: [224, 224], ghostAnim: [320, 224], soulAnim: [224, 224], demonAnim: [256, 320], venomSplashAnim: [192, 192], poisonCloudAnim: [320, 192], swarmAnim: [320, 256], shadowPuffAnim: [224, 224], petalStormAnim: [320, 288], thunderAnim: [192, 384], holyAnim: [256, 384], windAnim: [288, 224], jadeDomeAnim: [256, 256], jadeHeartAnim: [192, 192], basicThaiHuAnim: [192, 192], basicTinhLienAnim: [192, 192], basicViemHoangAnim: [192, 192], basicUMinhAnim: [192, 192], basicVanCoAnim: [192, 192], basicMiAnhAnim: [192, 192], basicThienCoAnim: [192, 192], basicTuLaAnim: [192, 192], basicBiNganAnim: [192, 192], basicBatCucAnim: [192, 192], basicNguThiAnim: [192, 192], tuTransformAnim: [256, 320], tuCleaveAnim: [320, 224], tuWhirlAnim: [320, 320], tuSmashAnim: [288, 288], tuSlashAnim: [192, 384], tuSaberAnim: [192, 192], tuRevertAnim: [224, 224], tuAsuraAnim: [384, 384], tuRendAnim: [340, 176], tuGuardAnim: [256, 256], tcGiantAnim: [288, 384], tcBoxAnim: [320, 320], umVerdictAnim: [256, 384], umKingAnim: [320, 384], maDanceAnim: [320, 320], maFinaleAnim: [288, 288], tlVanPhatAnim: [340, 384], bnDawnAnim: [320, 384], iceJailAnim: [320, 256], siegeGateAnim: [320, 256], siegePillarAnim: [192, 320], siegeLoiHoaAnim: [256, 256], siegeRepairAnim: [224, 224], shadowStabXAnim: [224, 192], windBladesAnim: [320, 192], shadowCycloneAnim: [320, 256], talismanFireAnim: [224, 224], fireSnakeAnim: [384, 192], palmQuakeAnim: [320, 288], boneNeedleAnim: [224, 192], kimTamAnim: [192, 192], insectTideAnim: [384, 224], tcSummonAnim: [256, 256], tcThreadAnim: [320, 192], tcBlastAnim: [224, 224], tcWebAnim: [256, 224], tcBreakAnim: [192, 192], tcArrayAnim: [320, 320], tcClawAnim: [192, 192], basicBangTamAnim: [192, 192], btNeedlesAnim: [320, 160], btShatterAnim: [256, 256], btFreezeAnim: [192, 256], btIceRainAnim: [288, 288], btShieldAnim: [256, 256], btNovaAnim: [320, 192], btWaveAnim: [320, 224], btDewAnim: [192, 256], btFlowAnim: [320, 192], btLotusAnim: [320, 320], btFrostAnim: [320, 192], bcChargeAnim: [256, 192], bcStompAnim: [320, 256], bcUppercutAnim: [192, 320], bcQuakeAnim: [384, 256], bcGrabAnim: [256, 256], bcHundredAnim: [320, 256], bcSlamAnim: [384, 320], bcStanceAnim: [256, 256], ttFlipAnim: [384, 256], ttStormAnim: [384, 384], ttFanAnim: [384, 288], ttOrbitAnim: [256, 256], ttSnipeAnim: [320, 192], ttNeedleAnim: [192, 192], ttBloomAnim: [320, 320], basicThanhTrucAnim: [192, 192], hgThrustAnim: [340, 128], hgSweepAnim: [320, 288], hgHookAnim: [340, 160], hgDragonAnim: [340, 255], hgCoilAnim: [288, 288], hgTideAnim: [340, 255], hgPierceAnim: [340, 160], hgPinAnim: [224, 224], hgAscendAnim: [320, 384], hgCounterAnim: [240, 128], basicHacGiaoAnim: [300, 128], mdStrokeAnim: [340, 128], mdStrikeAnim: [340, 160], basicMinhDucAnim: [300, 128], mdBreakAnim: [224, 224], mdRiteAnim: [224, 224], mdPoemAnim: [320, 288], mdSongAnim: [320, 384], tmOrbitAnim: [300, 224], tmHitAnim: [192, 192], tmSwarmAnim: [320, 288], tmFullAnim: [320, 384], tmDrainAnim: [340, 128], tmVeilAnim: [224, 288], tmCageAnim: [224, 224], tmEclipseAnim: [320, 384], tmDashAnim: [300, 192], basicThaiAmAnim: [300, 128], bcFinaleAnim: [384, 256], thUnionAnim: [320, 384], vcToadAnim: [320, 320], btGlacierAnim: [384, 320], mdPillarAnim: [256, 384], tcChargeAnim: [384, 256], umClawAnim: [256, 256], umChainAnim: [224, 256], umSoulAnim: [256, 256], vhDragonAnim: [384, 224], tuAsuraBodyAnim: [320, 384], maBloodAnim: [256, 256], ttFlowerAnim: [320, 320], umJailAnim: [320, 320], tuArmorAnim: [256, 256], ntCallAnim: [384, 256], ntRiseAnim: [192, 192], ntBurstAnim: [256, 256], ntSlamAnim: [320, 256], ntHowlAnim: [256, 256], ntWrapAnim: [192, 192], ntGuardAnim: [192, 192], ntTideAnim: [512, 320], ntHitAnim: [192, 192], ntCoffinAnim: [256, 320], ntPlantAnim: [192, 256], ntBannerAnim: [192, 192], bnSandAnim: [320, 256], bnAltarRiseAnim: [320, 256], bnHealAnim: [192, 256], bnBloomAnim: [320, 320], bnSpikesAnim: [384, 192], bnTalismanAnim: [192, 256], bnSeaAnim: [384, 320], bnSoulAnim: [256, 192], bnReviveAnim: [256, 384] };
function q(e2, t2) {
  if (!e2.sys.game || Object.hasOwn(e2.textures.list, t2)) return;
  let n2 = t2.startsWith(`vfx/`) ? K[t2.slice(4)] : void 0;
  if (t2.startsWith(`char/`)) e2.load.spritesheet(t2, p(u(t2)), { frameWidth: O.w, frameHeight: O.h });
  else if (t2.startsWith(`anim/`)) {
    let n3 = C(t2);
    e2.load.spritesheet(t2, n3.url, { frameWidth: k.w * n3.k, frameHeight: k.h * n3.k });
  } else if (/^(walk|atk|atkv|act|idle)\//.test(t2)) {
    let n3 = C(t2), r2 = t2.startsWith(`walk/`) ? A : k;
    n3.atlas ? (E(e2, t2), e2.load.atlas(t2, n3.url, n3.atlas)) : e2.load.spritesheet(t2, n3.url, { frameWidth: r2.w * n3.k, frameHeight: r2.h * n3.k });
  } else if (t2.startsWith(`hq/`)) e2.load.spritesheet(t2, u(t2), { frameWidth: 320, frameHeight: 320 });
  else if (n2) {
    if (f.has(t2) && !w.has(t2)) {
      let n3 = u(`${t2}.a`);
      E(e2, t2), e2.load.atlas(t2, n3, n3.replace(/\.webp(?=\?|$)/, `.json`));
    } else e2.load.spritesheet(t2, u(t2), { frameWidth: n2[0], frameHeight: n2[1] });
  } else e2.load.image(t2, u(t2));
}
function ze(e2, t2, n2 = 0) {
  switch (e2) {
    case `spin`:
      return [(t2 / 14e3 + n2) % 1 * Math.PI * 2, 1, 1, 1];
    case `flap`: {
      let e3 = 0.5 + 0.5 * Math.sin(t2 / 230 + n2 * 9);
      return [0, 1 - 0.14 * e3, 1 + 0.03 * e3, 1];
    }
    case `sway`:
      return [Math.sin(t2 / 820 + n2 * 7) * 0.09, 1, 1, 1];
    case `pulse`: {
      let e3 = Math.sin(t2 / 650 + n2 * 5);
      return [0, 1 + 0.035 * e3, 1 + 0.035 * e3, 0.9 + 0.1 * e3];
    }
    default:
      return [Math.sin(t2 / 1700 + n2 * 3) * 0.02, 1, 1, 1];
  }
}
var Be = { backY: 0.62, backW: 0.95, backSide: 0.2, frontY: 0.4, frontK: 0.7, mlW: 1.2, mlLift: -0.05, lkX: 0.42, lkY: 0.82, lkH: 0.44 }, Ve = /* @__PURE__ */ new WeakMap();
function He(e2, t2) {
  let n2 = `head:${t2}`;
  if (e2.cache.json.exists(n2)) return e2.cache.json.get(n2);
  let r2 = Ve.get(e2.game) ?? Ve.set(e2.game, /* @__PURE__ */ new Set()).get(e2.game);
  return !m.has(t2) || r2.has(n2) ? null : (r2.add(n2), e2.load.json(n2, p(u(`head/${t2}`, `json`))), e2.load.isLoading() || e2.load.start(), null);
}
var Ue = (e2) => m.has(e2) ? u(`head/${e2}`, `json`) : ``, J = /* @__PURE__ */ new Set([`hitAnim`, `critAnim`, `poofAnim`, `levelAnim`, `ringAnim`, `healAnim`, `hitHoaAnim`, `hitKimAnim`, `hitThuyAnim`, `hitBangAnim`, `hitMocAnim`, `hitThoAnim`, `hitCritAnim`]), We = /* @__PURE__ */ new WeakMap(), Ge = /* @__PURE__ */ new WeakSet(), Ke = 3e4;
function qe(e2, t2, n2 = true) {
  if (e2.textures.exists(t2)) return Z(t2) && Y.set(t2, performance.now()), true;
  if (!n2 || !d(t2)) return false;
  let r2 = We.get(e2.game) ?? We.set(e2.game, /* @__PURE__ */ new Map()).get(e2.game);
  return performance.now() - (r2.get(t2) ?? -1 / 0) < Ke ? false : (Ge.has(e2) || (Ge.add(e2), e2.load.on(`loaderror`, (e3) => r2.set(e3.key, performance.now()))), q(e2, t2), e2.load.isLoading() || e2.load.start(), false);
}
var Y = /* @__PURE__ */ new Map(), X = /* @__PURE__ */ new Map(), Je = (() => {
  let e2 = Object.keys(K).filter((e3) => !J.has(e3));
  return e2.filter((e3) => f.has(`vfx/${e3}`)).length > e2.length / 2 ? 0.625 : 1;
})(), Ye = () => Math.round((_ ? 0 : h ? 48 : g.narrow ? 96 : 160) * Je) << 20, Z = (e2) => S(e2) || e2.startsWith(`vfx/dv-`) || e2.startsWith(`vfx/`) && !!K[e2.slice(4)] && !J.has(e2.slice(4)), Xe = (e2, t2) => {
  let n2 = e2.textures.get(t2).source[0];
  return (n2?.width ?? 0) * (n2?.height ?? 0) * 4;
}, Ze = /* @__PURE__ */ new WeakMap();
function Qe(e2) {
  let t2 = performance.now(), n2 = Ze.get(e2);
  if (n2 && t2 - n2.at < 500) return n2.full;
  let r2 = 0;
  for (let t3 of Object.keys(e2.textures.list)) Z(t3) && (r2 += Xe(e2, t3));
  let i2 = r2 > Ye();
  return Ze.set(e2, { at: t2, full: i2 }), i2;
}
var $e = () => (_ ? 0 : h ? 16 : g.narrow ? 64 : 128) << 20;
function et(e2, t2, n2 = 3e4, r2) {
  let i2 = performance.now(), a2 = [], o2 = y(e2, r2), s2 = 0;
  for (let t3 of Object.keys(e2.textures.list)) {
    if (!Z(t3)) continue;
    let r3 = Xe(e2, t3);
    if (S(t3)) {
      if (o2.has(t3)) Y.set(t3, i2);
      else if (i2 - (Y.get(t3) ?? 0) >= Math.min(n2, b.idleMs)) {
        e2.textures.remove(t3), Y.delete(t3);
        continue;
      }
    }
    s2 += r3, a2.push({ key: t3, bytes: r3, at: Y.get(t3) ?? 0 });
  }
  if (!(s2 <= t2)) {
    a2.sort((e3, t3) => e3.at - t3.at);
    for (let r3 of [n2, Math.min(n2, 5e3)]) for (let c2 of a2) {
      if (s2 <= t2) return;
      i2 - c2.at < r3 || o2.has(c2.key) || !e2.textures.exists(c2.key) || r3 < n2 && i2 - (X.get(c2.key) ?? -1 / 0) < n2 || (e2.textures.remove(c2.key), Y.delete(c2.key), s2 -= c2.bytes);
    }
  }
}
function tt(e2, t2 = false) {
  let n2 = (t3, n3) => {
    e2.textures.exists(t3) || e2.load.image(t3, u(n3));
  };
  for (let e3 of c) e3.startsWith(`realm/`) && n2(e3, e3);
  for (let e3 of c) e3.startsWith(`ride/`) && n2(e3, e3);
  c.has(`icon/crown`) && n2(`icon/crown`, `icon/crown`), c.has(`icon/vip-crown`) && n2(`icon/vip-crown`, `icon/vip-crown`);
  for (let n3 of c) n3.startsWith(`vfx/`) && (t2 ? !n3.startsWith(`vfx/tp-`) : $.has(n3.slice(4)) || n3.startsWith(`vfx/p-`)) && q(e2, n3);
  if (t2) for (let t3 of rt(e2)) q(e2, t3);
  for (let e3 of W) (t2 || !Q.includes(e3)) && n2(`prop/${e3}`, `prop/${e3}`);
  for (let e3 of U) n2(`ground/${e3}`, `ground/${e3}`);
}
var nt = /^vfx\/(?:tp-|dq-|qt-|tt-|phapBand$)/;
function rt(e2) {
  return [...[...J].map((e3) => `vfx/${e3}`).filter((t2) => c.has(t2) && !e2.textures.exists(t2)), ...[...c].filter((t2) => !fe(t2) && !e2.textures.exists(t2) && (t2.startsWith(`title/`) || t2.startsWith(`vfx/`) && !nt.test(t2) && !t2.startsWith(`vfx/p-`) && !t2.startsWith(`vfx/dv-`) && !K[t2.slice(4)] && !t2.endsWith(`Anim`) && !$.has(t2.slice(4)) && !(_ && ot.has(t2.slice(4)))))];
}
var it = (e2) => e2.startsWith(`vfx/`) && J.has(e2.slice(4)), Q = [`house1`, `house2`, `house3`, `house4`, `ruin1`, `ruin2`], at = (e2) => {
  let t2 = e2.features.filter((e3) => e3.k === `house`);
  return [...t2.some((e3) => !e3.ruined) ? Q.slice(0, 4) : [], ...t2.some((e3) => e3.ruined) ? Q.slice(4) : []];
}, $ = /* @__PURE__ */ new Set([`bossSigil`, `bnAltar1`, `bnAltar2`, `bnAltar3`, `bnAltarFloor`]), ot = new Set(`bladeAura.bloodBolt.bloodOrb.bnNeedle.buddhaShade.chain.claw.crescentWave.curseGlyph.fireBreath.fireCage.fireLotus.fireOrb.fistWave.flarePop.ghostSwirl.gourdMist.halo.hgFurrow.holyPillar.judgeBrush.lotusMandala.ltBell.ltDragonQi.ltElephantFist.markHoa.markKim.markMoc.markTho.markThuy.mechBomb.meteor.ntStreamer.ntWaveRing.palm.perfumeMist.pet-cuuSac.pet-huyenGiap.pet-loiHong.petalSlash.phoenixWings.poisonBurst.poisonCloud.qiBolt.qiOrb.rune.seal.shadowPuff.swarm.swordCrack.swordGiant.swordQi.swordSigil.tcNetRound.tcNetTangle.tcThreadLine.tribulationBolt.tuFissure.tuQi.tuQi2.tuSigil.vanPhatFloor.venomBead.web.windSlash.wormAura`.split(`.`));
export { oe as $, rt as A, Ae as B, ze as C, Ue as D, He as E, Pe as F, ve as G, R as H, Ne as I, Qe as J, et as K, Me as L, tt as M, F as N, at as O, H as P, se as Q, _e as R, L as S, j as T, Le as U, B as V, q as W, we as X, X as Y, b as Z, A as _, Oe as a, Ee as b, Be as c, U as d, de as et, Te as f, Ce as g, K as h, k as i, y as it, qe as j, it as k, be as l, W as m, xe as n, ce as nt, De as o, ye as p, Ye as q, Se as r, ae as rt, O as s, ke as t, le as tt, D as u, $e as v, me as w, Re as x, I as y, z };
