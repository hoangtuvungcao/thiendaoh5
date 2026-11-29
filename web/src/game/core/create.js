// Thiên Kiếp Lục — src/game/core/create.js
const __vite__mapDeps = () => [];
import { r as e } from "./rolldownRuntime.js";
import { $ as t, V as n, at as r, rt as i, tt as a } from "./client.js";
import { Ct as o, Tt as s, cn as c, tn as l, wt as u } from "../data/nguyenThan.js";
import { Bh as d, Qs as f, da as p, fa as m, pa as h } from "../data/maps.js";
import { Xo as g, Yo as _ } from "../data/tongVan.js";
import { wi as v } from "../data/tinhVuc.js";
import { jn as y, kn as b } from "../data/companion.v2.js";
import { K as x } from "../data/traits.js";
import { o as ee, v as S } from "../network/track.js";
import { a as te, n as C, o as w } from "../data/artIndex.js";
import { t as ne } from "./preloadHelper.v3.js";
import { S as re, _ as T, a as E, l as D, v as ie, y as O } from "./i18nTranslator.js";
import { n as ae, t as k } from "../network/api.js";
import { d as oe, m as se } from "./responsiveUiScaler.js";
import { a as ce, o as A } from "../engine/warmArt.js";
import { a as le } from "../screens/SectShowcaseLoginScene.js";
import { h as j } from "../engine/tex.js";
import { s as ue } from "../screens/gamota.js";
import { n as de } from "./worldEntryBoot.js";
import { t as M } from "./art.v2.js";
import { t as fe } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { n as N } from "../engine/motion.js";
import "../ui/copy.js";
import { S as pe, u as creationPixelRatio } from "./assets.js";
import { t as me } from "../engine/phaser.js";
import { $ as he, Q as P, a as ge, dt as _e, i as ve, n as F, nt as ye, r as I, rt as be } from "../ui/canvasFlexLayoutNode.js";
import { r as xe } from "../ui/parts.js";
import { r as Se } from "../engine/canvasFilter.js";
import { M as Ce } from "../ui/layout.js";
import { D as we, I as Te, M as Ee, P as De, S as L, _ as Oe, c as ke, g as Ae, m as je } from "../ui/pop.js";
import { a as Me, o as Ne, r as CreationScroll } from "../ui/scroll.js";
import { t as Pe } from "../ui/canvasButtonsAndInputs.js";
import { ft as Fe } from "../ui/window.js";
import { xi as Ie } from "../data/itemsAndEquipmentCatalog.js";
import { r as Le } from "../ui/itemAndSkillTooltipBuilder.js";
import "../ui/pct.js";
import { t as Re } from "../ui/backdrop.js";
import { t as ze } from "../engine/cast.js";
import { n as R, t as Be } from "../ui/parts.v4.js";
import { n as z } from "./pickGlow.js";
import { requestMobilePlayDisplay } from "./orientation.js";
import { entryTouchUnits, entryTouchFont } from "./entryScreenLayout.js";
const creationUnits = (root, pixels, current = 0) => ie.touch ? entryTouchUnits(pixels, root.k, creationPixelRatio, current) : current;
const creationFont = (root, pixels, current = 0) => ie.touch ? entryTouchFont(pixels, creationPixelRatio, current) : current;
var Ve = e(me(), 1), He = class {
  #e = i(`thuSinh`);
  get origin() {
    return n(this.#e);
  }
  set origin(e2) {
    a(this.#e, e2, true);
  }
  #t = i(null);
  get el() {
    return n(this.#t);
  }
  set el(e2) {
    a(this.#t, e2, true);
  }
  #n = r(() => this.el ? c(this.el) : null);
  get root() {
    return n(this.#n);
  }
  set root(e2) {
    a(this.#n, e2);
  }
  #r = i(`thaiHu`);
  get sect() {
    return n(this.#r);
  }
  set sect(e2) {
    a(this.#r, e2, true);
  }
  #i = i(null);
  get sectEl() {
    return n(this.#i);
  }
  set sectEl(e2) {
    a(this.#i, e2, true);
  }
  #a = i(t({ gender: `nam`, hair: 0, hairColor: 0, skin: 1 }));
  get appearance() {
    return n(this.#a);
  }
  set appearance(e2) {
    a(this.#a, e2, true);
  }
  #o = i(0);
  get view() {
    return n(this.#o);
  }
  set view(e2) {
    a(this.#o, e2, true);
  }
  #s = i(false);
  get loreOpen() {
    return n(this.#s);
  }
  set loreOpen(e2) {
    a(this.#s, e2, true);
  }
  #c = i(``);
  get name() {
    return n(this.#c);
  }
  set name(e2) {
    a(this.#c, e2, true);
  }
  #l = i();
  get nameInput() {
    return n(this.#l);
  }
  set nameInput(e2) {
    a(this.#l, e2, true);
  }
  #u = i(``);
  get error() {
    return n(this.#u);
  }
  set error(e2) {
    a(this.#u, e2, true);
  }
  #d = i(``);
  get nameErr() {
    return n(this.#d);
  }
  set nameErr(e2) {
    a(this.#d, e2, true);
  }
  #f = i(false);
  get busy() {
    return n(this.#f);
  }
  set busy(e2) {
    a(this.#f, e2, true);
  }
  #p = i(false);
  get engraving() {
    return n(this.#p);
  }
  set engraving(e2) {
    a(this.#p, e2, true);
  }
}, Ue = (e2) => w(`create/${e2}`) ? C(`create/${e2}`) : ``, B = { sur: [`Lâm`, `Tiêu`, `Vân`, `Lăng`, `Mộ`, `Bạch`, `Tần`, `Hàn`, `Diệp`, `Lục`, `Thẩm`, `Tô`, `Yến`, `Cố`, `Mạc`, `Liễu`], dup: [], a: { nam: [], nu: [] }, b: { nam: [`Phong`, `Kiếm`, `Vũ`, `Thần`, `Hiên`, `Trần`, `Dạ`, `Hàn`, `Viễn`, `Khiêm`], nu: [`Nguyệt`, `Tuyết`, `Linh`, `Nhi`, `Dao`, `Yên`, `Hà`, `Lam`, `Ngưng`, `Vy`] }, one: 1, sep: `` }, We = { sur: `林.萧.苏.慕.白.韩.叶.陆.沈.顾.楚.秦.云.墨.凌.燕.柳.宁.江.洛.唐.谢.卫.方.程.孟.薛.夏.姜.傅.温.风.莫.纪.闻.南.安.乔.贺.霍.段`.split(`.`), dup: [`慕容`, `上官`, `欧阳`, `东方`, `南宫`, `独孤`, `诸葛`, `司马`, `西门`, `令狐`, `公孙`, `皇甫`, `夏侯`, `端木`, `轩辕`, `宇文`], a: { nam: [`天`, `长`, `清`, `无`, `逸`, `墨`, `玄`, `凌`, `云`, `景`, `子`, `星`, `承`, `寒`, `若`, `惊`, `怀`, `千`, `青`, `北`], nu: [`清`, `若`, `婉`, `灵`, `紫`, `映`, `初`, `云`, `雪`, `月`, `梦`, `语`, `素`, `芷`, `洛`, `星`, `晚`, `念`, `浅`, `霜`] }, b: { nam: [`风`, `尘`, `羽`, `寒`, `轩`, `远`, `渊`, `川`, `霄`, `舟`, `衍`, `辰`, `澈`, `澜`, `珩`, `霆`, `岳`, `白`, `歌`, `涯`], nu: [`雪`, `月`, `瑶`, `烟`, `霞`, `岚`, `凝`, `薇`, `心`, `雨`, `梦`, `蓉`, `琴`, `歌`, `璃`, `鸢`, `柔`, `笙`, `宁`, `颜`] }, one: 0.3, sep: `` }, Ge = { sur: `林.蕭.蘇.慕.白.韓.葉.陸.沈.顧.楚.秦.雲.墨.凌.燕.柳.寧.江.洛.唐.謝.衛.方.程.孟.薛.夏.姜.傅.溫.風.莫.紀.聞.南.安.喬.賀.霍.段`.split(`.`), dup: [`慕容`, `上官`, `歐陽`, `東方`, `南宮`, `獨孤`, `諸葛`, `司馬`, `西門`, `令狐`, `公孫`, `皇甫`, `夏侯`, `端木`, `軒轅`, `宇文`], a: { nam: [`天`, `長`, `清`, `無`, `逸`, `墨`, `玄`, `凌`, `雲`, `景`, `子`, `星`, `承`, `寒`, `若`, `驚`, `懷`, `千`, `青`, `北`], nu: [`清`, `若`, `婉`, `靈`, `紫`, `映`, `初`, `雲`, `雪`, `月`, `夢`, `語`, `素`, `芷`, `洛`, `星`, `晚`, `念`, `淺`, `霜`] }, b: { nam: [`風`, `塵`, `羽`, `寒`, `軒`, `遠`, `淵`, `川`, `霄`, `舟`, `衍`, `辰`, `澈`, `瀾`, `珩`, `霆`, `嶽`, `白`, `歌`, `涯`], nu: [`雪`, `月`, `瑤`, `煙`, `霞`, `嵐`, `凝`, `薇`, `心`, `雨`, `夢`, `蓉`, `琴`, `歌`, `璃`, `鳶`, `柔`, `笙`, `寧`, `顏`] }, one: 0.3, sep: `` }, Ke = { sur: `林.蕭.蘇.慕.白.韓.葉.陸.沈.顧.楚.秦.雲.墨.凌.燕.柳.江.洛.唐.謝.衛.方.程.孟.薛.夏.姜.傅.温.風.莫.紀.南.安.喬.賀.霍.段.李.趙.張.龍`.split(`.`), dup: [`慕容`, `上官`, `欧陽`, `東方`, `南宮`, `独孤`, `諸葛`, `司馬`, `西門`, `令狐`, `公孫`, `皇甫`, `夏侯`, `端木`, `軒轅`, `宇文`], a: { nam: [`天`, `蒼`, `清`, `無`, `逸`, `墨`, `玄`, `凌`, `雲`, `景`, `紫`, `星`, `承`, `寒`, `白`, `驚`, `懐`, `千`, `颯`, `北`], nu: [`清`, `若`, `婉`, `霊`, `紫`, `映`, `初`, `雲`, `雪`, `月`, `夢`, `詩`, `素`, `芷`, `洛`, `星`, `晩`, `念`, `浅`, `霜`] }, b: { nam: [`風`, `塵`, `羽`, `剣`, `軒`, `遠`, `淵`, `川`, `霄`, `舟`, `龍`, `辰`, `煌`, `嵐`, `迅`, `霆`, `岳`, `牙`, `歌`, `涯`], nu: [`雪`, `月`, `瑶`, `煙`, `霞`, `嵐`, `凝`, `薇`, `心`, `雨`, `夢`, `蓉`, `琴`, `歌`, `璃`, `鈴`, `華`, `蘭`, `寧`, `蓮`] }, one: 0.3, sep: `` }, qe = { sur: `백.진.한.소.육.임.연.설.위.당.송.유.왕.장.조.강.윤.서.반.하.오.엽.묵.운.천.고.모.방.남.도.용.초.석.심.엄.여.원.공.구.맹.문.곽.탁.표.담.화`.split(`.`), dup: [], a: { nam: [`무`, `천`, `운`, `검`, `진`, `혁`, `청`, `태`, `현`, `도`, `성`, `강`, `준`, `결`, `명`, `휘`, `일`, `한`, `서`, `승`], nu: [`설`, `월`, `영`, `연`, `소`, `청`, `화`, `수`, `은`, `하`, `유`, `서`, `란`, `아`, `예`, `채`, `려`, `운`, `향`, `린`] }, b: { nam: [`영`, `풍`, `결`, `혁`, `광`, `진`, `운`, `성`, `호`, `천`, `휘`, `강`, `랑`, `산`, `룡`, `현`, `겸`, `위`, `율`, `하`], nu: [`화`, `월`, `연`, `아`, `란`, `영`, `설`, `희`, `림`, `진`, `하`, `운`, `향`, `령`, `주`, `이`, `나`, `윤`, `경`, `비`] }, one: 0, sep: `` }, V = { sur: `หลิน.เซียว.ซู.มู่.ไป๋.หาน.เย่.ลู่.เสิ่น.กู้.ฉู่.ฉิน.อวิ๋น.ม่อ.หลิง.เยี่ยน.หลิ่ว.หนิง.เจียง.ลั่ว.ถัง.เซี่ย.เว่ย.ฟาง.เฉิง.เมิ่ง.เซวีย.ฟู่.เวิน.หนาน.อัน.เฉียว.เหอ.ฮั่ว.ต้วน.หลง.หลี่.จาง.จ้าว.ซ่ง.ฉี.หลัว.เหยา.หยาง.กัว`.split(`.`), dup: [`มู่หรง`, `ซ่างกวน`, `โอวหยาง`, `ตงฟาง`, `หนานกง`, `ตู๋กู`, `จูเก๋อ`, `ซือหม่า`, `ซีเหมิน`, `ลิ่งหู`, `กงซุน`, `หวงฝู่`, `เซี่ยโหว`, `ตวนมู่`, `เซวียนหยวน`, `อวี่เหวิน`], a: { nam: [`เทียน`, `ฉาง`, `ชิง`, `อู๋`, `อี้`, `ม่อ`, `เสวียน`, `หลิง`, `อวิ๋น`, `จิ่ง`, `จื่อ`, `ซิง`, `เฉิง`, `หาน`, `เชียน`, `เป่ย`, `เจี้ยน`, `ห่าว`, `หมิง`, `ไป๋`], nu: [`ชิง`, `ซือ`, `หวั่น`, `หลิง`, `จื่อ`, `อิ้ง`, `ชู`, `อวิ๋น`, `เสวี่ย`, `เยว่`, `เมิ่ง`, `อวี่`, `ซู่`, `ลั่ว`, `ซิง`, `เนี่ยน`, `เชี่ยน`, `ซวง`, `หลัน`, `อิง`] }, b: { nam: [`เฟิง`, `เฉิน`, `อวี่`, `เสวียน`, `หยวน`, `ชวน`, `เซียว`, `โจว`, `เหยียน`, `เจ๋อ`, `เจวี๋ย`, `หลาน`, `หง`, `ถิง`, `เยว่`, `เกอ`, `หยา`, `ไป๋`, `หาน`, `เทียน`], nu: [`เสวี่ย`, `เยว่`, `เหยา`, `เยียน`, `เซีย`, `หลาน`, `หนิง`, `เวย`, `ซิน`, `อวี่`, `เมิ่ง`, `หรง`, `ฉิน`, `เกอ`, `หลี`, `หยวน`, `โหรว`, `เซิง`, `เอ๋อร์`, `เหยียน`] }, one: 0.35, sep: `` }, Je = { sur: `Lin.Xiao.Su.Mu.Bai.Han.Ye.Lu.Shen.Gu.Chu.Qin.Yun.Mo.Ling.Yan.Liu.Ning.Jiang.Luo.Tang.Xie.Wei.Fang.Cheng.Meng.Xue.Xia.Fu.Wen.Feng.Jin.Nan.An.Qiao.He.Huo.Duan.Long.Song.Qi.Yao.Guo.Zhao`.split(`.`), dup: [`Murong`, `Shangguan`, `Ouyang`, `Dongfang`, `Nangong`, `Dugu`, `Zhuge`, `Sima`, `Ximen`, `Linghu`, `Gongsun`, `Huangfu`, `Xiahou`, `Duanmu`, `Xuanyuan`, `Yuwen`], a: { nam: [`Tian`, `Chang`, `Qing`, `Wu`, `Yi`, `Mo`, `Xuan`, `Ling`, `Yun`, `Jing`, `Zi`, `Xing`, `Cheng`, `Han`, `Ruo`, `Huai`, `Qian`, `Bei`, `Jian`, `Hao`], nu: [`Qing`, `Ruo`, `Wan`, `Ling`, `Zi`, `Ying`, `Chu`, `Yun`, `Xue`, `Yue`, `Meng`, `Yu`, `Su`, `Zhi`, `Luo`, `Xing`, `Nian`, `Qian`, `Shuang`, `Lan`] }, b: { nam: [`Feng`, `Chen`, `Yu`, `Xuan`, `Yuan`, `Chuan`, `Xiao`, `Zhou`, `Yan`, `Ze`, `Jue`, `Lan`, `Hong`, `Ting`, `Yue`, `Ge`, `Ya`, `Bai`, `Heng`, `Tian`], nu: [`Xue`, `Yue`, `Yao`, `Yan`, `Xia`, `Lan`, `Ning`, `Wei`, `Xin`, `Yu`, `Meng`, `Rong`, `Qin`, `Ge`, `Li`, `Yuan`, `Rou`, `Sheng`, `Er`, `Lian`] }, one: 0.4, sep: ` `, low: true }, Ye = { vi: B, en: Je, id: Je, "zh-Hans": We, "zh-Hant": Ge, ja: Ke, ko: qe, th: V };
function Xe(e2, t2, n2 = Math.random) {
  let r2 = Ye[e2] ?? Je, i2 = (e3) => e3[Math.floor(n2() * e3.length)];
  for (let e3 = 0; e3 < 50; e3++) {
    let e4 = r2.dup.length && n2() < 0.15 ? i2(r2.dup) : i2(r2.sur), a2 = i2(r2.b[t2]), o2 = a2;
    if (n2() >= r2.one) {
      let e5 = i2(r2.a[t2]);
      if (e5.toLowerCase() === a2.toLowerCase()) continue;
      o2 = e5 + (r2.low ? a2.toLowerCase() : a2);
    }
    if (o2.toLowerCase() === e4.toLowerCase()) continue;
    let s2 = e4 + r2.sep + o2;
    if (b(s2)) return s2;
  }
  return r2.sur[0] + r2.sep + r2.b[t2][0];
}
var H = [`kim`, `moc`, `thuy`, `hoa`, `tho`], U = [`origin`, `root`, `sect`, `name`], Ze = [`person`, `yin-yang`, `crossed-swords`, `wax-seal`], Qe = () => U.map((e2) => T(`ui.create.step.${e2}`)), $e = (e2, t2, n2) => Math.round(Math.max(t2, Math.min(n2, e2))), et = (e2, t2, n2, r2) => e2 ? t2 ? `land` : `phone` : n2 < r2 ? `tall` : `wide`, tt = (e2, t2) => e2 === `wide` ? $e(t2 * 0.3, 360, 460) : $e(t2 * 0.44, 280, 400), W = (e2, t2) => e2 === `wide` ? t2 + 24 : e2 === `land` ? t2 + 16 : 0;
function nt(e2, t2, n2, r2) {
  if (e2 !== `wide` || !w(`art/create`)) return null;
  let i2 = Math.max((t2 + r2) / 2560, n2 / 1440), a2 = 1440 * i2, o2 = t2 <= 1160 ? 0.34 : 0.5;
  return { x: Math.round((t2 - r2) / 2), y: Math.round((n2 - a2) * o2 + a2 * 0.355), w: Math.round(2560 * i2 * 0.095) };
}
function G(e2, t2, n2, r2 = false) {
  let i2 = t2 && (w(t2) || w(`${t2}-m`)) ? t2 : e2;
  return n2 && w(`${i2}-m`) ? `${i2}-m` : r2 && w(`${i2}-land`) ? `${i2}-land` : w(i2) ? i2 : `art/create`;
}
var K = (e2, t2, n2 = false) => !e2 || !w(e2) ? void 0 : t2 && w(`${e2}-m`) ? `${e2}-m` : n2 && w(`${e2}-land`) ? `${e2}-land` : e2;
function q(e2, t2, n2, r2 = false) {
  let i2 = (e3) => [...new Set(e3)].filter(w).map((e4) => C(e4)), a2 = (e3) => [...new Set(e3)].filter((e4) => !!e4 && w(e4)).map((e4) => te(e4));
  if (e2 === 0) {
    let e3 = g.flatMap((e4) => _[e4].items.map((e5) => f[e5.id]?.icon && M.tile(f[e5.id].icon)).filter((e5) => !!e5));
    return [...a2(g.map((e4) => K(`art/out-origin-${e4}`, n2, r2) ?? G(`art/bg-origin`, `art/bg-origin-${e4}`, n2))), ...i2([...g.flatMap((e4) => [Y(e4, t2), st(e4, t2)]), ...U.map((e4) => `create/step-${e4}`)]), ...e3];
  }
  let o2 = i2(H.map((e3) => `icon/tinh-phach-${e3}`));
  if (e2 === 1) return [...a2([G(`art/bg-root`, void 0, n2), ...H.map((e3) => K(`art/out-root-${e3}`, n2, r2) ?? G(`art/bg-root`, `art/bg-root-${e3}`, n2))]), ...o2];
  if (e2 === 2) {
    let e3 = s.flatMap((e4) => d(e4).map((e5) => e5.icon && M.tile(e5.icon)).filter((e5) => !!e5));
    return [...a2(s.map((e4) => K(`art/out-${e4}`, n2, r2) ?? G(`art/sect-${e4}`, void 0, n2))), ...i2(s.flatMap((e4) => [`create/portrait-${e4}-nam`, `create/portrait-${e4}-nu`, `sect/crest-${e4}`, pe(e4, t2)])), ...o2, ...new Set(e3)];
  }
  return a2([K(`art/out-dao`, n2, r2) ?? G(`art/create`, void 0, n2, r2)]);
}
var J = (e2) => [...new Set(s.flatMap((t2) => [`create/portrait-${t2}-${e2}`, pe(t2, e2)]))].filter(w).map((e3) => C(e3)), rt = (e2) => h(e2.sect, Date.now()), it = (e2, t2) => e2 === 1 ? !!t2.el : e2 === 2 ? !rt(t2) : e2 !== 3 || b(t2.name) && !!t2.el && !rt(t2), at = (e2) => T(`ui.create.sealedCta`, { date: E(m(e2.sect)) });
async function ot(e2) {
  if (!e2.busy) {
    void requestMobilePlayDisplay();
    e2.busy = true, e2.error = ``, e2.nameErr = ``, e2.name = y(e2.name);
    try {
      let t2 = await ae.create({ name: e2.name, sect: e2.sect, appearance: e2.appearance, root: e2.el });
      e2.engraving = true, S.sfx(`lvl`), await new Promise((e3) => setTimeout(e3, N() ? 300 : 1200)), await (await ne(async () => {
        let { enterWorld: e3 } = await import("../network/net.v3.js");
        return { enterWorld: e3 };
      }, [])).enterWorld(t2.character.map), ue(t2.character.name);
    } catch (t2) {
      let n2 = t2 instanceof k ? t2.message : T(`ui.api.offline`);
      t2 instanceof k && (t2.code === v.NAME_TAKEN || t2.code === v.NAME_INVALID) ? e2.nameErr = t2.code === v.NAME_TAKEN ? T(`ui.create.nameTaken`, { name: e2.name }) : t2.message : e2.error = n2, e2.engraving = false;
    }
    e2.busy = false;
  }
}
var Y = (e2, t2) => `origin/stand-${e2}${t2 === `nu` ? `-nu` : ``}`, st = (e2, t2) => `origin/pick-${e2}${t2 === `nu` ? `-nu` : ``}`, ct = (e2) => Math.max(1, Math.ceil((m(e2.sect) - Date.now()) / 864e5)), lt = (e2) => T(`ui.create.sealedNote`, { sect: fe.sect(e2.sect), date: E(m(e2.sect)), n: ct(e2) }), ut = (e2) => Xe(re.locale, e2), dt = (e2) => e2.nameErr || (e2.name && !b(e2.name) ? T(`ui.create.nameError`) : ``);
function ft(e2, t2, n2, r2) {
  let i2 = n2 === r2, a2 = n2 > r2, o2 = ie.narrow || t2 < 40 ? 2 : 3, s2 = Ue(`step-${U[n2]}`), c2 = null, l2 = new L(e2, { w: t2, h: t2 }, (e3, t3, n3) => {
    let r3 = i2 ? 1.18 : 1, s3 = n3 / 2, l3 = n3 / 2 * r3, u2 = (t4, n4 = s3) => {
      e3.beginPath(), e3.arc(s3, n4, t4, 0, Math.PI * 2);
    };
    e3.fillStyle = _e(0.3), u2(l3 + (i2 ? 2 : 1) * t3, s3 + 3 * t3), e3.fill(), e3.fillStyle = i2 ? ye : P.navy800, u2(l3 + (i2 ? 2 : 1) * t3), e3.fill(), e3.fillStyle = `#ffffff`, u2(l3), e3.fill();
    let d2 = l3 - 2 * r3 * t3, f2 = s3 - d2 + 2 * d2 * 0.32, p2 = Math.hypot(d2, d2 + (s3 - f2)), m2 = e3.createRadialGradient(s3, f2, 0, s3, f2, p2);
    if (i2 ? (m2.addColorStop(0, `#fff8e2`), m2.addColorStop(0.75, P.gold100), m2.addColorStop(1, P.gold100)) : (m2.addColorStop(0, `#ffffff`), m2.addColorStop(0.72, P.sky300), m2.addColorStop(1, P.sky300)), e3.fillStyle = m2, u2(d2), e3.fill(), c2) {
      let i3 = (n3 - (2 + o2) * 2 * t3) * r3, a3 = Math.min(i3 / c2.width, i3 / c2.height);
      e3.drawImage(c2, s3 - c2.width * a3 / 2, s3 - c2.height * a3 / 2, c2.width * a3, c2.height * a3);
    }
    if (a2) {
      let t4 = e3.getImageData(0, 0, e3.canvas.width, e3.canvas.height);
      Se(t4.data, `saturate(0.35) brightness(1.05)`), e3.putImageData(t4, 0, 0);
    }
  }, 16);
  if (s2) j(s2, (e3) => {
    l2.c.active && (c2 = e3, l2.update(`im${!!e3}`));
  });
  else {
    let r3 = l2.add(new xe(e2, 18, Ze[n2], P.ink700));
    r3.lay.abs = { x: (t2 - 18) / 2, y: (t2 - 18) / 2 };
  }
  return a2 && l2.c.setAlpha(0.85), l2;
}
function pt(e2, t2, n2, r2, i2) {
  let a2 = n2.mode === `phone` || n2.mode === `land`, o2 = a2 ? Math.max(8, n2.sf.t) : 14 + n2.sf.t, s2 = (a2 ? 12 : 24) + n2.sf.l;
  (a2 ? 12 : 24) + n2.sf.r;
  let c2 = Math.ceil((a2 ? 44 : 48) / n2.pick), l2 = { variant: `ghost`, size: `md`, iconSize: Math.round(c2 * 0.9) }, u2 = t2.add(new Pe(e2, { abs: { x: s2, y: o2 } }, r2 > 0 ? { ...l2, icon: `plain-arrow`, arrow: `left`, round: true, tip: T(`ui.create.back`) } : { ...l2, icon: `exit-door`, round: true, tip: T(`ui.settings.logout`) }, r2 > 0 ? i2.back : i2.logout));
  u2.lay.w = u2.lay.h = c2, u2.measure();
  let d2 = n2.mode === `land`, f2 = d2 ? 74 : a2 ? 56 : 112, p2 = a2 ? 34 : 44, m2 = Qe(), h2 = t2.add(new I(e2, { abs: { x: 0, y: o2 }, dir: `row`, align: `start` }));
  h2.add(new L(e2, { abs: { x: 0, y: a2 ? 16 : 21 }, w: f2 * 4, h: 4 }, (e3, t3, n3, i3) => {
    for (let n4 = 1; n4 < 4; n4++) {
      let a3 = ((n4 - 1) * f2 + f2 / 2 + p2 / 2) * t3, o3 = (n4 * f2 + f2 / 2 - p2 / 2) * t3, s3 = n4 <= r2;
      if (e3.save(), s3) {
        let n5 = e3.createLinearGradient(a3, 0, o3, 0);
        n5.addColorStop(0, P.gold400), n5.addColorStop(1, P.gold200), e3.fillStyle = n5, e3.shadowColor = `rgba(255,196,60,0.55)`, e3.shadowBlur = 12 * t3;
      } else e3.fillStyle = `rgba(44,68,116,0.35)`;
      e3.beginPath(), e3.roundRect(a3, 0, o3 - a3, i3, 4 * t3), e3.fill(), e3.restore();
    }
  }, 14)), m2.forEach((t3, o3) => {
    let s3 = h2.add(new I(e2, { w: f2, dir: `col`, align: `center`, gap: 3 })), c3 = s3.add(ft(e2, p2, o3, r2));
    if (o3 <= r2 && c3.onTap(() => i2.go(o3)), !a2 || d2) s3.add(new F(e2, {}, { px: e2.fs(`xs`), weight: 700, color: o3 <= r2 ? P.gold100 : `#e4eaf8`, ...Be }, t3));
    else if (o3 === r2 && !(n2.mode === `phone` && i2.headOn)) {
      let n3 = s3.add(new ve(e2, { abs: { x: 0, y: p2 + 4 }, pad: [0, 8], dir: `row` }, `create-plabel`, { r: 4, fill: `rgba(255,255,255,0.9)` }));
      n3.add(new Ee(e2, {}, { px: e2.fs(`xs`), weight: 700, color: P.ink700 }, 1.45, 0, t3)), n3.measure(), n3.lay.abs = { x: (f2 - n3.mw) / 2, y: p2 + 4 };
    }
  }), h2.measure(), h2.shown = i2.pips !== false;
  let g2 = n2.mode === `land` ? n2.W - (n2.dockW + 20 + n2.sf.r) : n2.W;
  return h2.lay.abs = { x: a2 ? s2 + u2.mw + 8 : (g2 - h2.mw) / 2, y: o2 }, o2 + Math.max(u2.mh, h2.mh);
}
function mt(e2, t2) {
  let n2 = new z(e2, { minW: creationUnits(e2, 44), minH: creationUnits(e2, 44), pad: [2, 4, 2, 4] }, { cy: 0.5, line: false });
  return n2.c.name = `create:random-name`, n2.add(new xe(e2, 30, `dice-six-faces-five`, void 0, false, true)), n2.onTap(t2, () => Oe(e2.scene, Me(n2), T(`ui.create.nameRandomTip`))), n2;
}
var X = (e2) => {
  let t2 = s.filter((t3) => p(t3) && u[t3].element === e2);
  return [...t2.filter((e3) => u[e3].faction === `chinh`), ...t2.filter((e3) => u[e3].faction !== `chinh`)];
}, ht = (e2) => [D(`content.faction.${u[e2].faction}.name`, o[u[e2].faction]), ...D(`content.sect.${e2}.role`, u[e2].role).split(` · `)].slice(0, 3), gt = (e2, t2 = 800) => ({ px: e2, weight: t2, color: `#ffffff`, halo: P.navy950, stroke: Math.max(3, Math.round(e2 / 6)) }), _t = (e2, t2, n2, r2, i2 = {}) => w(`create/${t2}`) ? new ge(e2, { w: n2, h: r2, ...i2 }).src(`create:${t2}`, C(`create/${t2}`)) : null, vt = `rgba(14,22,44,0.74)`, yt = `rgba(255,214,140,0.7)`, bt = class extends L {
  on = false;
  constructor(e2, t2, n2) {
    super(e2, { abs: { x: 0, y: 0 }, w: t2, h: n2 }, (e3, t3, n3, r2) => {
      let i2 = r2 / 2, a2 = this.on, o2 = e3.createLinearGradient(0, 0, n3, 0);
      a2 ? (o2.addColorStop(0, `#fff1c4`), o2.addColorStop(0.35, `#f7c95e`), o2.addColorStop(0.8, `rgba(232,160,40,0.75)`), o2.addColorStop(1, `rgba(232,160,40,0)`)) : (o2.addColorStop(0, vt), o2.addColorStop(0.65, `rgba(14,22,44,0.55)`), o2.addColorStop(1, `rgba(14,22,44,0)`)), e3.fillStyle = o2, e3.beginPath(), e3.moveTo(i2, 0), e3.lineTo(n3, 0), e3.lineTo(n3, r2), e3.lineTo(i2, r2), e3.arc(i2, i2, i2, Math.PI / 2, -Math.PI / 2), e3.closePath(), e3.fill();
      let s2 = e3.createLinearGradient(i2, 0, n3 * 0.85, 0);
      s2.addColorStop(0, a2 ? `rgba(255,255,255,0.8)` : `rgba(255,255,255,0.28)`), s2.addColorStop(1, `rgba(255,255,255,0)`), e3.fillStyle = s2, e3.fillRect(i2, 1 * t3, n3 * 0.85 - i2, Math.max(1, t3)), e3.fillStyle = a2 ? `rgba(255,255,255,0.4)` : `rgba(6,12,28,0.6)`, e3.beginPath(), e3.arc(i2, i2, i2 - 2 * t3, 0, Math.PI * 2), e3.fill(), e3.lineWidth = 1.2 * t3, e3.strokeStyle = a2 ? P.gold700 : yt, e3.stroke();
    }, 2);
  }
  set(e2) {
    e2 !== this.on && (this.on = e2, this.update(String(e2)));
  }
}, xt = class extends L {
  v = 0;
  constructor(e2, t2) {
    super(e2, { w: t2 * 5 + 8, h: t2 }, (e3, t3, n2, r2) => {
      let i2 = r2 / 2;
      for (let n3 = 0; n3 < 5; n3++) {
        let a2 = i2 + n3 * (r2 + 2 * t3);
        e3.beginPath();
        for (let t4 = 0; t4 < 10; t4++) {
          let n4 = -Math.PI / 2 + t4 * Math.PI / 5, r3 = t4 % 2 ? i2 * 0.45 : i2;
          e3.lineTo(a2 + Math.cos(n4) * r3, i2 + Math.sin(n4) * r3);
        }
        e3.closePath(), e3.fillStyle = n3 < this.v ? P.gold400 : `rgba(255,255,255,0.1)`, e3.fill(), e3.lineWidth = 1.2 * t3, e3.strokeStyle = n3 < this.v ? P.gold700 : `rgba(255,255,255,0.45)`, e3.stroke();
      }
    }, 2);
  }
  set(e2) {
    return this.v = e2, this.update(String(e2)), this;
  }
};
function St(e2) {
  let { scene: t2, root: n2, s: r2, g: i2, layer: a2 } = e2, o2 = i2.W, c2 = i2.H, f2 = i2.sf, m2 = [], h2 = i2.mode === `phone` || i2.mode === `tall`, g2 = i2.mode === `land`, _2 = oe(), v2 = h2 ? Math.min(1.5, o2 * _2 / 390) : g2 ? Math.min(1.2, Math.min(o2 * _2 / 844, c2 * _2 / 390)) : Math.min(1.3, Math.min(o2 / 1066, c2 / 600)), y2 = creationUnits(n2, 10, (h2 ? 10 : 18) * v2), b2 = Math.round(creationUnits(n2, h2 ? 194 : 244, (h2 ? 190 : g2 ? 230 : 300) * v2)), x2 = o2 - b2 - y2 - f2.r, ee2 = (h2 ? 8 : 10) * v2 + f2.t, S2 = Math.round(14 * v2), te2 = Math.round((h2 || g2 ? 8 : 14) * v2), ne2 = Math.round((h2 || g2 ? 5 : 9) * v2), re2 = b2 + 2 * S2, E2 = ee2;
  const actionHeight = creationUnits(n2, 48, g2 ? Math.ceil(36 / i2.pick) : h2 ? Math.ceil(44 / i2.pick) : 0);
  const genderHeight = creationUnits(n2, 44, Math.round((h2 ? 40 : g2 ? 26 : 32) * v2));
  const orbSide = creationUnits(n2, 44, Math.round((g2 ? 36 : 48) * v2));
  const orbGap = ie.touch ? creationUnits(n2, 6) : orbSide * 0.45;
  const orbHeight = orbSide * H.length + orbGap * (H.length - 1);
  // Keep readable profile/skill controls in their own scroll area. Reserve the
  // bottom actions first so the profile cannot cover gender or Start on a
  // short landscape viewport, or the element choices in portrait.
  const profileMaxHeight = ie.touch ? Math.max(creationUnits(n2, 80), h2
    ? c2 - f2.b - y2 - actionHeight - genderHeight - orbHeight - creationUnits(n2, 148) - E2
    : c2 - f2.b - y2 - actionHeight - genderHeight - creationUnits(n2, 18) - E2) : Infinity;
  const profileBox = a2.add(new I(n2, { abs: { x: x2 - S2, y: E2 }, w: re2, dir: `col`, align: `stretch` }));
  const profileScroll = ie.touch ? profileBox.add(new CreationScroll(n2, { grow: 1, shrink: 1 }, { gutter: false, content: { dir: `col`, align: `start`, gap: ne2, pad: [te2, S2, te2, S2] } })) : null;
  let O2 = profileScroll ? profileScroll.content : profileBox;
  if (!profileScroll) Object.assign(O2.lay, { align: `start`, gap: ne2, pad: [te2, S2, te2, S2] });
  else profileScroll.hintW = re2;
  profileBox.c.name = `create:profile`;
  let ae2 = profileBox.add(new L(n2, { abs: { x: 0, y: 0 }, w: re2, h: 1 }, (e3, t3, n3, r3) => {
    let i3 = S2 * t3 / n3, a3 = 10 * t3, o3 = e3.createLinearGradient(0, 0, n3, 0);
    o3.addColorStop(0, `rgba(14,22,44,0)`), o3.addColorStop(i3, `rgba(14,22,44,0.62)`), o3.addColorStop(1, `rgba(14,22,44,0.7)`), e3.fillStyle = o3, e3.beginPath(), e3.moveTo(0, 0), e3.lineTo(n3 - a3, 0), e3.arcTo(n3, 0, n3, a3, a3), e3.lineTo(n3, r3 - a3), e3.arcTo(n3, r3, n3 - a3, r3, a3), e3.lineTo(0, r3), e3.closePath(), e3.fill();
    let s2 = e3.createLinearGradient(0, 0, n3, 0);
    s2.addColorStop(0, `rgba(255,214,140,0)`), s2.addColorStop(0.35, yt), s2.addColorStop(1, yt), e3.fillStyle = s2;
    let c3 = Math.max(1, 1.2 * t3);
    e3.fillRect(0, 0, n3 - a3, c3), e3.fillRect(0, r3 - c3, n3 - a3, c3);
  }, 0));
  profileBox.c.sendToBack(ae2.c);
  let k2 = Math.round((h2 || g2 ? 26 : 40) * v2), se2 = O2.add(new I(n2, { dir: `row`, align: `center`, gap: 8 * v2 })), ce2 = se2.add(new ge(n2, { w: k2, h: k2 })), A2 = Math.round(creationFont(n2, 18, (h2 ? 20 : g2 ? 22 : 34) * v2 * n2.k)), le2 = { weight: 900, color: P.gold200, halo: P.navy950, stroke: Math.round((h2 || g2 ? 4 : 6) * v2), shadowY: 2 }, j2 = se2.add(new Ee(n2, {}, { px: A2, ...le2 }, 1.1, 1, ``)), ue2 = b2 - k2 - 8 * v2, de2 = (e3) => {
    let t3 = Te(`900 ${A2}px ${he}`, e3) / n2.k + 8;
    j2.style({ px: t3 > ue2 ? Math.floor(A2 * ue2 / t3) : A2 }), j2.text = e3;
  };
  O2.add(new L(n2, { w: b2, h: Math.max(2, Math.round(2 * v2)) }, (e3, t3, n3, r3) => {
    let i3 = e3.createLinearGradient(0, 0, n3, 0);
    i3.addColorStop(0, `rgba(240,200,110,0)`), i3.addColorStop(0.2, `rgba(240,200,110,0.85)`), i3.addColorStop(0.75, `rgba(240,200,110,0.5)`), i3.addColorStop(1, `rgba(240,200,110,0)`), e3.fillStyle = i3, e3.fillRect(0, 0, n3, r3);
  }, 0));
  let M2 = gt(Math.round(creationFont(n2, 14, (h2 || g2 ? 13 : 16) * v2 * n2.k)), 800), pe2 = [T(`ui.create.weapon`), T(`ui.create.profile.doKho`), T(`ui.create.playstyle`)].map((e3) => `${e3}:`), me2 = Math.ceil((Math.max(...pe2.map((e3) => Te(`800 ${M2.px}px ${he}`, e3))) + 2 * M2.stroke) / n2.k) + 4, _e2 = (e3) => {
    let t3 = O2.add(new I(n2, { dir: `row`, align: `center`, gap: 8 * v2 }));
    return t3.add(new I(n2, { w: me2, dir: `row`, align: `center` })).add(new F(n2, {}, { ...M2, color: P.gold100 }, pe2[e3])), t3;
  }, ye2 = _e2(0).add(new F(n2, {}, M2, ``)), Se2 = _e2(1).add(new xt(n2, Math.round((h2 || g2 ? 13 : 17) * v2))), Ce2 = h2 ? (_e2(2), O2.add(new I(n2, { dir: `col`, align: `start`, gap: 4 * v2 }))) : _e2(2).add(new I(n2, { dir: `col`, align: `start`, gap: 4 * v2 })), we2 = [0, 1].map(() => Ce2.add(new ve(n2, { pad: [1, 7], dir: `row` }, `create-tag`, { r: be.sm, fill: [[0, `#ffd87a`], [1, `#e8a22c`]] })).add(new F(n2, {}, { px: Math.round(creationFont(n2, 12, (h2 || g2 ? 11 : 13) * v2 * n2.k)), weight: 800, color: P.navy950 }, ``))), Oe2 = O2.add(new I(n2, { dir: `row`, align: `center`, gap: 6 * v2 })), je2 = Math.round((h2 || g2 ? 7 : 9) * v2);
  Oe2.add(new L(n2, { w: je2, h: je2 }, (e3, t3, n3, r3) => {
    e3.fillStyle = P.gold300, e3.beginPath(), e3.moveTo(n3 / 2, 0), e3.lineTo(n3, r3 / 2), e3.lineTo(n3 / 2, r3), e3.lineTo(0, r3 / 2), e3.closePath(), e3.fill();
  }, 0)), Oe2.add(new F(n2, {}, { ...M2, color: P.gold100 }, `${T(`ui.win.skills`)}:`));
  let Ne2 = creationUnits(n2, 6, Math.round(6 * v2)), Re2 = ie.touch ? creationUnits(n2, 44) : Math.floor(Math.min(h2 || g2 ? 1 / 0 : 48 * v2, (b2 - 4 * Ne2) / 5)), skillColumns = ie.touch ? Math.max(1, Math.min(5, Math.floor((b2 + Ne2) / (Re2 + Ne2)))) : 5, ze2 = [];
  for (let e3 = 0; e3 < 9; e3 += skillColumns) {
    let r3 = O2.add(new I(n2, { dir: `row`, gap: Ne2 }));
    for (let i3 = e3; i3 < Math.min(9, e3 + skillColumns); i3++) {
      let e4 = r3.add(new ve(n2, { w: Re2, h: Re2, dir: `row`, align: `center`, justify: `center` }, `create-skill-cell`, { r: be.md, fill: `rgba(8,14,30,0.55)`, border: [1.5, yt] })), i4 = { n: e4, ic: e4.add(new xe(n2, Re2 - 6, ``, void 0, false, true)), id: `` }, a3 = () => {
        let n3 = Le(i4.id);
        n3 && Ae(t2, Me(e4), n3);
      };
      e4.c.name = `create:skill:${i3}`, e4.onTap(a3, a3), ze2.push(i4);
    }
  }
  O2.measure();
  profileBox.lay.h = ae2.lay.h = Math.min(O2.mh, profileMaxHeight);
  profileBox.measure();
  let Be2 = E2 + profileBox.mh, z2 = orbSide, Ve2 = (Math.max(...H.map((e3) => X(e3).length)) * 40 - 8) * v2 / 2, He2 = h2 ? Math.max(c2 * 0.36, Be2 + 8 * v2 + Ve2) : (e2.top + c2 - f2.b) / 2, Ue2 = orbHeight, B2 = ie.touch ? h2 ? Be2 + creationUnits(n2, 8) : Math.max(e2.top + creationUnits(n2, 8), Math.min(He2 - Ue2 / 2, c2 - f2.b - creationUnits(n2, 10) - Ue2)) : He2 - Ue2 / 2, We2 = B2 + Ue2, Ge2 = 10 * v2 + f2.l, Ke2 = (e3) => B2 + (We2 - B2 - z2) * e3 / (H.length - 1), qe2 = z2 * 1.36, V2 = a2.add(_t(n2, `orb-ring`, qe2, qe2, { abs: { x: Ge2 + (z2 - qe2) / 2, y: 0 } }) ?? new I(n2, { abs: { x: 0, y: 0 } })), Je2 = /* @__PURE__ */ new Map();
  H.forEach((e3, t3) => {
    let r3 = a2.add(new I(n2, { abs: { x: Ge2, y: Ke2(t3) }, w: z2, h: z2, dir: `col`, align: `center`, justify: `center` })), i3 = _t(n2, `orb-${e3}`, z2, z2, { abs: { x: 0, y: 0 } });
    i3 ? r3.add(i3) : r3.add(new L(n2, { abs: { x: 0, y: 0 }, w: z2, h: z2 }, (t4, n3, r4) => {
      t4.fillStyle = P.gold300, t4.beginPath(), t4.arc(r4 / 2, r4 / 2, r4 / 2 - n3, 0, Math.PI * 2), t4.fill(), t4.fillStyle = l[e3].color, t4.beginPath(), t4.arc(r4 / 2, r4 / 2, r4 / 2 - 3 * n3, 0, Math.PI * 2), t4.fill();
    }, 2)), r3.add(new F(n2, {}, { px: Math.round(creationFont(n2, 14, z2 * 0.3 * n2.k)), weight: 900, color: `#ffffff`, halo: `rgba(10,16,34,0.85)`, stroke: 2.5, shadowY: 1 }, fe.element(e3))), r3.c.name = `create:element:${e3}`, r3.onTap(() => It(e3)), Je2.set(e3, r3);
  });
  let Ye2 = Ge2 + z2 + 9 * v2;
  a2.add(new L(n2, { abs: { x: Ye2, y: B2 - 4 * v2 }, w: 2, h: We2 - B2 + 8 * v2 }, (e3, t3, n3, r3) => {
    let i3 = e3.createLinearGradient(0, 0, 0, r3);
    i3.addColorStop(0, `rgba(240,200,110,0)`), i3.addColorStop(0.15, `rgba(240,200,110,0.85)`), i3.addColorStop(0.85, `rgba(240,200,110,0.85)`), i3.addColorStop(1, `rgba(240,200,110,0)`), e3.fillStyle = i3, e3.fillRect(0, 0, Math.max(1, 1.2 * t3), r3);
  }, 1));
  let Xe2 = Math.round(creationUnits(n2, 158, (h2 ? 158 : g2 ? 178 : 214) * v2)), U2 = creationUnits(n2, 44, Math.round((h2 ? 32 : g2 ? 30 : 38) * v2)), Ze2 = { px: creationFont(n2, 14, n2.fs(h2 || g2 ? `sm` : `md`)), weight: 800, color: `#ffffff`, halo: `rgba(6,12,28,0.6)`, stroke: 2 }, Qe2 = /* @__PURE__ */ new Map();
  for (let e3 of s.filter(p)) {
    let t3 = a2.add(new I(n2, { abs: { x: Ye2 + 12 * v2, y: 0 }, w: Xe2, h: U2, dir: `row`, align: `center`, gap: 7 * v2, pad: [0, 10 * v2, 0, 3 * v2] })), r3 = t3.add(new bt(n2, Xe2, U2)), i3 = w(`sect/crest-${e3}`);
    i3 && t3.add(new ge(n2, { w: U2 - 6, h: U2 - 6 })).src(`create:crest:${e3}`, C(`sect/crest-${e3}`));
    let o3 = Xe2 - 13 * v2 - (i3 ? U2 - 6 + 7 * v2 : 0) - 2, s2 = t3.add(new Ee(n2, { shrink: 1 }, Ze2, 1.05, 2, fe.sect(e3)));
    s2.setWrap(o3);
    for (let e4 = De(s2, Ze2.px, o3, 0.8); s2.clipped && e4 > creationFont(n2, 12, Ze2.px * 0.75); ) s2.style({ px: --e4 });
    t3.c.name = `create:sect:${e3}`, t3.onTap(() => Lt(e3)), t3.shown = false, Qe2.set(e3, { p: t3, l: s2, bg: r3 });
  }
  let $e2 = (e3) => {
    let r3 = X(e3), i3 = creationUnits(n2, 8, 8 * v2), a3 = r3.length * U2 + (r3.length - 1) * i3, o3 = (B2 + We2) / 2 - a3 / 2;
    for (let [e4, t3] of Qe2) t3.p.shown = r3.includes(e4);
    r3.forEach((e4, r4) => {
      let a4 = Qe2.get(e4);
      if (a4.p.lay.abs = { x: Ye2 + 12 * v2, y: o3 + r4 * (U2 + i3) }, !N()) {
        a4.p.c.setAlpha(0), a4.p.lay.dx = -10 * v2;
        let e5 = { t: 0 };
        t2.tweens.add({ targets: e5, t: 1, delay: r4 * 40, duration: 180, ease: `Cubic.easeOut`, onUpdate: () => {
          a4.p.c.setAlpha(e5.t), a4.p.lay.dx = -10 * v2 * (1 - e5.t), n2.dirty();
        } });
      }
    }), n2.dirty();
  }, et2 = Ye2 + 12 * v2 + Xe2, tt2 = h2 ? Math.round(Math.min(o2 * 0.72, creationUnits(n2, 260, 260 * v2))) : b2, W2 = a2.add(new Ee(n2, { abs: { x: 0, y: 0 } }, { ...gt(creationFont(n2, 12, n2.fs(`xs`)), 800), align: `center` }, 1.3, 2, ``));
  W2.setWrap(tt2);
  let nt2 = g2 ? 36 : h2 ? 44 : 0, G2 = a2.add(new Pe(n2, { abs: { x: 0, y: 0 }, w: tt2, ...actionHeight ? { minH: actionHeight } : {} }, { variant: `gold`, size: `lg`, icon: `sun`, text: T(`ui.create.start`), ...ie.touch ? { px: creationFont(n2, 16) } : !h2 && !g2 && { px: n2.fs(`x2`) } }, () => {
    it(3, r2) && !r2.busy && ot(r2);
  }));
  G2.c.name = `create:start`, G2.measure();
  let K2 = c2 - y2 - f2.b - G2.mh, q2 = h2 ? tt2 : Math.min(b2, creationUnits(n2, 220, 220 * v2)), J2 = genderHeight, Y2 = a2.add(new I(n2, { abs: { x: 0, y: 0 }, w: q2, h: J2, dir: `row`, gap: 0 })), st2 = 6 * v2, ct2 = (q2 - st2) / 2, ft2 = Y2.add(new L(n2, { abs: { x: 0, y: 0 }, w: q2, h: J2 }, (e3, t3, n3, i3) => {
    let a3 = i3 * 0.32, o3 = (n3 - st2 * t3) / 2, s2 = r2.appearance.gender === `nu`, c3 = (t4, n4) => {
      e3.beginPath(), e3.moveTo(t4 + a3 + n4, n4), e3.lineTo(t4 + o3 - n4, n4), e3.lineTo(t4 + o3 - a3 - n4, i3 - n4), e3.lineTo(t4 + n4, i3 - n4), e3.closePath();
    }, l2 = (n4, r3) => {
      if (!r3) {
        c3(n4, 1 * t3), e3.fillStyle = `rgba(12,20,40,0.62)`, e3.fill();
        return;
      }
      e3.save(), e3.shadowColor = `rgba(90,150,255,0.55)`, e3.shadowBlur = 10 * t3, c3(n4, 1 * t3), e3.fillStyle = `#244277`, e3.fill(), e3.restore();
      let a4 = e3.createLinearGradient(n4, 0, n4 + o3, 0);
      a4.addColorStop(0, `#20396c`), a4.addColorStop(0.5, `#4d7ccc`), a4.addColorStop(1, `#20396c`), c3(n4, 1 * t3), e3.fillStyle = a4, e3.fill();
      let s3 = e3.createLinearGradient(0, 0, 0, i3);
      s3.addColorStop(0, `rgba(255,255,255,0.28)`), s3.addColorStop(0.45, `rgba(255,255,255,0.04)`), s3.addColorStop(1, `rgba(0,0,0,0.18)`), c3(n4, 1 * t3), e3.fillStyle = s3, e3.fill(), c3(n4, 1 * t3), e3.lineWidth = 1.2 * t3, e3.strokeStyle = `rgba(255,214,140,0.9)`, e3.stroke();
    };
    l2(0, !s2), l2(o3 + st2 * t3, s2);
  }, 2)), pt2 = [`nam`, `nu`].map((e3, t3) => {
    let i3 = Y2.add(new I(n2, { abs: { x: t3 * (ct2 + st2), y: 0 }, w: ct2, h: J2, dir: `row`, align: `center`, justify: `center` })), a3 = i3.add(new F(n2, {}, { px: creationFont(n2, 14, n2.fs(h2 || g2 ? `sm` : `md`)), weight: 800, color: `#ffffff`, halo: `rgba(6,12,28,0.5)`, stroke: 2 }, T(`ui.create.gender.${e3}`)));
    return i3.c.name = `create:gender:${e3}`, i3.onTap(() => {
      r2.appearance.gender = e3;
    }), { gd: e3, p: i3, l: a3 };
  });
  h2 ? (G2.lay.abs = { x: (o2 - tt2) / 2, y: K2 }, Y2.lay.abs = { x: (o2 - q2) / 2, y: K2 - 10 * v2 - J2 }) : (G2.lay.abs = { x: x2, y: K2 }, Y2.lay.abs = { x: x2 + b2 - q2, y: K2 - 10 * v2 - J2 }), O2.measure(), profileBox.lay.h = ae2.lay.h = Math.min(O2.mh, profileMaxHeight);
  let vt2 = h2 ? 0 : et2 - 120 * v2, St2 = h2 ? o2 : x2 + 30 * v2, Z2 = h2 ? Y2.lay.abs.y - 34 * v2 : c2 - f2.b, Ct2 = h2 ? Math.max(c2 * 0.17 + f2.t, Z2 - 520 * v2) : 40 * v2 + f2.t, wt2 = h2 ? o2 / 2 : (vt2 + St2) / 2;
  e2.cast.place({ x: vt2 * n2.k, y: Ct2 * n2.k, w: (St2 - vt2) * n2.k, h: (Z2 - Ct2) * n2.k, fx: h2 ? 0.5 : 0.64, bx: h2 ? 0.84 : 0.22, hf: h2 || g2 ? 0.94 : 0.9, hb: h2 ? 0.72 : 0.76 }, n2.k);
  let Tt2 = Math.round(creationUnits(n2, 240, (h2 ? 220 : g2 ? 210 : 260) * v2)), Et2 = { r: be.md, fill: [[0, `rgba(22,34,64,0.72)`], [1, `rgba(10,16,34,0.8)`]] }, Q = a2.add(new ve(n2, { abs: { x: 0, y: 0 }, w: Tt2, dir: `row`, align: `center`, justify: `center`, gap: 2, pad: [1, 4, 1, 8] }, `create-plate`, Et2)), Dt = Q.add(new Ie(n2, { grow: 1, shrink: 1 }, { value: r2.name, maxlength: 24, size: `md`, align: `center`, weight: 800, placeholder: T(`ui.create.namePlaceholder`), bare: true, ink: [`#ffffff`, `rgba(210,220,240,0.6)`], ...i2.mode === `phone` ? { fs: `lg` } : {}, onInput: (e3) => {
    r2.name = e3, Ot = ``;
  }, onEnter: () => {
    it(3, r2) && !r2.busy && ot(r2);
  } })), Ot = r2.name;
  Q.add(mt(n2, () => {
    ke(), r2.name = Ot = ut(r2.appearance.gender), Dt.value = r2.name, ie.touch || Dt.focus();
  }));
  Q.c.name = `create:name`, Dt.c.name = `create:name-input`;
  let { chip: $, text: kt } = Fe(n2, { abs: { x: 0, y: 0 } }, { px: creationFont(n2, 12, h2 ? n2.fs(`sm`) : n2.fs(`md`)), wrap: h2 ? o2 - 64 : Tt2 + 160 });
  a2.add($);
  let At = () => {
    Q.measure(), $.measure(), W2.measure();
    let e3 = (h2 ? Y2.lay.abs.y - 8 * v2 : c2 - 10 * v2 - f2.b) - Q.mh - 4 * v2;
    Q.lay.abs = { x: wt2 - Q.mw / 2, y: e3 }, $.lay.abs = { x: wt2 - $.mw / 2, y: e3 - $.mh - 6 }, W2.lay.abs = { x: wt2 - W2.mw / 2, y: ($.shown ? $.lay.abs.y : e3) - W2.mh - 2 }, n2.dirty();
  }, jt = () => {
    let e3 = r2.sect, i3 = u[e3];
    de2(fe.sect(e3)), w(`sect/crest-${e3}`) && ce2.src(`create:crest:${e3}`, C(`sect/crest-${e3}`)), N() || (j2.c.setAlpha(0.3), t2.tweens.add({ targets: j2.c, alpha: 1, duration: 200, ease: `Cubic.easeOut` })), ye2.text = D(`content.sect.${e3}.weapon`, i3.weapon), Se2.set(i3.profile.doKho);
    let a3 = ht(e3).slice(1);
    we2.forEach((e4, t3) => {
      e4.text = a3[t3] ?? ``, e4.parent.shown = !!a3[t3];
    });
    let o3 = d(e3).filter((e4) => e4.type !== `passive`);
    ze2.forEach((e4, t3) => {
      let n3 = o3[t3];
      e4.id = n3?.id ?? ``, e4.ic.name(n3?.icon ?? ``), e4.n.shown = !!n3;
    });
    for (let [t3, n3] of Qe2) {
      let r3 = t3 === e3;
      n3.bg.set(r3), n3.l.style(r3 ? { color: P.navy950, halo: void 0, stroke: 0 } : { color: `#ffffff`, halo: `rgba(6,12,28,0.6)`, stroke: 2 });
    }
    Ft(), n2.dirty();
  }, Mt = null, Nt = () => {
    let e3 = r2.sectEl || u[r2.sect].element, i3 = H.indexOf(e3), a3 = Ke2(i3) + (z2 - qe2) / 2;
    if (Mt?.remove(), V2.lay.abs.y === 0 || N()) V2.lay.abs = { ...V2.lay.abs, y: a3 };
    else {
      let e4 = { y: V2.lay.abs.y };
      Mt = t2.tweens.add({ targets: e4, y: a3, duration: 180, ease: `Cubic.easeOut`, onUpdate: () => {
        V2.lay.abs = { ...V2.lay.abs, y: e4.y }, n2.dirty();
      } });
    }
    for (let [t3, n3] of Je2) n3.c.setAlpha(t3 === e3 ? 1 : 0.82);
    $e2(e3);
  };
  m2.push(() => Mt?.remove());
  let Pt = () => {
    ft2.update(r2.appearance.gender);
    for (let e3 of pt2) e3.l.style({ color: e3.gd === r2.appearance.gender ? `#ffffff` : `rgba(225,232,248,0.62)` });
    n2.dirty();
  }, Ft = () => {
    let e3 = rt(r2), t3 = it(3, r2), n3 = dt(r2), i3 = e3 ? lt(r2) : r2.error;
    G2.set({ text: e3 ? at(r2) : T(`ui.create.start`), disabled: !t3 && !r2.busy, busy: r2.busy, reason: i3 || n3 || void 0 }), W2.text = r2.busy ? `` : i3, W2.shown = !!W2.text, kt.text = n3, $.shown = !!n3, Q.setSkin(n3 ? `create-plate-bad` : `create-plate`, n3 ? { ...Et2, border: [2, `#ff6b5e`] } : Et2), Dt.invalid = !!n3, At();
  };
  function It(e3) {
    if (r2.sectEl === e3) return;
    r2.sectEl = e3;
    let t3 = X(e3);
    !t3.includes(r2.sect) && t3[0] && (r2.sect = t3[0]), r2.el = u[r2.sect].element;
  }
  function Lt(e3) {
    r2.sect = e3, r2.el = u[e3].element;
  }
  return m2.push(R(() => r2.sectEl, Nt)), m2.push(R(() => r2.sect, () => {
    jt(), e2.onArt(`sect`);
  })), m2.push(R(() => `${r2.sect}|${r2.appearance.gender}`, () => e2.cast.set(r2.sect, r2.appearance.gender))), m2.push(R(() => r2.appearance.gender, (e3) => {
    Pt(), r2.name === Ot && (r2.name = Ot = ut(e3), Dt.value = r2.name);
  })), m2.push(R(() => `${r2.name}|${r2.busy}|${r2.error}|${r2.nameErr}`, Ft)), At(), { stop: () => {
    for (let e3 of m2) e3();
  }, heroAt: () => ({ x: wt2, y: (Ct2 + Z2) * 0.45 }), typing: () => Dt.focused };
}
var Z = {}, Ct = { cast: 1, ui: 10 };
function wt(e2) {
  let t2 = getComputedStyle(document.documentElement), n2 = (n3) => (parseFloat(t2.getPropertyValue(n3)) || 0) / e2;
  return { t: n2(`--safe-top`), b: n2(`--safe-bottom`), l: n2(`--safe-left`), r: n2(`--safe-right`) };
}
function Tt(e2) {
  Z.onGame?.(e2.game);
  let t2 = Z.init, n2 = new He();
  t2?.sect && (n2.sect = t2.sect), t2?.origin && (n2.origin = t2.origin), n2.el = t2?.el ?? u[n2.sect].element, n2.sectEl = u[n2.sect].element, !X(n2.sectEl).includes(n2.sect) && X(n2.sectEl)[0] && (n2.sect = X(n2.sectEl)[0]), n2.name = ut(n2.appearance.gender);
  let r2 = se(), i2 = wt(r2), a2 = new Ce(e2, { screen: true, stage: true, depth: Ct.ui, place: () => [0, 0], lay: {} }), o2 = a2.k, s2 = () => {
    let t3 = e2.scale.width / o2, n3 = e2.scale.height / o2, a3 = ie.narrow, s3 = O.max / r2, c3 = Math.min(O.h, O.vv || O.h) / r2, l3 = a3 && O.w > O.max, u2 = et(a3, l3, t3, n3), d3 = tt(u2, t3), f3 = W(u2, d3);
    return { W: t3, H: n3, pick: r2, maxH: s3, visH: c3, narrow: a3, touch: ie.touch, land: l3, mode: u2, dockW: d3, shiftX: f3, stele: nt(u2, t3, n3, f3), tallArt: u2 === `phone` || u2 === `tall`, sf: i2 };
  }, c2 = s2(), l2 = (e3 = n2.sect) => le(e3, c2.tallArt), d2 = new Re(e2, { art: l2(), veil: c2.tallArt ? `none` : `column`, motes: `#ffe39a`, narrowFocus: c2.tallArt ? [0.5, 0.2] : [0.6, 0.5], fadeMs: 450 }, 0), f2 = new ze(e2, Ct.cast), p2, m2 = false, h2 = [], g2 = () => ({ x: c2.W / 2, y: c2.H * 0.4 }), _2 = () => false, v2 = performance.now(), y2 = false, b2 = () => Math.round((performance.now() - v2) / 100) / 10, S2 = () => U.forEach((e3, t3) => ee(`role_create_step`, { step_name: `step_${e3}`, selected_id: [void 0, n2.el ?? void 0, n2.sect, void 0][t3], duration_sec: t3 === 3 ? b2() : 0, is_completed: x(true) })), C2 = () => {
    y2 || (y2 = true, ee(`role_create_step`, { step_name: `step_sect`, selected_id: void 0, duration_sec: b2(), is_completed: x(false) }));
  };
  function w2() {
    for (let e3 of h2) e3();
    h2 = [], ke(), a2.top.clear(), c2 = s2();
    let { W: t3, H: r3 } = c2;
    a2.top.lay.w = t3, a2.top.lay.h = r3;
    let i3 = () => a2.top.add(new I(a2, { abs: { x: 0, y: 0 }, w: t3, h: r3 })), o3 = i3(), u2 = i3(), p3 = i3();
    d2.set({ art: l2(), veil: c2.tallArt ? `none` : `column`, narrowFocus: c2.tallArt ? [0.5, 0.2] : [0.6, 0.5] });
    let m3 = pt(a2, u2, c2, 0, { back: () => {
    }, logout: () => void de(), go: () => {
    }, headOn: false, pips: false }), v3 = St({ scene: e2, root: a2, s: n2, g: c2, layer: o3, top: m3, cast: f2, onArt: () => {
      d2.set({ art: l2() }), ne2();
    } });
    g2 = v3.heroAt, _2 = v3.typing, h2.push(v3.stop), h2.push(R(() => n2.engraving, (e3) => {
      e3 && re2(p3);
    })), a2.layout(true);
  }
  function ne2() {
    let t3 = X(u[n2.sect].element);
    for (let e3 of t3) e3 !== n2.sect && ce(te(l2(e3)));
    p2?.remove();
    let r3 = t3[(t3.indexOf(n2.sect) + 1) % t3.length];
    p2 = r3 && r3 !== n2.sect ? e2.time.delayedCall(700, () => f2.prepare(r3)) : void 0;
  }
  function re2(t3) {
    let { x: r3, y: i3 } = g2(), s3 = t3.add(new I(a2, { abs: { x: r3, y: i3 }, w: 1, h: 1 }));
    if (N()) return;
    let l3 = (e3, t4) => s3.add(new L(a2, { abs: { x: -e3 / 2, y: -e3 / 2 }, w: e3, h: e3 }, t4, 4)), u2 = l3(360, (e3, t4, n3) => {
      let r4 = e3.createRadialGradient(n3 / 2, n3 / 2, 0, n3 / 2, n3 / 2, n3 / 2);
      r4.addColorStop(0, `#ffffff`), r4.addColorStop(0.25, `rgba(255,255,255,0.7)`), r4.addColorStop(0.45, `rgba(255,246,216,0.35)`), r4.addColorStop(0.66, `rgba(255,246,216,0)`), r4.addColorStop(1, `rgba(255,246,216,0)`), e3.fillStyle = r4, e3.fillRect(0, 0, n3, n3);
    }), d3 = l3(160, (e3, t4, n3) => {
      e3.lineWidth = 3 * t4, e3.strokeStyle = `rgba(255,255,255,0.9)`, e3.beginPath(), e3.arc(n3 / 2, n3 / 2, n3 / 2 - 1.5 * t4, 0, Math.PI * 2), e3.stroke();
    }), f3 = (e3, t4, n3) => {
      e3.c.setScale(t4), e3.lay.dx = n3 * (1 - t4) / 2, e3.lay.dy = n3 * (1 - t4) / 2, a2.dirty();
    }, p3 = { t: 0 }, m3 = { t: 0 };
    e2.tweens.add({ targets: p3, t: 1, duration: 1200, ease: `Quad.easeOut`, onUpdate: () => {
      f3(u2, 0.3 + 0.9 * p3.t, 360), u2.c.setAlpha(p3.t < 0.2 ? p3.t / 0.2 : 1 - (p3.t - 0.2) / 0.8);
    } }), e2.tweens.add({ targets: m3, t: 1, delay: 100, duration: 1e3, ease: `Cubic.easeOut`, onUpdate: () => {
      f3(d3, 0.4 + 2.4 * m3.t, 160), d3.c.setAlpha(0.9 * (1 - m3.t));
    } });
    let h3 = Math.min(64, Math.max(34, 6 * c2.W / 100)) * o2, _3 = s3.add(new Ee(a2, {}, { px: h3, weight: 700, color: `#ffffff`, halo: P.navy900, stroke: 7, shadowY: 4 }, 1.3, 0, n2.name));
    _3.measure(), _3.lay.abs = { x: -_3.mw / 2, y: -_3.mh / 2 };
    let v3 = { t: 0 };
    e2.tweens.add({ targets: v3, t: 1, duration: 600, ease: `Back.easeOut`, onUpdate: () => {
      let e3 = 1.35 - 0.35 * v3.t;
      _3.c.setScale(e3).setAlpha(Math.min(1, v3.t * 1.5)), _3.lay.dx = _3.mw * (1 - e3) / 2, _3.lay.dy = _3.mh * (1 - e3) / 2, a2.dirty();
    } });
  }
  ce(te(l2()), true).then(() => {
    if (m2) return;
    let e3 = n2.appearance.gender, t3 = e3 === `nam` ? `nu` : `nam`;
    ne2(), A(q(2, e3, c2.tallArt, c2.mode === `land`)), A(J(t3));
  }), w2();
  let T2 = [];
  T2.push(R(() => n2.engraving, (e3) => {
    e3 && !y2 && (y2 = true, S2());
  })), addEventListener(`pagehide`, C2), T2.push(() => {
    removeEventListener(`pagehide`, C2), C2();
  }), T2.push(R(() => `${n2.sect}|${n2.appearance.gender}`, () => {
    n2.view = 0;
  })), T2.push(we(() => !!je(), false));
  let E2 = (e3) => {
    if (e3.key === `Escape`) {
      je() && (ke(), e3.preventDefault());
      return;
    }
    e3.key !== `Enter` || e3.repeat || !it(3, n2) || n2.busy || je() || (e3.preventDefault(), ot(n2));
  };
  addEventListener(`keydown`, E2), N() || (a2.holder.setAlpha(0), e2.tweens.add({ targets: a2.holder, alpha: 1, duration: 220, ease: `Cubic.easeOut` }));
  let D2 = Ne(e2), ae2 = () => {
    for (let t3 of e2.children.list) {
      let e3 = t3.cameraFilter;
      if (e3 !== ~D2.top.id && e3 !== ~D2.main.id) continue;
      let n3 = (t3.depth ?? 0) >= 8999 ? D2.top : D2.main;
      e3 !== ~n3.id && D2.give(t3, n3);
    }
  };
  e2.events.on(Ve.Scenes.Events.PRE_RENDER, ae2);
  let k2 = () => a2.layout();
  e2.events.on(Ve.Scenes.Events.UPDATE, k2);
  let oe2 = null, j2 = `${e2.scale.width}x${O.w}`, ue2 = () => {
    oe2?.remove(), oe2 = e2.time.delayedCall(60, () => {
      let t3 = `${e2.scale.width}x${O.w}`;
      t3 === j2 && _2() || (j2 = t3, w2(), d2.resize());
    });
  };
  return e2.scale.on(`resize`, ue2), () => {
    m2 = true, p2?.remove();
    for (let e3 of [...h2, ...T2]) e3();
    oe2?.remove(), removeEventListener(`keydown`, E2), e2.events.off(Ve.Scenes.Events.PRE_RENDER, ae2), e2.events.off(Ve.Scenes.Events.UPDATE, k2), e2.scale.off(`resize`, ue2), f2.destroy(), d2.destroy(), a2.destroy();
  };
}
var Et = { id: `create`, make: Tt };
export { Z as createHooks, Et as screen };
