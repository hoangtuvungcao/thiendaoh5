// Thiên Kiếp Lục — src/game/core/types.kd.js
var e = 15e3, t = 98304, n = 2592e5, r = 12e4, i = [`audio/mp4;codecs=mp4a.40.2`, `audio/mp4`, `audio/webm;codecs=opus`, `audio/webm`, `audio/ogg;codecs=opus`], a = (e2) => /^audio\/(mp4|webm|ogg|aac|mpeg)$/.test(e2.split(`;`)[0].trim()), o = { whisper: true, party: true, guild: true, map: false, sect: false, world: false }, s = [`vi`, `en`, `zh-Hans`, `zh-Hant`, `ja`, `ko`, `th`, `id`], c = { vi: `Tiếng Việt`, en: `English`, "zh-Hans": `简体中文`, "zh-Hant": `繁體中文`, ja: `日本語`, ko: `한국어`, th: `ไทย`, id: `Bahasa Indonesia` }, l = (e2) => typeof e2 == `string` && s.includes(e2);
function u(e2, t2 = s) {
  try {
    let n2 = new Intl.Locale(e2 ?? ``).maximize(), r2 = n2.language === `zh` ? `zh-${n2.script}` : n2.language;
    return t2.includes(r2) ? r2 : `en`;
  } catch {
    return `en`;
  }
}
var d = { VN: `vi`, CN: `zh-Hans`, TW: `zh-Hant`, HK: `zh-Hant`, MO: `zh-Hant`, JP: `ja`, KR: `ko`, TH: `th`, ID: `id` };
function f(e2) {
  return d[(e2 ?? ``).trim().toUpperCase()] ?? null;
}
var p = `item.monster.skill.effect.sect.map.npc.quest.set.unique.vault.element.origin.event.title.realm.pet.petApt.petSkill.guildArt.guildRank.lfgGoal.allyKind.gvBuilding.giaCu.gvTheme.stage.meridian.kmPoint.kmTalent.phapTuong.ltTrong.canh.rarity.weekday.vuc.variant.rootTalent.petSkin.matTich.ltTc.territory.siege.kyDuyen.first.contest.cos.sword.avatar.gvTier.petEvo.tvTier.thQ.artskill.faction.shop.liveops.say.cf`.split(`.`), m = (e2) => ({ $num: e2 }), h = (e2) => typeof e2 == `object` && !!e2 && Array.isArray(e2.$list), g = (e2) => typeof e2 == `object` && !!e2 && `$` in e2 && !(`$num` in e2) && !(`k` in e2), _ = (e2) => typeof e2 == `object` && !!e2 && `$num` in e2, v = (e2) => typeof e2 == `object` && !!e2 && typeof e2.k == `string`;
export { i as _, m as a, h as c, f as d, u as f, e as g, t as h, p as i, l, n as m, s as n, _ as o, o as p, c as r, v as s, d as t, g as u, r as v, a as y };
