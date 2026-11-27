// Thiên Kiếp Lục — src/game/data/mentor.kd.js
import { _n as e, an as t, bn as n } from "./maps.kd.js";
import { o as r } from "../ui/builders.kd.js";
var i = t(2, 1) - 1, a = t(2, 1), o = 864e5, s = 0.1, c = [{ level: t(2, 1), pupil: { khoa: 30, items: [{ id: `tuLinhDan`, qty: 2 }, { id: `cuongHoaThach`, qty: 30 }] }, master: { khoa: 20, items: [{ id: `cuongHoaThach`, qty: 20 }, { id: `suDuc`, qty: 20 }] } }, { level: t(2, 5), pupil: { khoa: 40, items: [{ id: `taiTaoTinh`, qty: 30 }] }, master: { khoa: 30, items: [{ id: `taiTaoTinh`, qty: 20 }, { id: `suDuc`, qty: 30 }] } }, { level: t(3, 1), graduate: true, pupil: { khoa: 60, items: [{ id: `tuLinhDan`, qty: 3 }, { id: `cuongHoaThach`, qty: 50 }] }, master: { khoa: 60, items: [{ id: `chieuTaiDan`, qty: 2 }, { id: `suDuc`, qty: 60 }] } }], l = (t2) => n(e(t2.level));
function u(t2) {
  if (t2.pairBusy) return { k: `msg.mentor.pairBusy` };
  if (t2.pupilLevel < 10 || t2.pupilLevel > i) return { k: `msg.mentor.pupilRange`, p: { from: r(e(10)), to: r(e(i)) } };
  if (t2.masterLevel < a) return { k: `msg.mentor.masterMin`, p: { realm: r(e(a)) } };
  if (t2.masterLevel - t2.pupilLevel < 9) return { k: `msg.mentor.gap`, p: { n: 1 } };
  if (t2.pupilHasMaster) return { k: `msg.mentor.hasMaster`, p: { name: t2.pupilName } };
  if (t2.masterHasMaster) return { k: `msg.mentor.stillLearning`, p: { name: t2.masterName } };
  if (t2.pupils >= 3) return { k: `msg.mentor.full`, p: { name: t2.masterName, n: 3 } };
  for (let [e2, n2] of [[t2.masterCd, t2.masterName], [t2.pupilCd, t2.pupilName]]) if (e2 && e2 > t2.now) return { k: `msg.mentor.cooldown`, p: { name: n2, h: Math.ceil((e2 - t2.now) / 36e5) } };
  return null;
}
var d = `suDuc`;
export { s as a, u as c, o as i, c as n, d as o, i as r, l as s, a as t };
