// Thiên Kiếp Lục — src/game/data/traits.v3.js
import { As as e, Ba as t, Qs as n, Sa as r, an as i, ho as a, lo as o, nm as s, no as c, pm as l, t as u, yo as d } from "./worldMapsAndMonstersCatalog.js";
import { Ar as ee, Hf as f, If as te, aa as ne, ba as re, ei as p, jf as ie, sa as ae } from "./tongVan.v5.js";
import { Bn as oe, Fn as m, cl as se, es as ce, gl as le, qc as ue } from "./tinhVuc.v2.js";
import { ha as de, ya as fe } from "./activityDrops.v4.js";
var h = { vulgar: `địt*.dit.dit me*.dit con*.dit cu.đit*.djt*.đjt*.loz.dkm.đkm.cặk.đụ.đéo.deo me.lồn.buồi.cặc.đm.đmm.dmm.đcm.dcm.vcl.vkl.vcc.clm.cmm.đĩ.óc chó.oc cho.mẹ mày.thằng chó.chó chết.đù má.đậu má.mả mẹ.*fu~ck*.fck.fuk.fuking.fvck*.phuck*.fack.motherfuck*.sh~it*.*bi~tch*.biatch*.cu~nt*.dick.dicks.dickhead.pu~ssy.pussies.ass~hole*.bas~tard*.whore*.slut*.*nig~ger*.*nig~ga*.*fag~got*.fag.fags.retard*.wanker*.bullshit.anjir.anjg.bangsat.*kontol*.kntl.me~mek.*ngentot*.entot.goblok.tolol.bajingan.jan~cok.jan~cuk.pepek.perek.lonte.kam~pret.babi lu.操你.肏.屄.傻逼.傻屄.煞笔.沙比.他妈的.他媽的.他吗的.草泥马.草泥馬.草你妈.草你媽.操尼玛.婊子.鸡巴.雞巴.狗日.幹你娘.干你娘.靠北.機掰.王八蛋.贱人.賤人.cnm.nmsl.tmd.死ね.クソ野郎.糞野郎.くそやろう.ちんこ.まんこ.きちがい.ファック.ビッチ.カス野郎.씨발.씨이발.씨팔.ㅅㅂ.ㅆㅂ.병신.ㅂㅅ.좆.개새끼.개색끼.개새기.개색기.존나.ㅈㄴ.썅.닥쳐.지랄.미친놈.미친년.미친 놈.미친 년.ควย.คอวอยอ.เหี้ย.สัส.เย็ด.ไอ้สัตว์.ไอ้ส้นตีน.ระยำ.ชิบหาย.แม่ง.อีดอก.ไอ้เวร.กะหรี่.khựa.chệt.chink*.jap.japs.ching chong.zipperhead*.slant eye*.towelhead*.raghead*.sandnigger*.spic.spics.kike*.wetback*.paki.dog eater*.yellow monkey*.cokin.cina babi.dasar cina.monyet papua.小日本.日本鬼子.高丽棒子.韩国棒子.高麗棒子.韓國棒子.越南猴.黑鬼.支那.倭奴.东亚病夫.東亞病夫.台巴子.チャンコロ.シナ人.チョン公.バカチョン.ジャップ.クロンボ.짱깨.짱개.쪽바리.쪽발이.왜놈.깜둥이.똥남아.섬숭이.조센징.ไอ้ยุ่น.ไอ้เจ๊ก.ไอ้ญวน.ไอ้ลาว.ไอ้เขมร.ไอ้มืด.ไอ้แขก.ไอ้พม่า.เจ๊กตาตี่`.split(`.`), politic: `phản động.phan dong.việt tân.viet tan.đảng cộng sản.dang cong san.đả đảo.biểu tình.bieu tinh.cờ vàng.đa đảng.chống đảng.chống phá nhà nước.bò đỏ.tàu cộng.communist party.ccp.tiananmen.free tibet.free taiwan.taiwan independence.hong kong independence.*hitler*.nazi.nazis.heil.isis.jihad*.pki.khilafah.papua merdeka.komunis.六四事件.八九六四.天安门.天安門.法轮功.法輪功.台独.台獨.藏独.藏獨.疆独.疆獨.港独.港獨.习近平.習近平.习大大.習大大.共产党.共產黨.毛泽东.毛澤東.打倒共.反共.天皇制.ネトウヨ.パヨク.在日特権.靖国参拝.빨갱이.일베.김정은.북괴.종북.ล้มเจ้า.ล้มสถาบัน.ปฏิรูปสถาบัน.สามกีบ.สลิ่ม`.split(`.`) }, g = [`moby dick`, `chink in the armor`, `chink in his armor`, `chink in her armor`, `chink in their armor`, `chink in my armor`, `chink in your armor`, `chink in the armour`, `retardant`, `retardation`, `shiitake`, `shitara`, `snigger`, `niggard`, `hạt óc chó`, `quả óc chó`, `hat oc cho`, `qua oc cho`, `chó chết đuối`, `平台独`, `平臺獨`, `宝藏独`, `寶藏獨`, `舞台独`, `舞台獨`, `港独家`, `港獨家`, `藏独特`, `藏獨特`, `疆独特`, `疆獨特`, ...[`一`, `这`, `這`, `那`, `每`, `哪`].flatMap((e2) => [`么`, `麼`, `边`, `邊`, `天`, `些`, `里`, `裡`].map((t2) => `${e2}支那${t2}`)), ...[`体`, `體`, `做`, `早`].flatMap((e2) => [`呢`, `们`, `們`, `也`, `会`, `會`, `要`, `去`, `看`, `在`, `是`, `说`, `說`, `就`, `还`, `還`, `不`, `有`, `想`, `先`, `可`, `跟`, `和`, `吗`, `嗎`].map((t2) => `${e2}操你${t2}`)), `违反共`, `違反共`, `打倒共同`, `靠北边`, `靠北邊`, `靠北的位置`, `靠北的方向`, `靠北方`, `死ねない`, `死ねなかった`, `แกงกะหรี่`, `กะหรี่ปั๊บ`, `ผงกะหรี่`, `ข้าวกะหรี่`, `กะหรี่ไก่`, `แม่งาน`, `แม่งาม`, `แม่งู`, `ขนมสลิ่ม`, `ล้มเจ้าป่า`, `สัสดี`, `매일베`], _ = [50, 60, 70, 90], pe = (e2) => 2 * _.filter((t2) => e2 >= t2).length, v = { single: [{ name: `Trọng Thức`, rule: { when: `all`, power: 1.22, cd: 1.3 } }, { name: `Tật Thức`, rule: { when: `all`, power: 0.8, cd: 0.8 } }], aoe: [{ name: `Tụ Thức`, rule: { when: `all`, area: 0.75, power: 1.05 } }, { name: `Tán Thức`, rule: { when: `all`, area: 1.35, power: 0.85 } }], summon: [{ name: `Trường Thức`, rule: { when: `all`, summonDur: 1.3, power: 0.77 } }, { name: `Cương Thức`, rule: { when: `all`, power: 1.12, summonDur: 0.8 } }], ult: [{ name: `Bạo Thức`, rule: { when: `all`, power: 1.2, cd: 1.25 } }, { name: `Tốc Thức`, rule: { when: `all`, power: 0.8, cd: 0.8 } }] };
function me(e2) {
  let t2 = fe(e2);
  return t2.has(`ult`) ? `ult` : t2.has(`summon`) ? `summon` : t2.has(`aoe`) ? `aoe` : `single`;
}
var he = (e2) => e2.type !== `passive` && !e2.basic && (!!e2.power || !!e2.zone || !!e2.summon || !!e2.raise || !!e2.meteors);
function ge(e2, t2) {
  return t2 === void 0 || !he(e2) ? e2 : de(e2, [v[me(e2)][t2].rule]);
}
var y = { 2: 3, 3: 5, 4: 8 }, b = { khoa: 80 }, _e = { khoa: 80, items: [{ id: `hopThienKhi`, qty: 1 }] }, x = { khoa: 100 }, ve = { khoa: 100, items: [{ id: `hopBoTrang`, qty: 1 }] }, ye = { khoa: 600, items: [{ id: `hopTienKhi`, qty: 2 }] }, be = y[2], S = y[3], xe = y[4], C = { vip: be }, Se = [{ id: `knHoTien`, on: `kill`, mon: [`hoMi`], need: 400, p: 5e-3, pity: 300, ...C, reward: _e }, { id: `knKimThan`, on: `kill`, rare: true, need: 5, p: 0.2, pity: 8, ...C, reward: b }, { id: `knBaiTrung`, on: `sparLose`, distinct: true, need: 10, p: 0.1, pity: 20, ...C, reward: b }, { id: `knBatTu`, on: `death`, need: 50, p: 0.05, pity: 40, ...C, reward: b }, { id: `knLinhDien`, on: `act`, key: `giaVien`, need: 60, p: 0.03, pity: 60, ...C, reward: b }, { id: `knTinhKhu`, on: `kill`, map: `tinhKhu`, need: 600, p: 5e-3, pity: 300, ...C, reward: b }, { id: `knThanhPhong`, on: `meditate`, map: `thienMon`, hours: [0, 2], need: 3, p: 0.15, pity: 20, vip: S, reward: x }, { id: `knTamBao`, on: `act`, key: `treasure`, need: 30, p: 0.03, pity: 60, vip: S, reward: x }, { id: `knDanDao`, on: `act`, key: `craft`, need: 30, p: 0.05, pity: 40, vip: S, reward: x }, { id: `knThienChuy`, on: `act`, key: `enhance`, need: 300, p: 0.01, pity: 200, vip: S, reward: ve }, { id: `knThuTrieu`, on: `act`, key: `tide`, need: 10, p: 0.1, pity: 20, vip: S, reward: x }, { id: `knTrichTinh`, on: `act`, key: `tower`, need: 50, p: 0.05, pity: 40, vip: S, reward: x }, { id: `knHuyetNguyet`, on: `kill`, map: `coThanh`, hours: [22, 1], need: 500, p: 4e-3, pity: 300, vip: S, reward: ve }, { id: `knPhaVan`, on: `kill`, map: `nvTuVan`, need: 800, p: 4e-3, pity: 400, vip: S, reward: x }, { id: `knNhatKiem`, on: `last`, need: 1, p: 0.5, pity: 3, vip: xe, reward: ye }, { id: `knHacMinh`, on: `kill`, mon: [`thienHac`], need: 3e3, p: 2e-3, pity: 1500, vip: xe, reward: ye }], Ce = Object.fromEntries(Se.map((e2) => [e2.id, e2])), we = i(1, 1), w = 0.1, Te = [12, 24, 48], Ee = [`ngoc`, `td`, `ltt`], T = { td: oe }, De = (e2, t2) => T[t2] !== e2, Oe = (e2) => e2.reduce((e3, t2) => e3 + (t2.id === `thienDaoTinh` && !t2.bound ? t2.qty : 0), 0), E = 1e6, ke = 9999, Ae = 1e8, je = (e2) => e2 === `td` ? ke : e2 === `ltt` ? Ae : E, D = (e2) => Math.max(1, Math.round(e2 / m[oe])), Me = [0.3, 1];
function O(e2) {
  let t2 = 300;
  for (let n2 = 3; n2 < e2; n2++) {
    let e3 = se(s(`hamTran`, n2), 0);
    t2 = t2 * e3.need + e3.cat * (ne(`hongMongTinh`) ?? 0);
  }
  return t2;
}
function Ne(e2, t2) {
  let r2 = n[e2]?.gem;
  if (!r2 || !le(e2)) return;
  let i2 = O(r2.grade), a2 = Math.ceil(i2 * Me[0]);
  return t2 === `ltt` ? void 0 : t2 === `td` ? [D(a2), D(i2)] : [a2, i2];
}
var Pe = (e2, t2) => Math.max(1, Math.round(e2 * 100 / o(t2))), Fe = (e2, t2) => Math.max(1, Math.round(e2 * o(t2) / 100));
function Ie(e2, r2) {
  let i2 = n[e2.id], a2 = e2.q ?? 0;
  if (!i2) return { ngoc: 1, src: `shop` };
  let o2 = Math.max(1, Math.floor(i2.price * (i2.kind === `gear` ? (1 + a2) * (1 + 0.15 * (e2.plus ?? 0)) : 1))), s2 = i2.kind === `gear` ? i2.set ? `hopBoTrang` : a2 >= 5 ? `hopTienKhi` : a2 === 4 ? `hopThienKhi` : void 0 : void 0, c2 = s2 && t[s2];
  if (c2) return { ngoc: c2, src: `box` };
  if (ce[i2.id]) return { ngoc: ce[i2.id], src: `box` };
  if (m[i2.id]) return { ngoc: m[i2.id], src: `ref` };
  if (i2.gem && le(i2.id)) return { ngoc: O(i2.gem.grade), src: `ref` };
  let l2 = i2.kind === `gear` ? void 0 : ne(i2.id);
  return l2 ? { ngoc: Math.max(1, Math.round(l2)), src: `tbc` } : { ngoc: Pe(o2, r2), src: `shop` };
}
var Le = 0.5, k = (e2) => e2 && e2.n >= 3 ? Math.ceil(e2.unit * Le) : 0, A = (e2, t2) => (t2 === `td` ? Math.ceil : Math.floor)(e2 * w), Re = (e2, t2) => e2 - A(e2, t2);
function ze(e2, t2, n2) {
  let r2 = k(n2(j(e2)));
  return t2 === `ltt` ? k(n2(j(e2, `ltt`))) : t2 === `td` ? Math.max(k(n2(j(e2, `td`))), r2 ? D(r2) : 0) : r2;
}
var Be = 2592e6, Ve = 31536e6, He = [`new`, `price`, `priceDesc`], j = (e2, t2) => `${e2.id}|${e2.q ?? 0}${t2 === `td` || t2 === `ltt` ? `|${t2}` : ``}`, Ue = 6048e5;
function We(e2) {
  let t2 = [...e2].sort((e3, t3) => e3 - t3), n2 = t2.length >> 1;
  return t2.length % 2 ? t2[n2] : Math.round((t2[n2 - 1] + t2[n2]) / 2);
}
var M = (e2) => e2.replace(/[\u0000-\u001f\u007f]/g, ``).normalize(`NFD`).replace(/\p{M}/gu, ``).replace(/đ/g, `d`).replace(/Đ/g, `d`).toLowerCase().trim(), Ge = 3500;
function Ke(e2, t2, r2 = () => true) {
  let i2 = M(e2), a2 = [], o2 = 0;
  for (let e3 in n) if (ue(e3) && r2(e3) && M(t2(e3)).includes(i2)) {
    if (a2.length >= 500 || (o2 += e3.length + 2) > 3500) break;
    a2.push(e3);
  }
  return a2;
}
var qe = (e2, t2) => !e2 || e2 === t2, Je = [`loot`, `party`, `boss`, `event`, `social`], Ye = { "msg.first.announce": 3, "msg.legend.announce": 3, "msg.ml.tien": 3, "msg.race.settled": 3, "msg.kd.fxSkinAnnounce": 3, "msg.cultivation.breakthroughCongrats": 2, "msg.pet.aptAnnounce": 2, "msg.pet.starAnnounce": 2, "msg.pet.evoAnnounce": 2, "msg.loot.announceRare": 2, "msg.treasure.jackpot": 2, "msg.ml.red": 2, "msg.partner.wedJade": 2, "msg.war.weekChamp": 2, "msg.forge.ascendAnnounce": 2, "msg.bu.open": 3, "msg.seal.open": 2 }, Xe = (e2, t2) => !t2 || e2 >= 10 ? 3 : 2;
function Ze(e2, t2) {
  let n2 = u[e2]?.spawns.find((e3) => e3.monster === t2);
  return n2 ? { map: e2, x: Math.round(n2.x + n2.w / 2), y: Math.round(n2.y + n2.h / 2) } : null;
}
var Qe = (e2) => `${u[e2.map]?.name ?? e2.map} (${e2.x}, ${e2.y})`, $e = [`game_session_start`, `game_engagement`, `screen_view`, `loading_start`, `loading_complete`, `perf_fps_low`, `network_disconnect`, `client_error`, `role_create_step`, `tutorial_step`, `tutorial_complete`, `auto_combat_toggle`, `leaderboard_view`, `shop_view`, `iap_click`, `payment_step`, `popup_action`, `race_open`, `race_action`, `map_load`, `grow_open`, `grow_go`], et = `account_bind.role_create_success.level_up.quest_accept.quest_complete.combat_start.boss_retry.breakthrough_attempt.afk_reward_claim.upgrade_feature.daily_milestone_claim.activity_join.activity_finish.build_change.talent_change.guild_join.guild_checkin.guild_donate.pvp_match_start.pvp_match_end.leaderboard_rank_change.open_world_pk.revenge_trigger.currency_change.shop_buy.gacha_draw.market_trade.payment_result.pack_claim.live_event_action.welfare_claim.giftcode_redeem.player_death.player_revive.vip_level_up.map_enter.feature_unlock.party_change.relation_change.guild_leave.item_change.skill_first_use`.split(`.`), tt = (e2) => +!!e2;
function nt(e2, t2, n2) {
  let i2 = ie[te[e2]];
  if (!i2) return;
  let a2 = p(i2, t2);
  if (!a2.live) return;
  let o2 = n2?.ev?.[i2.id], s2 = o2?.r === a2.from ? o2 : void 0, c2 = r(t2), l2 = s2?.order, u2 = l2?.day === c2 ? l2 : void 0, d2 = u2?.used ?? 0;
  return { event: i2, state: u2, score: s2?.n ?? 0, left: 3 - d2, order: { round: a2.from, day: c2, used: d2 } };
}
function rt(e2, t2, n2, r2, i2) {
  if (t2 < 9) return `realm`;
  if (e2 !== `smith`) {
    if (n2 < 10) return `mastery`;
    if (ee({ welfare: r2 }, i2) < 20) return `activity`;
  }
}
function it(e2, t2, n2) {
  let r2 = !!e2?.last && e2.last !== n2 && !e2.advanced, i2 = { day: t2.day, used: t2.used + 1, last: n2 };
  return (r2 || e2?.advanced) && (i2.advanced = true), { points: r2 ? 2 : 1, next: i2 };
}
var at = (e2) => e2.open && !d(e2.id) ? e2.open.from > 1 ? `pv` : `kt` : e2.cycle ? `cycle` : e2.weekly ? `week` : `cal`, N = (e2) => e2.count === `spend` || e2.count === `festSpend` || e2.count === `evChest`;
function ot(e2, t2, n2, r2) {
  return !t2 || (e2.weekly || f(e2.id)) && t2.r !== p(e2, r2).from ? 0 : Math.max(0, Math.floor((t2.n ?? 0) - (n2?.[ae(e2.id, t2.r ?? 0)] ?? 0)));
}
var P = (e2, t2) => (e2.rank?.top ?? []).map((e3) => t2[e3.upTo - 1] ?? null), F = (e2, t2) => t2 ? (e2.rank?.top ?? []).findIndex((e3) => t2 <= e3.upTo) : -1, I = (e2) => {
  if (e2 < 100) return e2;
  let t2 = 10 ** (Math.floor(Math.log10(e2)) - 1);
  return Math.floor(e2 / t2) * t2;
};
function L(e2, t2, n2, r2, i2 = N(e2)) {
  let a2 = e2.rank?.top ?? [], o2 = e2.rank?.min ?? 0, s2 = F(e2, n2), c2 = s2 < 0 ? a2.length - 1 : s2 - 1;
  if (c2 < 0 || !a2[c2]) return;
  let l2 = a2[c2].upTo, u2 = t2[c2];
  if (i2 && l2 <= 3) return;
  let d2 = Math.max(1, Math.max(o2 - r2, u2 == null ? 0 : u2 - r2 + +!f(e2.id)));
  return [l2, i2 ? I(d2) : d2];
}
function st(e2, t2, n2, r2, i2) {
  let a2 = t2.findIndex((e3) => e3.aid === n2), o2 = a2 >= 0 ? t2[a2].value : r2, s2 = f(e2.id), c2 = s2 ? t2.findIndex((e3) => e3.value === o2) : -1, l2 = i2 ?? (c2 >= 0 ? c2 + 1 : a2 >= 0 ? a2 + 1 : void 0), u2 = L(e2, P(e2, t2.map((e3) => e3.value)), l2, o2), d2 = l2 === 1 && t2[1] && !N(e2) && (!s2 || t2[1].value !== o2) ? o2 - t2[1].value : void 0;
  return { ev: e2.id, ...l2 ? { pos: l2 } : {}, v: o2, ...u2 ? { nx: u2 } : {}, ...d2 === void 0 ? {} : { lead: d2 } };
}
var R = (e2) => !!e2?.nx && e2.nx[1] <= 0.2 * (e2.v + e2.nx[1]);
function ct(e2, t2, n2) {
  let r2 = e2.filter((e3) => p(e3, n2).live), i2 = (e3) => t2[e3.id], a2 = r2.filter((e3) => R(i2(e3)) && (!N(e3) || !!i2(e3)?.pos)), o2 = (e3) => i2(e3).nx[1] / (i2(e3).v + i2(e3).nx[1]), s2 = a2.filter((e3) => p(e3, n2).to - n2 <= 72e5).sort((e3, t3) => p(e3, n2).to - p(t3, n2).to);
  if (s2[0]) return s2[0].id;
  let c2 = [...a2].sort((e3, t3) => o2(e3) - o2(t3));
  if (c2[0]) return c2[0].id;
  let l2 = r2.filter((e3) => e3.count && !N(e3)), u2 = l2.find((e3) => i2(e3)?.pos);
  return u2 ? u2.id : l2.filter((e3) => (i2(e3)?.v ?? 0) > 0).sort((e3, t3) => i2(t3).v / (t3.rank?.min || 1) - i2(e3).v / (e3.rank?.min || 1))[0]?.id ?? e2[0]?.id;
}
var lt = /[\u0000-\u0008\u000e-\u001f\u007f­͏ᅟᅠ᠎​-‏‪-‮⁠-⁤⁦-⁩ㅤ﻿ﾠ]/g, ut = /\P{M}[\p{M}ﾞﾟ]*|[\p{M}ﾞﾟ]+/gu, dt = /[̀-ͯ᪰-᫿᷀-᷿⃐-⃿︠-︯]/g, ft = /[̀-̛̣̃̆̉]/, pt = { а: `a`, в: `b`, е: `e`, о: `o`, р: `p`, с: `c`, у: `y`, х: `x`, к: `k`, м: `m`, н: `h`, т: `t`, і: `i`, ј: `j`, ѕ: `s`, "ԁ": `d`, һ: `h`, ɡ: `g`, α: `a`, β: `b`, ε: `e`, η: `n`, ι: `i`, κ: `k`, μ: `u`, ν: `v`, ο: `o`, ρ: `p`, τ: `t`, υ: `u`, χ: `x`, ω: `w`, ς: `s`, ƒ: `f`, ſ: `s`, ı: `i`, ł: `l`, ø: `o`, ð: `d`, ɑ: `a`, ß: `ss`, "ᴀ": `a`, ʙ: `b`, "ᴄ": `c`, "ᴅ": `d`, "ᴇ": `e`, "ꜰ": `f`, ɢ: `g`, ʜ: `h`, ɪ: `i`, "ᴊ": `j`, "ᴋ": `k`, ʟ: `l`, "ᴍ": `m`, ɴ: `n`, "ᴏ": `o`, "ᴘ": `p`, ʀ: `r`, "ꜱ": `s`, "ᴛ": `t`, "ᴜ": `u`, "ᴠ": `v`, "ᴡ": `w`, ʏ: `y`, "ᴢ": `z` }, mt = { 0: `o`, 1: `i`, 3: `e`, 4: `a`, 5: `s`, "@": `a`, $: `s` }, ht = /(^|[^\p{L}\p{N}\p{M}])((?:\p{L}[^\p{L}\p{N}\p{M}]+)+\p{L})(?![\p{L}\p{N}\p{M}])/gu, gt = /[^\p{L}\p{N}\p{M}]/u, z = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}ー゙゚]/u, B = /\p{Script=Hangul}/u, V = /[가-힣]/, _t = `[^\\p{L}\\p{N}\\p{M}]?`, vt = `(?![\\p{L}\\p{N}])`, H = (e2) => e2.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`), U = /* @__PURE__ */ new Map();
function yt(e2) {
  let t2 = U.get(e2);
  if (t2 !== void 0) return t2;
  t2 = ``;
  let n2 = e2.replace(lt, ``).normalize(`NFKC`).toLowerCase().normalize(`NFD`).replace(/(\P{M}?)(\p{M}+)/gu, (e3, t3, n3) => t3 + n3.replace(dt, (e4) => /[aeiouy]/.test(t3) && ft.test(e4) ? e4 : ``));
  for (let e3 of n2.normalize(`NFC`)) {
    let n3 = e3.codePointAt(0);
    t2 += n3 >= 12353 && n3 <= 12438 ? String.fromCodePoint(n3 + 96) : pt[e3] ?? e3;
  }
  return e2.length <= 8 && (U.size > 2e4 && U.clear(), U.set(e2, t2)), t2;
}
function W(e2, t2) {
  let n2 = { s: ``, a: [], b: [] };
  for (let r2 = 0; r2 < e2.s.length; ) {
    let i2 = String.fromCodePoint(e2.s.codePointAt(r2)), a2 = t2(i2, r2);
    if (a2 && (!/^\s$/.test(a2) || n2.s && !n2.s.endsWith(` `))) {
      let t3 = /^\s$/.test(a2) ? ` ` : a2;
      n2.s += t3;
      for (let a3 = 0; a3 < t3.length; a3++) n2.a.push(e2.a[r2]), n2.b.push(e2.b[r2 + i2.length - 1]);
    }
    r2 += i2.length;
  }
  return n2.s.endsWith(` `) && (n2.s = n2.s.slice(0, -1), n2.a.pop(), n2.b.pop()), n2;
}
function G(e2, t2 = true) {
  let n2 = { s: ``, a: [], b: [] };
  for (let t3 of e2.matchAll(ut)) {
    let e3 = yt(t3[0]), r3 = t3.index;
    for (let i2 = 0; i2 < e3.length; i2++) n2.a.push(r3), n2.b.push(r3 + t3[0].length);
    n2.s += e3;
  }
  n2.s = n2.s.replace(/[013457@$]/g, (e3) => mt[e3]), t2 && (n2.s = n2.s.replace(/(\p{L})[!|](?=\p{L})/gu, `$1i`));
  let r2 = /* @__PURE__ */ new Set();
  for (let e3 of n2.s.matchAll(ht)) for (let t3 = e3.index + e3[1].length, i2 = t3 + e3[2].length; t3 < i2; ) {
    let e4 = String.fromCodePoint(n2.s.codePointAt(t3));
    if (gt.test(e4) && !(/\s/.test(e4) && V.test(n2.s[t3 - 1]))) for (let n3 = 0; n3 < e4.length; n3++) r2.add(t3 + n3);
    t3 += e4.length;
  }
  return W(n2, (e3, t3) => r2.has(t3) ? `` : e3);
}
var bt = /* @__PURE__ */ new Map(), xt = (e2) => {
  if (e2 < `À`) return e2;
  let t2 = bt.get(e2);
  if (t2 === void 0) {
    if (!/\p{Script=Latin}/u.test(e2)) return e2;
    t2 = e2.normalize(`NFD`).replace(/[\u0300-\u036f]/g, ``), bt.set(e2, t2);
  }
  return t2;
};
function K(e2) {
  return [e2, W(e2, (e3) => z.test(e3) ? e3 : ``), W(e2, (t2, n2) => V.test(t2) || t2 === ` ` || B.test(t2) && !(V.test(e2.s[n2 - 1] ?? ``) && V.test(e2.s[n2 + 1] ?? ``)) ? t2 : ``), W(e2, xt)];
}
var St = (e2) => (e2.match(/(.)\1*/gsu) ?? []).map((e3) => {
  let t2 = [...e3];
  return H(t2[0]) + (t2.length > 1 ? `{${t2.length},}` : `+`);
}).join(``), Ct = /* @__PURE__ */ new WeakMap();
function wt(e2) {
  let t2 = Ct.get(e2);
  return t2 || (t2 = [`vulgar`, `politic`].flatMap((t3) => {
    let n2 = [[], [], [], [], [], []];
    for (let r2 of e2[t3] ?? []) {
      let e3 = r2.length > 1 && r2.startsWith(`*`), t4 = r2.endsWith(`*`), i2 = G(r2.slice(+!!e3, t4 ? -1 : void 0));
      if (!/\p{L}/u.test(i2.s)) continue;
      let [, a2, o2] = K(i2);
      if (B.test(i2.s)) {
        n2[2].push([i2.s.length, H(o2.s)]);
        continue;
      }
      if (z.test(i2.s)) {
        n2[1].push([i2.s.length, H(a2.s)]);
        continue;
      }
      let s2 = t4 ? `` : vt;
      n2[e3 ? 4 : 0].push([i2.s.length, i2.s.split(` `).map((e4) => e4.split(`~`).map(St).join(_t)).join(_t) + s2]), /^[a-z~]+$/.test(i2.s) && n2[e3 ? 5 : 3].push([i2.s.length, St(i2.s.replace(/~/g, ``)) + s2]);
    }
    return n2.flatMap((e3, n3) => e3.length ? [{ kind: t3, view: n3 === 4 ? 0 : n3 === 5 ? 3 : n3, re: RegExp(`${n3 === 0 || n3 === 3 ? `(?:^|[^\\p{L}\\p{N}])` : ``}(${e3.sort((e4, t4) => t4[0] - e4[0]).map((e4) => e4[1]).join(`|`)})`, `gu`) }] : []);
  }), Ct.set(e2, t2), t2);
}
var q;
function Tt(e2) {
  return q ??= [0, 1, 2, 3].map((e3) => {
    let t2 = [...new Set(g.map((t3) => K(G(t3))[e3].s).filter((e4) => /\p{L}/u.test(e4)))].sort((e4, t3) => t3.length - e4.length);
    return t2.length ? new RegExp(t2.map((t3) => H(t3) + (e3 === 0 || e3 === 3 ? vt : ``)).join(`|`), `gu`) : null;
  }), e2.map((e3, t2) => q[t2] ? { ...e3, s: e3.s.replace(q[t2], (e4) => `|`.repeat(e4.length)) } : e3);
}
function Et(e2, t2, n2) {
  let r2 = [], i2 = [[e2, true]];
  /\p{L}[!|]\p{L}/u.test(e2) && i2.push([e2, false]), /\d/.test(e2) && i2.push([e2.replace(/\d/g, ` `), true]);
  for (let [e3, a2] of i2) {
    let i3 = Tt(K(G(e3, a2)));
    for (let e4 of t2 ? [h, t2] : [h]) for (let t3 of wt(e4)) {
      let e5 = i3[t3.view];
      t3.re.lastIndex = 0;
      for (let i4 = t3.re.exec(e5.s); i4; i4 = t3.re.exec(e5.s)) {
        let a3 = i4.index + i4[0].length;
        if (r2.push({ kind: t3.kind, word: i4[1], a: e5.a[a3 - i4[1].length], b: e5.b[a3 - 1] }), !n2) return r2;
      }
    }
  }
  return r2;
}
function J(e2, t2) {
  let n2 = Et(e2, t2, false)[0];
  return n2 ? { kind: n2.kind, word: n2.word } : null;
}
var Dt = (e2, t2) => J(e2.replace(/(\p{Ll})(\p{Lu})/gu, `$1 $2`), t2) ?? (/[\uac00-\ud7a3]\s+[\uac00-\ud7a3]/.test(e2) ? J(e2.replace(/([\uac00-\ud7a3])\s+(?=[\uac00-\ud7a3])/g, `$1`), t2) : null);
function Ot(e2, t2) {
  let n2 = ``, r2 = 0;
  for (let i2 of Et(e2, t2, true).sort((e3, t3) => e3.a - t3.a)) i2.a >= r2 ? (n2 += `${e2.slice(r2, i2.a)}***`, r2 = i2.b) : i2.b > r2 && (r2 = i2.b);
  return n2 + e2.slice(r2);
}
function kt(e2) {
  if (!e2 || typeof e2 != `object` || Array.isArray(e2)) return [`Danh sách từ chặn phải có hai nhóm: tục (vulgar) và chính trị (politic)`];
  let t2 = [];
  for (let [n2, r2] of Object.entries(e2)) {
    if (n2 !== `vulgar` && n2 !== `politic`) {
      t2.push(`Nhóm lạ "${n2}" — chỉ vulgar / politic`);
      continue;
    }
    if (!Array.isArray(r2) || r2.length > 500) {
      t2.push(`${n2}: tối đa 500 từ`);
      continue;
    }
    r2.forEach((e3, r3) => {
      typeof e3 != `string` || e3.length > 40 || !/\p{L}/u.test(e3.replace(/[*~]/g, ``)) || !/\p{L}/u.test(G(e3.replace(/[*~]/g, ``)).s) ? t2.push(`${n2} dòng ${r3 + 1}: từ 1–40 ký tự, có ít nhất một chữ`) : /\p{Script=Latin}/u.test(e3) && (z.test(e3) || B.test(e3)) ? t2.push(`${n2} dòng ${r3 + 1}: không trộn chữ Latinh với chữ Hán / Nhật / Thái / Hàn trong một từ`) : e3.startsWith(`*`) && [...G(e3.replace(/[*~]/g, ``)).s.replace(/\s/g, ``)].length < 3 ? t2.push(`${n2} dòng ${r3 + 1}: từ có * đầu cần ít nhất 3 chữ`) : [...G(e3.replace(/[*~]/g, ``)).s.replace(/\s/g, ``)].length < 2 && !/[\p{Script=Han}\uac00-\ud7a3]/u.test(e3) ? t2.push(`${n2} dòng ${r3 + 1}: từ một chữ chỉ nhận chữ Hán / âm tiết Hàn`) : G(e3.replace(/\*/g, ``)).s.split(/[ ~]/).filter((e4) => /^(.)\1*$/u.test(e4)).length >= 2 && t2.push(`${n2} dòng ${r3 + 1}: quá nhiều phần chỉ một chữ lặp`);
    });
  }
  return t2;
}
var At = `kimLoa`, jt = 1e4, Mt = 6e4, Nt = 3e4;
function Pt(e2, t2) {
  let n2 = e2.replace(/[\u0000-\u001f\u007f\u00ad\u034f\u115f\u1160\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\u3164\ufeff\uffa0]/g, ``).replace(/\s+/g, ` `).trim();
  if (!n2) return { err: `empty` };
  if ([...n2].length > 60) return { err: `long` };
  if (/https?:|www\.|\.(com|net|vn|io|gg|me|xyz|top)\b/i.test(n2)) return { err: `link` };
  if (/\b(zalo|za1o|fb|facebook|face|tele|telegram|tiktok|discord)\b/i.test(n2) || /\d[\d\s.\-]{6,}\d/.test(n2)) return { err: `contact` };
  let r2 = J(n2, t2);
  return r2 ? { err: r2.kind, word: r2.word } : { text: n2 };
}
function Ft(e2, t2) {
  return re(e2) < 1 ? `vip` : t2 < 1 ? `item` : null;
}
var It = 1500, Lt = /[ăâđêôơưĂÂĐÊÔƠƯàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
function Rt(e2) {
  return /[฀-๿]/.test(e2) ? `th` : /[가-힯ᄀ-ᇿ]/.test(e2) ? `ko` : /[぀-ヿ]/.test(e2) ? `ja` : /[一-鿿]/.test(e2) ? `zh` : Lt.test(e2) ? `vi` : /[a-z]{2,}/i.test(e2) ? `latin` : null;
}
var zt = { en: new Set(`the you your any anyone is are who what where when why how need sell selling buy want pls please help thanks thank lol join me my can team wtb wts and with this that im dont`.split(` `)), id: new Set(`yang ada mau siapa gak nggak bisa aku kamu dong sih ayo kak bang jual beli tolong dan ini itu sama lagi udah`.split(` `)), vi: new Set(`khong ko di ai nhe voi roi duoc minh ban choi cho la co thi nay dau gi oi a em anh chi vao`.split(` `)) };
function Bt(e2) {
  let t2 = e2.toLowerCase().match(/[a-z]+/g) ?? [], n2 = null, r2 = 0, i2 = false;
  for (let e3 of [`en`, `id`, `vi`]) {
    let a2 = t2.filter((t3) => zt[e3].has(t3)).length;
    a2 > r2 ? (n2 = e3, r2 = a2, i2 = false) : a2 === r2 && a2 > 0 && (i2 = true);
  }
  return i2 ? null : n2;
}
var Vt = { vi: `vi`, en: null, id: null, th: `th`, ko: `ko`, ja: `ja`, "zh-Hans": `zh`, "zh-Hant": `zh` };
function Ht(e2, t2) {
  let n2 = Rt(e2);
  if (!n2) return false;
  if (n2 !== `latin`) return n2 !== Vt[t2];
  let r2 = Bt(e2);
  return r2 ? r2 !== (t2 === `en` || t2 === `id` || t2 === `vi` ? t2 : ``) : t2 !== `vi` && t2 !== `en` && t2 !== `id`;
}
var Y = [`move`, `quest`, `fight`, `auto`, `bag`], X = (1 << Y.length) - 1, Ut = (e2) => 1 << Y.indexOf(e2), Z = [`tp`, `tuTam`, `attr`, `skill`, `tamPhap`, `linhCan`, `congPhap`, `bt`, `gear`, `attrAction`, `skillAction`, `tamPhapAction`, `linhCanAction`, `congPhapAction`, `questSkillAction`], Wt = (e2) => 1 << 16 + Z.indexOf(e2), Gt = Z.reduce((e2, t2) => e2 | Wt(t2), X), Kt = `ltExchange`, qt = [{ mult: 110, weight: 70 }, { mult: 120, weight: 27 }, { mult: 150, weight: 2 }, { mult: 200, weight: 1 }], Jt = () => c.doiLt10k.price, Yt = (e2) => a(c.doiLt10k, e2).linhThach, Xt = (t2) => 10 + Math.min(e.length - 1, Math.max(0, Number.isFinite(t2) ? Math.trunc(t2) : 0));
function Zt(e2, t2) {
  let n2 = t2();
  if (!(n2 >= 0 && n2 < 1)) throw RangeError(`RNG phải trong [0, 1)`);
  let r2 = Yt(e2), i2 = 0;
  for (let { mult: e3, weight: t3 } of qt) if (i2 += t3, n2 * 100 < i2) return { base: r2, mult: e3, total: r2 * e3 / 100 };
  throw RangeError(`Tổng xác suất đổi Linh Thạch không đủ 100%`);
}
var Qt = (e2, t2) => (e2.type === `ultimate` ? [3, 8] : [5, 15])[t2] ?? 1 / 0, $t = (e2, t2) => (e2.traits ?? []).filter((n2, r2) => t2 >= Qt(e2, r2)), Q = (e2, t2) => e2 === void 0 ? e2 : e2 * t2, $ = { pct: 0.08, cdMs: 8e3, ms: 5e3 };
function en(e2, t2) {
  if (!t2.length) return e2;
  let n2 = { ...e2, shape: { ...e2.shape }, zone: e2.zone && { ...e2.zone }, summon: e2.summon && { ...e2.summon }, raise: e2.raise && { ...e2.raise }, burst: e2.burst && { ...e2.burst }, leap: e2.leap && { ...e2.leap }, bounce: e2.bounce && { ...e2.bounce }, effects: e2.effects?.map((e3) => ({ ...e3 })) };
  for (let r2 of t2) if (r2 === `cuong`) {
    n2.power = Q(n2.power, 1.2), n2.heal = Q(n2.heal, 1.2), n2.summon && (n2.summon.power = Q(n2.summon.power, 1.2)), n2.raise && (n2.raise.power *= 1.2), n2.leap && (n2.leap.power *= 1.2), n2.zone && (n2.zone.power *= 1.2, n2.zone.heal && (n2.zone.heal *= 1.2));
    for (let e3 of n2.effects ?? []) e3.shieldPct && (e3.shieldPct *= 1.2);
  } else if (r2 === `toc`) n2.cooldownMs = Math.round(n2.cooldownMs * 0.85);
  else if (r2 === `quang`) {
    let e3 = n2.shape;
    e3.kind === `circle` ? e3.radius *= 1.3 : (e3.kind === `line` || e3.kind === `cone`) && (e3.length *= 1.3), n2.needTarget && (n2.range *= 1.2), n2.zone && (n2.zone.radius *= 1.3), n2.meteors &&= { ...n2.meteors, radius: n2.meteors.radius * 1.3 }, n2.dash && (n2.dash *= 1.3), n2.burst && (n2.burst.r *= 1.3), n2.bounce && (n2.bounce.r *= 1.3);
  } else if (r2 === `lien`) {
    let e3 = n2.hits ?? 1;
    n2.bounce ? n2.bounce.n += 1 : n2.meteors ? n2.meteors = { ...n2.meteors, count: Math.ceil(n2.meteors.count * 1.3) } : n2.power && (n2.power = n2.power * (e3 + 1 / 3) / (e3 + 1), n2.hits = e3 + 1, n2.hitDelayMs = n2.hitDelayMs || 260);
  } else if (r2 === `an`) n2.imbue = true;
  else if (r2 === `hap`) n2.lifesteal = (n2.lifesteal ?? 0) + 0.1;
  else if (r2 === `bao`) n2.critBonus = (n2.critBonus ?? 0) + 0.2;
  else if (r2 === `tru`) n2.execute = n2.execute ? { ...n2.execute, mult: n2.execute.mult + 0.5 } : { below: 0.3, mult: 1.5 };
  else if (r2 === `ho`) n2.effects = [...n2.effects ?? [], { id: `shield`, to: `self`, durationMs: $.ms, shieldPct: $.pct * Math.min(1, e2.cooldownMs / $.cdMs) }];
  else if (r2 === `tri`) for (let e3 of n2.effects ?? []) e3.to === `target` && (l.includes(e3.id) || e3.id === `slow` || e3.id === `hanKhi`) && (e3.durationMs = Math.round(e3.durationMs * 1.4));
  else if (r2 === `truong`) {
    for (let e3 of n2.effects ?? []) e3.to !== `target` && (e3.durationMs = Math.round(e3.durationMs * 1.4));
    n2.zone && (n2.zone.durationMs = Math.round(n2.zone.durationMs * 1.4)), n2.summon?.durationMs && (n2.summon.durationMs = Math.round(n2.summon.durationMs * 1.4)), n2.raise && (n2.raise.durationMs = Math.round(n2.raise.durationMs * 1.4));
  }
  return n2;
}
export { Ve as $, J as A, qe as At, F as B, g as Bt, Mt as C, D as Ct, kt as D, j as Dt, Pt as E, We as Et, N as F, _ as Ft, et as G, it as H, st as I, he as It, Ye as J, tt as K, R as L, me as Lt, ot as M, Ce as Mt, P as N, y as Nt, Ot as O, M as Ot, at as P, v as Pt, Me as Q, L as R, ge as Rt, At as S, Fe as St, Ft as T, De as Tt, nt as U, rt as V, h as Vt, $e as W, Xe as X, Ze as Y, Qe as Z, It as _, Ke as _t, Kt as a, ke as at, Rt as b, Ie as bt, Xt as c, Ue as ct, X as d, w as dt, Be as et, Z as f, we as ft, Ut as g, k as gt, Wt as h, Pe as ht, Qt as i, E as it, I as j, Se as jt, Dt as k, Oe as kt, Jt as l, Ge as lt, Y as m, O as mt, $t as n, Te as nt, qt as o, Ee as ot, Gt as p, Ne as pt, Je as q, en as r, Ae as rt, Yt as s, T as st, $ as t, Le as tt, Zt as u, He as ut, Ht as v, je as vt, jt as w, ze as wt, Nt as x, A as xt, Bt as y, Re as yt, ct as z, pe as zt };
