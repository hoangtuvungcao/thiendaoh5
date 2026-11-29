//! Native Thi Đấu Môn Phái: the public calendar/rings/points/bracket contract,
//! backed by durable real-player rosters and ui_spar's nonlethal combat ledger.
use crate::state::{AppState, MapRoom, PersistentDb};
use anyhow::{ensure, Context, Result};
use rand::Rng;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::{
    collections::{BTreeMap, HashSet},
    sync::Arc,
};
use tokio::sync::{mpsc, RwLock};

#[path = "social_tournament_rewards.rs"]
mod rewards;

const KEY: &str = "sectTournament:v1";
const MAP: &str = "dienVoTruong";
const DAY: i64 = 86_400_000;
const WEEK: i64 = 7 * DAY;
const VN: i64 = 25_200_000;
const STAGES: [(&str, i64); 6] = [
    ("qual", 16),
    ("rest", 2),
    ("qf", 3),
    ("sf", 3),
    ("final", 3),
    ("honor", 3),
];
const RINGS: [(f64, f64, f64); 8] = [
    (36., 26., 6.),
    (13., 11., 5.),
    (59., 11., 5.),
    (13., 41., 5.),
    (59., 41., 5.),
    (11., 26., 5.),
    (61., 26., 5.),
    (36., 8., 5.),
];

#[derive(Clone, Copy, Debug, PartialEq)]
struct Window {
    start: i64,
    end: i64,
    phase: &'static str,
}
fn window(now: i64) -> Window {
    let local = now.saturating_add(VN);
    let mut upcoming = Vec::new();
    // Epoch day zero was Thursday. Public La(weekday,"18:50",30).
    for weekday in [3_i64, 0] {
        let offset = (weekday - 4).rem_euclid(7) * DAY + 67_800_000;
        let week = (local - offset).div_euclid(WEEK);
        for delta in [0, 1] {
            let start = (week + delta) * WEEK + offset - VN;
            let end = start + 1_800_000;
            if now < end {
                upcoming.push(Window {
                    start,
                    end,
                    phase: if now >= start {
                        "live"
                    } else if now >= start - 300_000 {
                        "announce"
                    } else {
                        "idle"
                    },
                });
            }
        }
    }
    upcoming.sort_by_key(|w| {
        (
            match w.phase {
                "live" => 0,
                "announce" => 1,
                _ => 2,
            },
            w.start,
        )
    });
    upcoming[0]
}
fn stage(start: i64, now: i64) -> (&'static str, i64, i64) {
    let mut at = start;
    for (name, minutes) in STAGES {
        let end = at + minutes * 60_000;
        if now < end {
            return (name, at, end);
        }
        at = end;
    }
    ("honor", start + 1_620_000, start + 1_800_000)
}
fn stage_index(name: &str) -> usize {
    STAGES.iter().position(|(n, _)| *n == name).unwrap_or(5)
}
fn band(level: i64) -> usize {
    match level / 9 {
        0..=3 => 0,
        4..=5 => 1,
        6..=7 => 2,
        _ => 3,
    }
}
fn unlocked(db: &PersistentDb, now: i64) -> bool {
    // Public ha() is unset on servers without a configured opening date.
    db.liveops_state
        .get("server:openedAt")
        .and_then(Value::as_i64)
        .is_none_or(|at| {
            now >= at && (now + VN).div_euclid(DAY) - (at + VN).div_euclid(DAY) + 1 >= 7
        })
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Entrant {
    aid: u64,
    name: String,
    sect: String,
    gender: String,
    realm: i64,
    level: i64,
    at: i64,
    since: i64,
    next: i64,
    pts: i64,
    win: i64,
    lose: i64,
    fought: i64,
    bye: i64,
    hp: f64,
    met: Vec<u64>,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
struct Bout {
    a: u64,
    b: u64,
    win: i8,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
struct Match {
    id: String,
    a: u64,
    b: u64,
    stage: String,
    round: usize,
    slot: usize,
    starts: i64,
    ends: i64,
    done: bool,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
struct TournamentRoom {
    id: u32,
    band: usize,
    sects: Vec<String>,
    members: BTreeMap<u64, Entrant>,
    frozen: Vec<u64>,
    bracket: Vec<Vec<Bout>>,
    matches: BTreeMap<String, Match>,
    seq: u64,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
struct Event {
    start: i64,
    end: i64,
    rooms: Vec<TournamentRoom>,
    settled: bool,
    champs: Vec<Value>,
}
#[derive(Default, Serialize, Deserialize)]
struct Book {
    events: BTreeMap<i64, Event>,
}
fn load(db: &PersistentDb) -> Result<Book> {
    let book: Book = db.liveops_state.get(KEY).map_or_else(
        || Ok(Book::default()),
        |v| serde_json::from_value(v.clone()).context("Sổ thi đấu không hợp lệ."),
    )?;
    ensure!(
        book.events.iter().all(|(id, e)| *id == e.start
            && e.end == e.start + 1_800_000
            && e.rooms.iter().all(|r| r.band < 4
                && r.members.len() <= 16
                && r.members
                    .iter()
                    .all(|(aid, p)| *aid == p.aid && *aid > 0 && p.hp.is_finite()))),
        "Sổ thi đấu không hợp lệ."
    );
    Ok(book)
}
fn save(db: &mut PersistentDb, book: &Book) -> Result<()> {
    db.liveops_state
        .insert(KEY.into(), serde_json::to_value(book)?);
    Ok(())
}
fn instance(start: i64, id: u32) -> String {
    format!("td-{start}-{id}")
}
pub(crate) fn private_instance(map: &str, inst: &str) -> bool {
    map == MAP && parse_instance(inst).is_some()
}
fn parse_instance(inst: &str) -> Option<(i64, u32)> {
    let mut parts = inst.strip_prefix("td-")?.split('-');
    let start = parts.next()?.parse().ok()?;
    let room = parts.next()?.parse().ok()?;
    (start > 0 && room > 0 && parts.next().is_none()).then_some((start, room))
}
pub(crate) fn room_instance(room: &MapRoom) -> Option<&str> {
    (room.map_id == MAP && room.line == 1)
        .then(|| {
            room.room_id
                .strip_prefix("room_dienVoTruong_")?
                .strip_suffix("_1")
        })
        .flatten()
        .filter(|i| parse_instance(i).is_some())
}
pub(crate) fn valid_instance(
    _state: &AppState,
    db: &PersistentDb,
    ch: &Value,
    map: &str,
    inst: &str,
    now: i64,
) -> bool {
    let Some((start, rid)) = parse_instance(inst).filter(|_| map == MAP) else {
        return false;
    };
    if ch["map"] != map || ch["instance"] != inst || ch["line"].as_u64().unwrap_or(1) != 1 {
        return false;
    }
    if ch["svTournament"]["event"] != start || ch["svTournament"]["room"] != rid {
        return false;
    }
    let Ok(book) = load(db) else { return false };
    book.events.get(&start).is_some_and(|e| {
        now < e.end
            && e.rooms.iter().any(|r| {
                r.id == rid
                    && ch["svTournament"]["aid"]
                        .as_u64()
                        .is_some_and(|aid| r.members.contains_key(&aid))
            })
    })
}
fn owned(ch: &Value, start: i64, rid: u32) -> bool {
    ch["map"] == MAP
        && ch["instance"] == instance(start, rid)
        && ch["svTournament"]["event"] == start
        && ch["svTournament"]["room"] == rid
}
fn current_player(
    state: &AppState,
    db: &PersistentDb,
    room: &MapRoom,
    aid: u64,
    start: i64,
    rid: u32,
) -> bool {
    room.players.values().any(|p| {
        p.account_id == aid
            && !p.tx.is_closed()
            && p.hp > 0
            && p.dead_at == 0
            && !p.meditate
            && !matches!(p.action.as_str(), "dead" | "breakthrough" | "tribulation")
            && state
                .active_sessions
                .get(&aid)
                .is_some_and(|sid| sid.value() == &p.session_id)
            && db.characters.get(&aid).is_some_and(|ch| {
                owned(ch, start, rid) && crate::ws::character_matches_room(ch, room)
            })
    })
}
fn rankings(r: &TournamentRoom) -> Vec<u64> {
    if !r.frozen.is_empty() {
        return r.frozen.clone();
    }
    let mut rows: Vec<_> = r.members.values().collect();
    rows.sort_by(|a, b| {
        b.pts
            .cmp(&a.pts)
            .then(b.win.cmp(&a.win))
            .then(b.hp.total_cmp(&a.hp))
            .then(a.at.cmp(&b.at))
            .then(a.aid.cmp(&b.aid))
    });
    rows.into_iter().map(|p| p.aid).collect()
}
fn bracket_size(n: usize) -> usize {
    if n >= 8 {
        8
    } else if n >= 3 {
        4
    } else if n >= 1 {
        2
    } else {
        0
    }
}
fn bracket_stages(size: usize) -> &'static [&'static str] {
    match size {
        8 => &["qf", "sf", "final"],
        4 => &["sf", "final"],
        2 => &["final"],
        _ => &[],
    }
}
fn make_bracket(ids: &[u64]) -> Vec<Vec<Bout>> {
    let size = bracket_size(ids.len());
    let seed: &[(usize, usize)] = match size {
        8 => &[(0, 7), (3, 4), (1, 6), (2, 5)],
        4 => &[(0, 3), (1, 2)],
        2 => &[(0, 1)],
        _ => return vec![],
    };
    let mut rounds = vec![seed
        .iter()
        .map(|(a, b)| Bout {
            a: *ids.get(*a).unwrap_or(&0),
            b: *ids.get(*b).unwrap_or(&0),
            win: -1,
        })
        .collect::<Vec<_>>()];
    let mut n = size / 4;
    while n > 0 {
        rounds.push(
            (0..n)
                .map(|_| Bout {
                    a: 0,
                    b: 0,
                    win: -1,
                })
                .collect(),
        );
        n /= 2;
    }
    for slot in 0..rounds[0].len() {
        if rounds[0][slot].b == 0 {
            rounds[0][slot].win = 0;
            let winner = rounds[0][slot].a;
            if let Some(next) = rounds.get_mut(1).and_then(|r| r.get_mut(slot / 2)) {
                if slot % 2 == 0 {
                    next.a = winner
                } else {
                    next.b = winner
                }
            }
        }
    }
    rounds
}
fn decide(r: &mut TournamentRoom, round: usize, slot: usize, winner: u64) {
    let b = &mut r.bracket[round][slot];
    if b.win >= 0 {
        return;
    }
    b.win = if winner == b.b && b.b != 0 { 1 } else { 0 };
    let winner = if b.win == 1 { b.b } else { b.a };
    if let Some(next) = r
        .bracket
        .get_mut(round + 1)
        .and_then(|v| v.get_mut(slot / 2))
    {
        if slot % 2 == 0 {
            next.a = winner
        } else {
            next.b = winner
        }
    }
}
fn finish(r: &TournamentRoom, aid: u64) -> &'static str {
    if !r
        .bracket
        .first()
        .is_some_and(|b| b.iter().any(|m| m.a == aid || m.b == aid))
    {
        return "none";
    }
    let last = &r.bracket.last().unwrap()[0];
    if last.win >= 0 && (if last.win == 1 { last.b } else { last.a }) == aid {
        return "champ";
    }
    if last.a == aid || last.b == aid {
        return "runner";
    }
    if r.bracket.len() == 3 && r.bracket[1].iter().any(|b| b.a == aid || b.b == aid) {
        "semi"
    } else if r.bracket.len() == 3 {
        "top8"
    } else {
        "semi"
    }
}
fn champion(r: &TournamentRoom) -> u64 {
    r.bracket
        .last()
        .and_then(|b| b.first())
        .filter(|b| b.win >= 0)
        .map_or(0, |b| if b.win == 1 { b.b } else { b.a })
}
fn credited(p: &Entrant) -> i64 {
    (2 * p.fought + p.bye - p.win - p.lose).max(0)
}
fn pages(p: &Entrant, place: usize, total: usize, finish: &str) -> i64 {
    if credited(p) < 3 {
        return 0;
    }
    30 + i64::from(place <= total.div_ceil(2)) * 10
        + if finish == "none" { 0 } else { 15 }
        + match finish {
            "semi" => 5,
            "runner" => 10,
            "champ" => 20,
            _ => 0,
        }
}
fn score(r: &mut TournamentRoom, m: &Match, winner: Option<u64>, meaningful: [bool; 2], now: i64) {
    let winner = if m.stage == "qual" {
        winner
    } else {
        winner.or_else(|| {
            rankings(r)
                .into_iter()
                .find(|aid| *aid == m.a || *aid == m.b)
        })
    };
    for (index, (aid, foe)) in [(m.a, m.b), (m.b, m.a)].into_iter().enumerate() {
        if let Some(p) = r.members.get_mut(&aid) {
            let won = winner == Some(aid);
            p.pts += if won { 3 } else { 1 };
            p.win += i64::from(won);
            p.lose += i64::from(!won);
            p.fought += i64::from(meaningful[index]);
            p.next = now.saturating_add(3_000);
            p.since = p.next;
            p.met.push(foe);
            if p.met.len() > 2 {
                p.met.remove(0);
            }
        }
    }
    if m.stage != "qual" {
        decide(r, m.round, m.slot, winner.unwrap_or(m.a));
    }
    if let Some(saved) = r.matches.get_mut(&m.id) {
        saved.done = true;
    }
}
fn consume(
    state: &AppState,
    db: &mut PersistentDb,
    r: &mut TournamentRoom,
    now: i64,
    start: i64,
) -> Result<()> {
    let (_, _, stage_end) = stage(start, now);
    let current = stage_index(stage(start, now).0);
    let matches: Vec<_> = r.matches.values().filter(|m| !m.done).cloned().collect();
    for m in matches {
        let mut result = crate::systems::ui_spar::take_scheduled_result(db, &m.id)?;
        if result.is_none()
            && (now >= m.ends.saturating_add(1_000)
                || current > stage_index(&m.stage)
                || now >= stage_end)
        {
            crate::systems::ui_spar::finish_scheduled(
                state,
                db,
                &m.id,
                None,
                "time",
                now.min(m.ends),
            )?;
            result = crate::systems::ui_spar::take_scheduled_result(db, &m.id)?;
            if result.is_none() {
                score(r, &m, None, [false, false], now);
                continue;
            }
        }
        if let Some(result) = result {
            score(r, &m, result.winner, result.fought, now);
            for (aid, hp) in result.hp {
                if let Some(p) = r.members.get_mut(&aid) {
                    p.hp = hp;
                }
            }
        }
    }
    Ok(())
}
fn start_match(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    r: &mut TournamentRoom,
    start: i64,
    a: u64,
    b: u64,
    name: &str,
    round: usize,
    slot: usize,
    ring: usize,
    now: i64,
    ends: i64,
) -> Result<()> {
    r.seq += 1;
    let id = format!("spar-td-{start}-{}-{}", r.id, r.seq);
    let duration = (ends - now - 10_000).clamp(20_000, 120_000);
    let starts = now + 5_000;
    let end = starts + duration;
    let (x, y, radius) = RINGS[ring];
    crate::systems::ui_spar::start_scheduled(
        state,
        db,
        room,
        crate::systems::ui_spar::ScheduledRound {
            id: &id,
            owner: "thiDau",
            fighters: [a, b],
            x,
            y,
            r: radius,
            starts,
            ends: end,
        },
        now,
    )?;
    for aid in [a, b] {
        if let Some(p) = r.members.get_mut(&aid) {
            p.next = end + 3_000;
        }
    }
    r.matches.insert(
        id.clone(),
        Match {
            id,
            a,
            b,
            stage: name.into(),
            round,
            slot,
            starts,
            ends: end,
            done: false,
        },
    );
    Ok(())
}
fn qualifiers(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    r: &mut TournamentRoom,
    start: i64,
    now: i64,
    end: i64,
) -> Result<()> {
    if end - now < 30_000 {
        return Ok(());
    }
    let occupied: HashSet<_> = r
        .matches
        .values()
        .filter(|m| !m.done)
        .flat_map(|m| [m.a, m.b])
        .collect();
    let rings: HashSet<_> = r
        .matches
        .values()
        .filter(|m| !m.done && m.stage == "qual")
        .map(|m| m.slot)
        .collect();
    let mut available: Vec<_> = r
        .members
        .values()
        .filter(|p| {
            p.next <= now
                && p.win + p.lose + p.bye < 12
                && !occupied.contains(&p.aid)
                && current_player(state, db, room, p.aid, start, r.id)
                && !crate::systems::ui_spar::active(&db.characters[&p.aid], now)
        })
        .map(|p| p.aid)
        .collect();
    available.sort_by_key(|aid| (r.members[aid].since, *aid));
    for ring in (0..8).filter(|ring| !rings.contains(ring)) {
        if available.len() < 2 {
            break;
        }
        let a = available.remove(0);
        let p = &r.members[&a];
        let unpaired: Vec<_> = available
            .iter()
            .copied()
            .filter(|aid| !p.met.contains(aid) && !r.members[aid].met.contains(&a))
            .collect();
        let pool = if unpaired.is_empty() {
            available.clone()
        } else {
            unpaired
        };
        let b = *pool
            .iter()
            .min_by_key(|aid| {
                (
                    (r.members[aid].pts - p.pts).abs(),
                    rand::thread_rng().gen_range(0..1_000_u32),
                )
            })
            .unwrap();
        available.retain(|aid| *aid != b);
        start_match(
            state, db, room, r, start, a, b, "qual", 0, ring, ring, now, end,
        )?;
    }
    if let [aid] = available.as_slice() {
        let p = r.members.get_mut(aid).unwrap();
        if now - p.since >= 20_000 {
            p.bye += 1;
            p.pts += 2;
            p.since = now;
            p.next = now + 20_000;
        }
    }
    Ok(())
}
fn freeze(r: &mut TournamentRoom) {
    if r.frozen.is_empty() && !r.members.is_empty() {
        r.frozen = rankings(r);
        r.bracket = make_bracket(&r.frozen);
    }
}
fn elimination(
    state: &AppState,
    db: &mut PersistentDb,
    mut room: Option<&mut MapRoom>,
    r: &mut TournamentRoom,
    start: i64,
    now: i64,
) -> Result<()> {
    freeze(r);
    let current = stage_index(stage(start, now).0);
    let stages = bracket_stages(bracket_size(r.members.len()));
    for (round, &name) in stages.iter().enumerate() {
        if stage_index(name) > current {
            continue;
        }
        let (_, at, end) = stage(
            start,
            start
                + STAGES
                    .iter()
                    .take(stage_index(name))
                    .map(|(_, m)| m * 60_000)
                    .sum::<i64>(),
        );
        for slot in 0..r.bracket[round].len() {
            let b = r.bracket[round][slot].clone();
            if b.win >= 0 {
                continue;
            }
            if b.a == 0 || b.b == 0 {
                decide(r, round, slot, b.a.max(b.b));
                continue;
            }
            if r.matches
                .values()
                .any(|m| !m.done && m.stage == name && m.slot == slot)
            {
                continue;
            }
            if current > stage_index(name) || now >= end - 30_000 {
                let win = rankings(r)
                    .into_iter()
                    .find(|aid| *aid == b.a || *aid == b.b)
                    .unwrap_or(b.a);
                decide(r, round, slot, win);
                continue;
            }
            if now < at + 5_000 {
                continue;
            }
            let Some(live) = room.as_deref_mut() else {
                continue;
            };
            let ready = [b.a, b.b].map(|aid| current_player(state, db, live, aid, start, r.id));
            match ready {
                [true, true] => {
                    let ring = match name {
                        "qf" => [1, 2, 3, 4][slot],
                        "sf" => [5, 6][slot],
                        _ => 0,
                    };
                    start_match(
                        state, db, live, r, start, b.a, b.b, name, round, slot, ring, now, end,
                    )?;
                }
                [false, false] => {
                    let win = rankings(r)
                        .into_iter()
                        .find(|aid| *aid == b.a || *aid == b.b)
                        .unwrap_or(b.a);
                    decide(r, round, slot, win)
                }
                [a, _] => {
                    let win = if a { b.a } else { b.b };
                    let fake = Match {
                        id: String::new(),
                        a: b.a,
                        b: b.b,
                        stage: name.into(),
                        round,
                        slot,
                        starts: now,
                        ends: now,
                        done: false,
                    };
                    score(r, &fake, Some(win), [false, false], now);
                }
            }
        }
    }
    Ok(())
}
fn settle_event(state: &AppState, db: &mut PersistentDb, e: &mut Event, now: i64) -> Result<()> {
    if e.settled {
        return Ok(());
    }
    for r in &mut e.rooms {
        elimination(state, db, None, r, e.start, e.start + 1_620_000)?;
    }
    let mut titles: BTreeMap<String, (usize, u64)> = BTreeMap::new();
    for r in &e.rooms {
        let champ = champion(r);
        if champ == 0 {
            continue;
        }
        // Each room elects its best finisher for each sect; the highest band
        // elects that sect's senior disciple until the next event's honor.
        let mut sects: HashSet<&str> = HashSet::new();
        let mut ids = rankings(r);
        ids.sort_by_key(|aid| match finish(r, *aid) {
            "champ" => 0,
            "runner" => 1,
            "semi" => 2,
            "top8" => 3,
            _ => 9,
        });
        for aid in ids {
            let p = &r.members[&aid];
            if finish(r, aid) == "none" || !sects.insert(&p.sect) {
                continue;
            }
            let current = titles.entry(p.sect.clone()).or_insert((r.band, aid));
            if r.band > current.0 {
                *current = (r.band, aid);
            }
        }
    }
    let expires = window(e.end).start + 1_620_000;
    for r in &e.rooms {
        let ids = rankings(r);
        let champ = champion(r);
        let champ_name = r.members.get(&champ).map(|p| p.name.clone());
        let mut titled_sects = HashSet::new();
        let mut best_ids = ids.clone();
        best_ids.sort_by_key(|aid| match finish(r, *aid) {
            "champ" => 0,
            "runner" => 1,
            "semi" => 2,
            "top8" => 3,
            _ => 9,
        });
        let local_titles: HashSet<_> = best_ids
            .into_iter()
            .filter(|aid| {
                let p = &r.members[aid];
                finish(r, *aid) != "none" && titled_sects.insert(p.sect.clone())
            })
            .collect();
        for (index, aid) in ids.iter().enumerate() {
            let p = &r.members[aid];
            let result_finish = finish(r, *aid);
            let mut result = json!({"place":index+1,"total":ids.len(),"finish":result_finish,"win":p.win,"lose":p.lose,
                "pages":pages(p,index+1,ids.len(),result_finish),"champ":champ_name});
            let title = (local_titles.contains(aid)
                && result["pages"].as_i64().unwrap_or(0) > 0
                && expires > now)
                .then(|| {
                    if titles.get(&p.sect).is_some_and(|(_, top)| top == aid) {
                        format!(
                            "{}_{}",
                            if p.gender == "nu" { "dst" } else { "dsh" },
                            p.sect
                        )
                    } else {
                        "thuTichDeTu".into()
                    }
                });
            if let Some(title) = &title {
                result["title"] = json!(title);
            }
            if let Some(ch) = db.characters.get_mut(aid) {
                rewards::grant(
                    state,
                    ch,
                    &e.start.to_string(),
                    now,
                    expires,
                    &result,
                    title.as_deref(),
                )?;
                // shared/actRecord.js is the public lifetime activity ledger.
                // Its tournament score is wins*3 + losses (byes are only
                // qualifier points), and one activity is one complete event.
                if !ch["record"].is_object() {
                    ch["record"] = json!({});
                }
                if !ch["record"]["act"].is_object() {
                    ch["record"]["act"] = json!({});
                }
                if !ch["record"]["act"]["thiDau"].is_object() {
                    ch["record"]["act"]["thiDau"] = json!({"n":0,"w":0,"best":0,"sum":0});
                }
                let record = &mut ch["record"]["act"]["thiDau"];
                let score = p.win.saturating_mul(3).saturating_add(p.lose);
                record["n"] = json!(record["n"].as_i64().unwrap_or(0).max(0).saturating_add(1));
                record["w"] = json!(record["w"]
                    .as_i64()
                    .unwrap_or(0)
                    .max(0)
                    .saturating_add(i64::from(result_finish == "champ")));
                record["sum"] = json!(record["sum"]
                    .as_i64()
                    .unwrap_or(0)
                    .max(0)
                    .saturating_add(score));
                record["best"] = json!(record["best"].as_i64().unwrap_or(0).max(score));
                if result["pages"].as_i64().unwrap_or(0) > 0 {
                    crate::ws::record_quest_event(state, ch, "thiDau");
                }
                ch["svTournamentResult"] = json!({"event":e.start,"result":result,"sent":false});
                if ch["svTournament"]["event"] == e.start {
                    ch["svTournament"]["settled"] = json!(true);
                }
            }
        }
    }
    e.champs = titles
        .into_iter()
        .filter_map(|(sect, (_, aid))| {
            e.rooms
                .iter()
                .find_map(|r| r.members.get(&aid))
                .map(|p| json!({"sect":sect,"name":p.name,"gender":p.gender}))
        })
        .collect();
    e.settled = true;
    Ok(())
}
fn maintain(state: &AppState, db: &mut PersistentDb, book: &mut Book, now: i64) -> Result<()> {
    for event in book.events.values_mut() {
        for r in &mut event.rooms {
            consume(state, db, r, now, event.start)?;
            if now >= event.start + 960_000 {
                freeze(r);
                elimination(state, db, None, r, event.start, now)?;
            }
        }
        if now >= event.start + 1_620_000 {
            settle_event(state, db, event, now)?;
        }
    }
    // Settled rosters can be compacted; mail/result receipts stay on characters.
    let oldest = book.events.keys().rev().nth(7).copied();
    if let Some(oldest) = oldest {
        book.events.retain(|at, e| *at >= oldest || !e.settled);
    }
    Ok(())
}
fn restore_location(ch: &mut Value) {
    let back = ch["svTournament"]["back"].clone();
    ch["map"] = json!(back["map"]
        .as_str()
        .filter(|m| *m != MAP)
        .unwrap_or("vanKhe"));
    ch["instance"] = json!("");
    ch["line"] = json!(back["line"].as_u64().unwrap_or(1).max(1));
    ch["x"] = json!(back["x"].as_f64().filter(|x| x.is_finite()).unwrap_or(24.));
    ch["y"] = json!(back["y"].as_f64().filter(|x| x.is_finite()).unwrap_or(18.));
}
pub(crate) fn prepare_join(
    state: &AppState,
    db: &mut PersistentDb,
    aid: u64,
    now: i64,
) -> Result<()> {
    let mut book = load(db)?;
    maintain(state, db, &mut book, now)?;
    if let Some(ch) = db.characters.get_mut(&aid) {
        if ch["map"] == MAP && !valid_instance_book(&book, ch, now) {
            restore_location(ch);
        }
    }
    save(db, &book)
}
fn valid_instance_book(book: &Book, ch: &Value, now: i64) -> bool {
    let Some((at, rid)) = ch["instance"].as_str().and_then(parse_instance) else {
        return false;
    };
    ch["svTournament"]["event"] == at
        && ch["svTournament"]["room"] == rid
        && book.events.get(&at).is_some_and(|e| {
            now < e.end
                && e.rooms.iter().any(|r| {
                    r.id == rid
                        && ch["svTournament"]["aid"]
                            .as_u64()
                            .is_some_and(|aid| r.members.contains_key(&aid))
                })
        })
}
fn join(
    state: &AppState,
    db: &mut PersistentDb,
    room: &MapRoom,
    sid: &str,
    aid: u64,
    now: i64,
) -> Result<Value> {
    let w = window(now);
    ensure!(unlocked(db, now), "Thi đấu mở từ ngày thứ 7 của máy chủ.");
    ensure!(w.phase == "live", "Chưa đến giờ thi đấu môn phái.");
    let ch = db
        .characters
        .get(&aid)
        .context("Không tìm thấy nhân vật.")?;
    ensure!(
        crate::systems::inventory_smith::character_level(ch) >= 18,
        "Thi đấu mở từ cấp 18."
    );
    let p = room
        .players
        .get(sid)
        .filter(|p| p.account_id == aid && !p.tx.is_closed())
        .context("Đạo hữu đã rời bản đồ.")?;
    ensure!(
        state
            .active_sessions
            .get(&aid)
            .is_some_and(|s| s.value() == sid)
            && crate::ws::character_matches_room(ch, room),
        "Phiên đăng nhập đã thay đổi."
    );
    ensure!(
        p.hp > 0
            && p.dead_at == 0
            && !p.meditate
            && !matches!(p.action.as_str(), "dead" | "breakthrough" | "tribulation")
            && !crate::systems::ui_spar::active(ch, now),
        "Đạo hữu chưa sẵn sàng thi đấu."
    );
    let mut book = load(db)?;
    maintain(state, db, &mut book, now)?;
    let ch = db.characters.get(&aid).unwrap();
    let event = book.events.entry(w.start).or_insert_with(|| Event {
        start: w.start,
        end: w.end,
        rooms: vec![],
        settled: false,
        champs: vec![],
    });
    let existing = event
        .rooms
        .iter()
        .position(|r| r.members.contains_key(&aid));
    ensure!(
        existing.is_some() || stage(w.start, now).0 == "qual",
        "Vòng loại đã khóa đăng ký."
    );
    let already_here = existing.is_some_and(|i| owned(ch, w.start, event.rooms[i].id));
    ensure!(
        already_here
            || (ch["instance"].as_str().is_none_or(str::is_empty)
                && !state
                    .maps
                    .get(ch["map"].as_str().unwrap_or(""))
                    .is_some_and(|m| m["instanced"] == true)
                && !(ch["svActivity"].is_object()
                    && ch["svActivity"]["settled"] != true
                    && ch["svActivity"]["ends"].as_i64().unwrap_or(0) > now)),
        "Hãy rời hoạt động hiện tại trước."
    );
    let room_index = if let Some(index) = existing {
        index
    } else {
        ensure!(
            ch["instance"].as_str().is_none_or(str::is_empty)
                && !state
                    .maps
                    .get(ch["map"].as_str().unwrap_or(""))
                    .is_some_and(|m| m["instanced"] == true),
            "Hãy rời hoạt động hiện tại trước."
        );
        let sect = ch["sect"]
            .as_str()
            .filter(|s| state.mechanics_raw["sects"][s].is_object())
            .context("Môn phái không hợp lệ.")?;
        let level = crate::systems::inventory_smith::character_level(ch);
        let own_band = band(level);
        let faction = state.mechanics_raw["sects"][sect]["faction"].as_str();
        let mut candidates: Vec<_> = event
            .rooms
            .iter()
            .enumerate()
            .filter(|(_, r)| r.members.len() < 16 && r.band.abs_diff(own_band) <= 1)
            .filter_map(|(i, r)| {
                let own = r.sects.iter().any(|s| s == sect);
                let merge = r.sects.len() == 1
                    && r.members.len() < 4
                    && state.mechanics_raw["sects"][&r.sects[0]]["faction"].as_str() == faction;
                (own || merge).then_some((
                    !own,
                    r.band.abs_diff(own_band),
                    std::cmp::Reverse(r.members.len()),
                    i,
                ))
            })
            .collect();
        candidates.sort();
        let index = if let Some((_, _, _, index)) = candidates.first() {
            *index
        } else {
            let id = event.rooms.iter().map(|r| r.id).max().unwrap_or(0) + 1;
            event.rooms.push(TournamentRoom {
                id,
                band: own_band,
                sects: vec![sect.into()],
                members: BTreeMap::new(),
                frozen: vec![],
                bracket: vec![],
                matches: BTreeMap::new(),
                seq: 0,
            });
            event.rooms.len() - 1
        };
        let r = &mut event.rooms[index];
        if !r.sects.iter().any(|s| s == sect) {
            r.sects.push(sect.into());
        }
        r.members.insert(
            aid,
            Entrant {
                aid,
                name: ch["name"].as_str().unwrap_or("").into(),
                sect: sect.into(),
                gender: ch["gender"]
                    .as_str()
                    .or_else(|| ch["appearance"]["gender"].as_str())
                    .unwrap_or("nam")
                    .into(),
                realm: ch["realm"].as_i64().unwrap_or(2),
                level,
                at: now,
                since: now,
                next: now,
                pts: 0,
                win: 0,
                lose: 0,
                fought: 0,
                bye: 0,
                hp: 1.,
                met: vec![],
            },
        );
        index
    };
    let rid = event.rooms[room_index].id;
    let ch = db.characters.get_mut(&aid).unwrap();
    if !owned(ch, w.start, rid) {
        let back = if ch["map"] != MAP {
            json!({"map":ch["map"],"line":ch["line"],"x":p.x,"y":p.y})
        } else {
            ch["svTournament"]["back"].clone()
        };
        ch["svTournament"] = json!({"aid":aid,"event":w.start,"room":rid,"back":back,"joined":now,"settled":event.settled});
        ch["map"] = json!(MAP);
        ch["instance"] = json!(instance(w.start, rid));
        ch["line"] = json!(1);
        ch["x"] = json!(36);
        ch["y"] = json!(49);
    }
    let out = ch.clone();
    save(db, &book)?;
    Ok(out)
}
fn info(db: &PersistentDb, aid: u64, now: i64) -> Result<Value> {
    let w = window(now);
    let (name, _, end) = stage(w.start, now);
    let book = load(db)?;
    let event = book.events.get(&w.start);
    let room = event.and_then(|e| e.rooms.iter().find(|r| r.members.contains_key(&aid)));
    let mut view = json!({"unlocked":unlocked(db,now),"phase":w.phase,"startsAt":w.start,"endsAt":w.end,"stage":name,"stageEnds":end,
        "room":null,"me":null,"board":[],"bracket":[],"champs":event.filter(|e|!e.champs.is_empty()).or_else(||book.events.values().rev().find(|e|e.settled)).map_or(vec![],|e|e.champs.clone())});
    if let Some(r) = room {
        let ids = rankings(r);
        let p = &r.members[&aid];
        let current = r
            .matches
            .values()
            .find(|m| !m.done && (m.a == aid || m.b == aid));
        let state = if let Some(m) = current {
            if now < m.starts {
                "ready"
            } else {
                "fight"
            }
        } else if name == "qual" {
            if p.win + p.lose + p.bye >= 12 {
                "out"
            } else if now < p.next {
                "wait"
            } else {
                "queue"
            }
        } else if name == "rest" {
            "wait"
        } else {
            let alive = r.bracket.iter().flatten().any(|m| {
                (m.a == aid || m.b == aid)
                    && (m.win < 0 || (if m.win == 1 { m.b } else { m.a }) == aid)
            });
            if alive
                && !r.bracket.iter().flatten().any(|m| {
                    m.win >= 0 && ((m.a == aid && m.win == 1) || (m.b == aid && m.win == 0))
                })
            {
                "wait"
            } else {
                "out"
            }
        };
        view["room"] = json!({"id":r.id,"band":r.band,"n":r.members.len()});
        view["me"] = json!({"rank":ids.iter().position(|id|*id==aid).unwrap_or(0)+1,"pts":p.pts,"win":p.win,"lose":p.lose,"fought":p.fought,"bye":p.bye,"state":state,
            "foe":current.and_then(|m|r.members.get(&if m.a==aid{m.b}else{m.a})).map(|p|&p.name)});
        view["board"]=json!(ids.iter().map(|aid|{let p=&r.members[aid];json!({"name":p.name,"sect":p.sect,"gender":p.gender,"realm":p.realm,"win":p.win,"lose":p.lose,"pts":p.pts})}).collect::<Vec<_>>());
        view["bracket"]=json!(r.bracket.iter().map(|round|round.iter().map(|b|json!({"a":r.members.get(&b.a).map(|p|&p.name),"b":r.members.get(&b.b).map(|p|&p.name),"win":b.win})).collect::<Vec<_>>()).collect::<Vec<_>>());
    }
    Ok(view)
}
fn send_result(db: &mut PersistentDb, room: &MapRoom, aid: u64) {
    let Some(ch) = db.characters.get_mut(&aid) else {
        return;
    };
    let result = ch["svTournamentResult"].clone();
    if result.is_object() && result["sent"] != true {
        if let Some(p) = room
            .players
            .values()
            .find(|p| p.account_id == aid && !p.tx.is_closed())
        {
            crate::ws::send_room_msg(&p.tx, "thiDauResult", result["result"].clone());
            crate::ws::send_room_msg(&p.tx, "me", ch.clone());
            ch["svTournamentResult"]["sent"] = json!(true);
        }
    }
}
fn leave(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    aid: u64,
    now: i64,
) -> Result<Value> {
    let ch = db
        .characters
        .get(&aid)
        .context("Không tìm thấy nhân vật.")?;
    ensure!(
        ch["map"] == MAP
            && ch["instance"]
                .as_str()
                .is_some_and(|i| parse_instance(i).is_some()),
        "Không ở diễn võ trường."
    );
    let mut book = load(db)?;
    let matches: Vec<_> = book
        .events
        .values()
        .flat_map(|e| &e.rooms)
        .flat_map(|r| r.matches.values())
        .filter(|m| !m.done && (m.a == aid || m.b == aid))
        .map(|m| (m.id.clone(), if m.a == aid { m.b } else { m.a }))
        .collect();
    for (id, winner) in matches {
        crate::systems::ui_spar::finish_scheduled(state, db, &id, Some(winner), "quit", now)?;
    }
    crate::systems::ui_spar::checkpoint_room(state, db, room, now)?;
    maintain(state, db, &mut book, now)?;
    restore_location(db.characters.get_mut(&aid).unwrap());
    save(db, &book)?;
    Ok(db.characters[&aid].clone())
}
pub(crate) async fn handle(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    sid: &str,
    aid: u64,
    tx: &mpsc::UnboundedSender<String>,
    cmd: &str,
    _data: &Value,
) -> bool {
    if !matches!(
        cmd,
        "thiDauInfo" | "thiDauJoin" | "thiDauLeave" | "eventLeave"
    ) {
        return false;
    }
    if cmd == "eventLeave" {
        let db = state.db.read().await;
        if db.characters.get(&aid).is_none_or(|ch| ch["map"] != MAP) {
            return false;
        }
    }
    let now = chrono::Utc::now().timestamp_millis();
    let mut room = room_arc.write().await;
    let result = crate::ws::commit_room_change(state, &mut room, |db, room| {
        ensure!(
            state
                .active_sessions
                .get(&aid)
                .is_some_and(|s| s.value() == sid)
                && room.players.get(sid).is_some_and(|p| p.account_id == aid),
            "Phiên đăng nhập đã thay đổi."
        );
        crate::systems::ui_spar::checkpoint_room(state, db, room, now)?;
        let mut book = load(db)?;
        maintain(state, db, &mut book, now)?;
        save(db, &book)?;
        if cmd == "thiDauJoin" {
            let ch = join(state, db, room, sid, aid, now)?;
            let p = room.players.get(sid).unwrap();
            crate::ws::send_room_msg(&p.tx, "me", ch.clone());
            crate::ws::send_room_msg(
                &p.tx,
                "travel",
                json!({"map":ch["map"],"instance":ch["instance"],"line":ch["line"]}),
            );
        } else if cmd != "thiDauInfo" {
            let ch = leave(state, db, room, aid, now)?;
            let p = room.players.get(sid).unwrap();
            crate::ws::send_room_msg(&p.tx, "spar", Value::Null);
            crate::ws::send_room_msg(&p.tx, "me", ch.clone());
            crate::ws::send_room_msg(
                &p.tx,
                "travel",
                json!({"map":ch["map"],"instance":"","line":ch["line"]}),
            );
        }
        let view = info(db, aid, now)?;
        let p = room.players.get(sid).unwrap();
        crate::ws::send_room_msg(&p.tx, "thiDau", view);
        send_result(db, room, aid);
        Ok(())
    })
    .await;
    if let Err(e) = result {
        crate::ws::reject_action(tx, &e.to_string());
    }
    true
}
pub(crate) async fn tick(state: &Arc<AppState>, room_arc: &Arc<RwLock<MapRoom>>, now: i64) {
    if room_arc.read().await.map_id != MAP {
        return;
    }
    let mut room = room_arc.write().await;
    if let Err(e) = crate::ws::commit_room_change(state, &mut room, |db, room| {
        crate::systems::ui_spar::checkpoint_room(state, db, room, now)?;
        let mut book = load(db)?;
        maintain(state, db, &mut book, now)?;
        let room_key = room_instance(room).and_then(parse_instance);
        if let Some((start, rid)) = room_key {
            if let Some(e) = book.events.get_mut(&start) {
                if !e.settled {
                    if let Some(r) = e.rooms.iter_mut().find(|r| r.id == rid) {
                        let (name, _, end) = stage(start, now);
                        if name == "qual" {
                            qualifiers(state, db, room, r, start, now, end)?
                        } else {
                            elimination(state, db, Some(room), r, start, now)?;
                        }
                    }
                }
            }
        }
        save(db, &book)?;
        let aids: Vec<_> = room.players.values().map(|p| p.account_id).collect();
        for aid in aids {
            send_result(db, room, aid);
            if let Some(ch) = db.characters.get_mut(&aid) {
                if ch["map"] == MAP && !valid_instance_book(&book, ch, now) {
                    restore_location(ch);
                    for p in room.players.values().filter(|p| p.account_id == aid) {
                        crate::ws::send_room_msg(&p.tx, "me", ch.clone());
                        crate::ws::send_room_msg(
                            &p.tx,
                            "travel",
                            json!({"map":ch["map"],"instance":"","line":ch["line"]}),
                        );
                    }
                }
            }
            if let Ok(view) = info(db, aid, now) {
                for p in room.players.values().filter(|p| p.account_id == aid) {
                    crate::ws::send_room_msg(&p.tx, "thiDau", view.clone());
                }
            }
        }
        Ok(())
    })
    .await
    {
        tracing::warn!("Cannot advance sect tournament: {e}");
    }
}
pub(crate) fn can_attack(
    db: &PersistentDb,
    room: &MapRoom,
    source: u64,
    target: u64,
    now: i64,
) -> Option<bool> {
    if room.map_id != MAP {
        return None;
    }
    Some(crate::systems::ui_spar::can_attack(db, room, source, target, now) == Some(true))
}
pub(crate) fn can_support(room: &MapRoom, source: u64, target: u64) -> Option<bool> {
    (room.map_id == MAP).then_some(source == target)
}

#[cfg(test)]
#[path = "social_tournament_tests.rs"]
mod tests;

#[cfg(test)]
#[path = "social_tournament_edge_tests.rs"]
mod edge_tests;
