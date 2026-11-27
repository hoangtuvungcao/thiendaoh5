// Thiên Kiếp Lục — src/game/ui/flag.js
var e = `pf.target.hotbar.cast.better.minimap.side.chat.auto.menu.stick.live.alert.rank.quiz.results.notices.reward.dialogue.invites.playerMenu.overlays.chatSheet.changelog.eventPopup.gv.proclaim.gamotaNudge.gamotaLink.offer.artDownload.saver.guide.btPill.firstPay`.split(`.`), t = typeof location < `u` ? new URLSearchParams(location.search) : null, n = typeof location < `u`, r = (e2) => {
  let n2 = t?.get(e2);
  return n2 === `all` ? null : n2 ? n2.split(`,`) : [];
}, i = r(`blocks`), a = r(`wins`), o = r(`screens`), s = (t2) => n && (i === null || e.includes(t2) || i.includes(t2)), c = `mail.settings.character.inspect.avatar.inventory.skills.friends.guild.rank.market.treasure.topup.quests.map.kyDuyen.welfare.activity.events.tuLuyen.bosses.arena.thiDau.giaVien.npc.guildEvents.menhLuan.thuCu.sword.companion.race.codex.tinhVuc.jade.trade`.split(`.`), l = (e2) => n && (a === null || c.includes(e2) || a.includes(e2)), u = [`boot`, `login`, `create`, `crash`], d = (e2) => n && (o === null || u.includes(e2) || o.includes(e2));
export { l as i, s as n, d as r, n as t };
