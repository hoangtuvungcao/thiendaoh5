//! The active horn composer's public word lists and normalization rules.
//! Kept on the server too: bypassing compose.js must not bypass its checks.
use regex::Regex;
use serde_json::Value;
use std::sync::OnceLock;
use unicode_normalization::{char::is_combining_mark, UnicodeNormalization};

const VULGAR: &str = "địt*.dit.dit me*.dit con*.dit cu.đit*.djt*.đjt*.loz.dkm.đkm.cặk.đụ.đéo.deo me.lồn.buồi.cặc.đm.đmm.dmm.đcm.dcm.vcl.vkl.vcc.clm.cmm.đĩ.óc chó.oc cho.mẹ mày.thằng chó.chó chết.đù má.đậu má.mả mẹ.*fu~ck*.fck.fuk.fuking.fvck*.phuck*.fack.motherfuck*.sh~it*.*bi~tch*.biatch*.cu~nt*.dick.dicks.dickhead.pu~ssy.pussies.ass~hole*.bas~tard*.whore*.slut*.*nig~ger*.*nig~ga*.*fag~got*.fag.fags.retard*.wanker*.bullshit.anjir.anjg.bangsat.*kontol*.kntl.me~mek.*ngentot*.entot.goblok.tolol.bajingan.jan~cok.jan~cuk.pepek.perek.lonte.kam~pret.babi lu.操你.肏.屄.傻逼.傻屄.煞笔.沙比.他妈的.他媽的.他吗的.草泥马.草泥馬.草你妈.草你媽.操尼玛.婊子.鸡巴.雞巴.狗日.幹你娘.干你娘.靠北.機掰.王八蛋.贱人.賤人.cnm.nmsl.tmd.死ね.クソ野郎.糞野郎.くそやろう.ちんこ.まんこ.きちがい.ファック.ビッチ.カス野郎.씨발.씨이발.씨팔.ㅅㅂ.ㅆㅂ.병신.ㅂㅅ.좆.개새끼.개색끼.개새기.개색기.존나.ㅈㄴ.썅.닥쳐.지랄.미친놈.미친년.미친 놈.미친 년.ควย.คอวอยอ.เหี้ย.สัส.เย็ด.ไอ้สัตว์.ไอ้ส้นตีน.ระยำ.ชิบหาย.แม่ง.อีดอก.ไอ้เวร.กะหรี่.khựa.chệt.chink*.jap.japs.ching chong.zipperhead*.slant eye*.towelhead*.raghead*.sandnigger*.spic.spics.kike*.wetback*.paki.dog eater*.yellow monkey*.cokin.cina babi.dasar cina.monyet papua.小日本.日本鬼子.高丽棒子.韩国棒子.高麗棒子.韓國棒子.越南猴.黑鬼.支那.倭奴.东亚病夫.東亞病夫.台巴子.チャンコロ.シナ人.チョン公.バカチョン.ジャップ.クロンボ.짱깨.짱개.쪽바리.쪽발이.왜놈.깜둥이.똥남아.섬숭이.조센징.ไอ้ยุ่น.ไอ้เจ๊ก.ไอ้ญวน.ไอ้ลาว.ไอ้เขมร.ไอ้มืด.ไอ้แขก.ไอ้พม่า.เจ๊กตาตี่";
const POLITIC: &str = "phản động.phan dong.việt tân.viet tan.đảng cộng sản.dang cong san.đả đảo.biểu tình.bieu tinh.cờ vàng.đa đảng.chống đảng.chống phá nhà nước.bò đỏ.tàu cộng.communist party.ccp.tiananmen.free tibet.free taiwan.taiwan independence.hong kong independence.*hitler*.nazi.nazis.heil.isis.jihad*.pki.khilafah.papua merdeka.komunis.六四事件.八九六四.天安门.天安門.法轮功.法輪功.台独.台獨.藏独.藏獨.疆独.疆獨.港独.港獨.习近平.習近平.习大大.習大大.共产党.共產黨.毛泽东.毛澤東.打倒共.反共.天皇制.ネトウヨ.パヨク.在日特権.靖国参拝.빨갱이.일베.김정은.북괴.종북.ล้มเจ้า.ล้มสถาบัน.ปฏิรูปสถาบัน.สามกีบ.สลิ่ม";
const EXCEPTIONS: &[&str] = &[
    "moby dick",
    "chink in the armor",
    "chink in his armor",
    "chink in her armor",
    "chink in their armor",
    "chink in my armor",
    "chink in your armor",
    "chink in the armour",
    "retardant",
    "retardation",
    "shiitake",
    "shitara",
    "snigger",
    "niggard",
    "hạt óc chó",
    "quả óc chó",
    "hat oc cho",
    "qua oc cho",
    "chó chết đuối",
    "平台独",
    "平臺獨",
    "宝藏独",
    "寶藏獨",
    "舞台独",
    "舞台獨",
    "港独家",
    "港獨家",
    "藏独特",
    "藏獨特",
    "疆独特",
    "疆獨特",
    "违反共",
    "違反共",
    "打倒共同",
    "靠北边",
    "靠北邊",
    "靠北的位置",
    "靠北的方向",
    "靠北方",
    "死ねない",
    "死ねなかった",
    "แกงกะหรี่",
    "กะหรี่ปั๊บ",
    "ผงกะหรี่",
    "ข้าวกะหรี่",
    "กะหรี่ไก่",
    "แม่งาน",
    "แม่งาม",
    "แม่งู",
    "ขนมสลิ่ม",
    "ล้มเจ้าป่า",
    "สัสดี",
    "매일베",
];

pub(super) fn invisible(c: char) -> bool {
    matches!(c as u32, 0..=0x1f | 0x7f | 0xad | 0x34f | 0x115f | 0x1160 | 0x180e
        | 0x200b..=0x200f | 0x202a..=0x202e | 0x2060..=0x2064 | 0x2066..=0x2069
        | 0x3164 | 0xfeff | 0xffa0)
}

fn homoglyph(c: char) -> &'static str {
    match c {
        'а' | 'α' | 'ɑ' | 'ᴀ' => "a",
        'в' | 'β' | 'ʙ' => "b",
        'е' | 'ε' | 'ᴇ' => "e",
        'о' | 'ο' | 'ᴏ' | 'ø' => "o",
        'р' | 'ρ' | 'ᴘ' => "p",
        'с' | 'ᴄ' => "c",
        'у' | 'ʏ' => "y",
        'х' | 'χ' => "x",
        'к' | 'κ' | 'ᴋ' => "k",
        'м' | 'ᴍ' => "m",
        'н' | 'һ' | 'ʜ' => "h",
        'т' | 'τ' | 'ᴛ' => "t",
        'і' | 'ι' | 'ı' | 'ɪ' => "i",
        'ј' | 'ᴊ' => "j",
        'ѕ' | 'ς' | 'ſ' | 'ꜱ' => "s",
        'ԁ' | 'ð' | 'ᴅ' => "d",
        'ɡ' | 'ɢ' => "g",
        'η' | 'ɴ' => "n",
        'μ' | 'υ' | 'ᴜ' => "u",
        'ν' | 'ᴠ' => "v",
        'ω' | 'ᴡ' => "w",
        'ƒ' | 'ꜰ' => "f",
        'ł' | 'ʟ' => "l",
        'ß' => "ss",
        'ʀ' => "r",
        'ᴢ' => "z",
        _ => "",
    }
}

fn is_cjk(c: char) -> bool {
    static RE: OnceLock<Regex> = OnceLock::new();
    RE.get_or_init(|| Regex::new(r"[\p{Han}\p{Hiragana}\p{Katakana}\p{Thai}ー゙゚]").unwrap())
        .is_match(c.encode_utf8(&mut [0; 4]))
}
fn is_hangul(c: char) -> bool {
    static RE: OnceLock<Regex> = OnceLock::new();
    RE.get_or_init(|| Regex::new(r"\p{Hangul}").unwrap())
        .is_match(c.encode_utf8(&mut [0; 4]))
}

fn normalized(raw: &str, pipe_as_i: bool) -> String {
    let lower = raw
        .chars()
        .filter(|&c| !invisible(c))
        .collect::<String>()
        .nfkc()
        .collect::<String>()
        .to_lowercase();
    let mut prior = '\0';
    let kept = lower
        .nfd()
        .filter(|&c| {
            if !is_combining_mark(c) {
                prior = c;
                return true;
            }
            // The composer preserves Vietnamese vowel accents in its primary view.
            !matches!(c as u32, 0x300..=0x36f | 0x1ab0..=0x1aff | 0x1dc0..=0x1dff
            | 0x20d0..=0x20ff | 0xfe20..=0xfe2f)
                || ("aeiouy".contains(prior)
                    && matches!(c as u32, 0x300..=0x303 | 0x306 | 0x309 | 0x31b | 0x323))
        })
        .collect::<String>()
        .nfc()
        .collect::<String>();
    let mut mapped = String::new();
    for c in kept.chars() {
        let h = homoglyph(c);
        if !h.is_empty() {
            mapped.push_str(h);
        } else if matches!(c as u32, 0x3041..=0x3096) {
            mapped.push(char::from_u32(c as u32 + 96).unwrap());
        } else {
            mapped.push(c);
        }
    }
    let chars: Vec<_> = mapped.chars().collect();
    let mut result = String::new();
    for (i, c) in chars.iter().copied().enumerate() {
        result.push(match c {
            '0' => 'o',
            '1' => 'i',
            '3' => 'e',
            '4' | '@' => 'a',
            '5' | '$' => 's',
            '!' | '|'
                if pipe_as_i
                    && i > 0
                    && chars[i - 1].is_alphabetic()
                    && chars.get(i + 1).is_some_and(|c| c.is_alphabetic()) =>
            {
                'i'
            }
            c => c,
        });
    }
    // Merge runs of individually separated letters, preserving Hangul spaces.
    static SINGLE: OnceLock<Regex> = OnceLock::new();
    let re = SINGLE.get_or_init(|| Regex::new(r"(?:\p{L}[^\p{L}\p{N}\p{M}]+)+\p{L}").unwrap());
    let mut collapsed = String::new();
    let mut end = 0;
    for m in re.find_iter(&result) {
        let left_ok = result[..m.start()]
            .chars()
            .next_back()
            .is_none_or(|c| !c.is_alphanumeric() && !is_combining_mark(c));
        let right_ok = result[m.end()..]
            .chars()
            .next()
            .is_none_or(|c| !c.is_alphanumeric() && !is_combining_mark(c));
        if !left_ok || !right_ok {
            continue;
        }
        collapsed.push_str(&result[end..m.start()]);
        let mut previous = '\0';
        for c in m.as_str().chars() {
            if c.is_alphanumeric()
                || is_combining_mark(c)
                || (c.is_whitespace() && matches!(previous as u32, 0xac00..=0xd7a3))
            {
                collapsed.push(c);
            }
            previous = c;
        }
        end = m.end();
    }
    collapsed.push_str(&result[end..]);
    collapsed.split_whitespace().collect::<Vec<_>>().join(" ")
}

fn views(raw: &str, pipe_as_i: bool) -> [String; 4] {
    let s = normalized(raw, pipe_as_i);
    let cjk = s.chars().filter(|&c| is_cjk(c)).collect();
    let hangul = s
        .chars()
        .filter(|&c| is_hangul(c) || c == ' ')
        .collect::<String>()
        .split_whitespace()
        .collect::<Vec<_>>()
        .join(" ");
    let latin = s
        .chars()
        .map(|c| {
            if c.is_ascii() {
                return c.to_string();
            }
            static LATIN: OnceLock<Regex> = OnceLock::new();
            if LATIN
                .get_or_init(|| Regex::new(r"\p{Latin}").unwrap())
                .is_match(c.encode_utf8(&mut [0; 4]))
            {
                c.to_string()
                    .nfd()
                    .filter(|&c| !is_combining_mark(c))
                    .collect()
            } else {
                c.to_string()
            }
        })
        .collect::<String>();
    [s, cjk, hangul, latin]
}

struct Word {
    kind: &'static str,
    view: usize,
    re: Regex,
    left_boundary: bool,
    right_boundary: bool,
}
struct Filter {
    words: Vec<Word>,
    exceptions: [Vec<String>; 4],
}

fn repeat_pattern(text: &str) -> String {
    let mut out = String::new();
    let mut chars = text.chars().peekable();
    while let Some(c) = chars.next() {
        let mut n = 1;
        while chars.peek() == Some(&c) {
            chars.next();
            n += 1;
        }
        out.push_str(&regex::escape(&c.to_string()));
        if n == 1 {
            out.push('+');
        } else {
            out.push_str(&format!("{{{n},}}"));
        }
    }
    out
}

fn compile_words(words: impl IntoIterator<Item = (&'static str, String)>) -> Vec<Word> {
    let mut compiled = Vec::new();
    for (kind, raw) in words {
        let left = !raw.starts_with('*');
        let right = !raw.ends_with('*');
        let text = raw.trim_matches('*');
        let v = views(text, true);
        if v[0].chars().any(is_hangul) || v[0].chars().any(is_cjk) {
            let view = if v[0].chars().any(is_hangul) { 2 } else { 1 };
            if !v[view].is_empty() {
                compiled.push(Word {
                    kind,
                    view,
                    re: Regex::new(&regex::escape(&v[view])).unwrap(),
                    left_boundary: false,
                    right_boundary: false,
                });
            }
            continue;
        }
        if !v[0].chars().any(|c| c.is_alphabetic()) {
            continue;
        }
        let pattern = v[0]
            .split([' ', '~'])
            .map(repeat_pattern)
            .collect::<Vec<_>>()
            .join(r"[^\p{L}\p{N}\p{M}]?");
        if let Ok(re) = Regex::new(&pattern) {
            compiled.push(Word {
                kind,
                view: 0,
                re,
                left_boundary: left,
                right_boundary: right,
            });
        }
        if v[0].chars().all(|c| c.is_ascii_lowercase() || c == '~') {
            if let Ok(re) = Regex::new(&repeat_pattern(&v[0].replace('~', ""))) {
                compiled.push(Word {
                    kind,
                    view: 3,
                    re,
                    left_boundary: left,
                    right_boundary: right,
                });
            }
        }
    }
    compiled
}

fn defaults() -> &'static Filter {
    static FILTER: OnceLock<Filter> = OnceLock::new();
    FILTER.get_or_init(|| {
        let words = compile_words(
            VULGAR
                .split('.')
                .map(|s| ("vulgar", s.to_string()))
                .chain(POLITIC.split('.').map(|s| ("politic", s.to_string()))),
        );
        let mut benign = EXCEPTIONS.iter().map(|s| s.to_string()).collect::<Vec<_>>();
        for a in ["一", "这", "這", "那", "每", "哪"] {
            for b in ["么", "麼", "边", "邊", "天", "些", "里", "裡"] {
                benign.push(format!("{a}支那{b}"));
            }
        }
        for a in ["体", "體", "做", "早"] {
            for b in [
                "呢", "们", "們", "也", "会", "會", "要", "去", "看", "在", "是", "说", "說", "就",
                "还", "還", "不", "有", "想", "先", "可", "跟", "和", "吗", "嗎",
            ] {
                benign.push(format!("{a}操你{b}"));
            }
        }
        let mut exceptions: [Vec<String>; 4] = Default::default();
        for s in benign {
            for (i, v) in views(&s, true).into_iter().enumerate() {
                if v.chars().any(|c| c.is_alphabetic()) {
                    exceptions[i].push(v);
                }
            }
        }
        for list in &mut exceptions {
            list.sort_by_key(|s| std::cmp::Reverse(s.len()));
            list.dedup();
        }
        Filter { words, exceptions }
    })
}

fn boundary_before(s: &str, at: usize) -> bool {
    s[..at]
        .chars()
        .next_back()
        .is_none_or(|c| !c.is_alphanumeric())
}
fn boundary_after(s: &str, at: usize) -> bool {
    s[at..].chars().next().is_none_or(|c| !c.is_alphanumeric())
}

pub(super) fn blocked(raw: &str, custom: &Value) -> anyhow::Result<Option<&'static str>> {
    let filter = defaults();
    let mut extra = Vec::new();
    for kind in ["vulgar", "politic"] {
        let Some(list) = custom.get(kind) else {
            continue;
        };
        let list = list
            .as_array()
            .filter(|l| l.len() <= 500)
            .ok_or_else(|| anyhow::anyhow!("Cấu hình lọc loa không hợp lệ."))?;
        for word in list {
            let s = word
                .as_str()
                .filter(|s| {
                    !s.is_empty() && s.chars().count() <= 40 && s.chars().any(|c| c.is_alphabetic())
                })
                .ok_or_else(|| anyhow::anyhow!("Cấu hình lọc loa không hợp lệ."))?;
            extra.push((kind, s.to_string()));
        }
    }
    let extra = compile_words(extra);
    let mut alternatives = vec![(raw.to_string(), true)];
    if raw.contains(['!', '|']) {
        alternatives.push((raw.to_string(), false));
    }
    if raw.chars().any(|c| c.is_ascii_digit()) {
        alternatives.push((
            raw.chars()
                .map(|c| if c.is_ascii_digit() { ' ' } else { c })
                .collect(),
            true,
        ));
    }
    for (raw, pipe) in alternatives {
        let mut v = views(&raw, pipe);
        for (i, s) in v.iter_mut().enumerate() {
            for benign in &filter.exceptions[i] {
                let mut masked = String::new();
                let mut last = 0;
                for (start, _) in s.match_indices(benign) {
                    let end = start + benign.len();
                    if (i == 0 || i == 3) && !boundary_after(s, end) {
                        continue;
                    }
                    masked.push_str(&s[last..start]);
                    masked.push_str(&"|".repeat(benign.chars().count()));
                    last = end;
                }
                masked.push_str(&s[last..]);
                *s = masked;
            }
        }
        for word in filter.words.iter().chain(&extra) {
            let s = &v[word.view];
            for m in word.re.find_iter(s) {
                if (!word.left_boundary || boundary_before(s, m.start()))
                    && (!word.right_boundary || boundary_after(s, m.end()))
                {
                    return Ok(Some(word.kind));
                }
            }
        }
    }
    Ok(None)
}

pub(super) fn validate(raw: &Value, custom: &Value) -> anyhow::Result<String> {
    let raw = raw
        .as_str()
        .filter(|s| s.len() <= 4096)
        .ok_or_else(|| anyhow::anyhow!("Nội dung loa không hợp lệ."))?;
    let text = raw
        .chars()
        .filter(|&c| !invisible(c))
        .collect::<String>()
        .split_whitespace()
        .collect::<Vec<_>>()
        .join(" ");
    anyhow::ensure!(!text.is_empty(), "Hãy nhập nội dung loa.");
    anyhow::ensure!(text.chars().count() <= 60, "Loa tối đa 60 ký tự.");
    static LINKS: OnceLock<Regex> = OnceLock::new();
    static CONTACTS: OnceLock<Regex> = OnceLock::new();
    let comparable = text.nfkc().collect::<String>().to_lowercase();
    anyhow::ensure!(
        !LINKS
            .get_or_init(
                || Regex::new(r"(?i)https?:|www\.|\.(com|net|vn|io|gg|me|xyz|top)\b").unwrap()
            )
            .is_match(&comparable),
        "Loa không được chứa liên kết."
    );
    anyhow::ensure!(!CONTACTS.get_or_init(|| Regex::new(r"(?i)\b(zalo|za1o|fb|facebook|face|tele|telegram|tiktok|discord)\b|\d[\d\s.\-]{6,}\d").unwrap()).is_match(&comparable), "Loa không được chứa thông tin liên hệ.");
    match blocked(&text, custom)? {
        Some("vulgar") => anyhow::bail!("Nội dung loa có từ ngữ không phù hợp."),
        Some(_) => anyhow::bail!("Nội dung loa có từ ngữ bị chặn."),
        None => Ok(text),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[test]
    fn active_composer_normalization_and_word_obfuscation_are_server_enforced() {
        for text in [
            "địt",
            "d\u{200b}km",
            "f.u.c.k",
            "FUUUCK",
            "fυck",
            "ｆｕｃｋ",
            "fück",
            "fu1ck",
            "sh!t",
            "s h i t",
            "操a你",
            "クソ野郎",
            "씨발",
        ] {
            assert!(
                validate(&json!(text), &Value::Null).is_err(),
                "accepted {text}"
            );
        }
        for text in [
            "hạt óc chó",
            "moby dick",
            "shiitake",
            "retardant",
            "平台独",
            "แกงกะหรี่",
            "Hello đồng đạo",
            "Tuyển người săn boss",
        ] {
            assert!(
                validate(&json!(text), &Value::Null).is_ok(),
                "rejected {text}"
            );
        }
        assert_eq!(
            validate(&json!("  Xin\u{200b} chào   đạo hữu "), &Value::Null).unwrap(),
            "Xin chào đạo hữu"
        );
    }

    #[test]
    fn limits_contacts_and_custom_words_cannot_be_supplied_as_client_waivers() {
        for text in [
            "",
            "\u{200b}",
            "https://abc.test",
            "ＷＷＷ.example",
            "zalo nhé",
            "09 1234 5678",
        ] {
            assert!(
                validate(&json!(text), &Value::Null).is_err(),
                "accepted {text}"
            );
        }
        assert!(validate(&json!("界".repeat(61)), &Value::Null).is_err());
        assert!(validate(&json!("đồng đạo"), &json!({"vulgar":["đồng đạo"]})).is_err());
        assert!(validate(&json!("test"), &json!({"vulgar":"invalid"})).is_err());
        assert!(validate(&json!("Hello"), &json!({"vulgar":[]})).is_ok());
    }
}
