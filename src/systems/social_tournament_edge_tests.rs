use super::*;

fn start() -> i64 {
    chrono::DateTime::parse_from_rfc3339("2026-11-29T18:50:00+07:00")
        .unwrap()
        .timestamp_millis()
}

fn settlement_fixture(room_sizes: &[(usize, u64)]) -> (Arc<AppState>, PersistentDb, Book) {
    let state = crate::state::test_support::state();
    let mut db = PersistentDb::default();
    let mut rooms = vec![];
    let mut aid = 0;
    for (index, &(room_band, count)) in room_sizes.iter().enumerate() {
        let mut members = BTreeMap::new();
        for _ in 0..count {
            aid += 1;
            let name = format!("Entrant {aid}");
            db.characters.insert(aid, json!({"id":format!("r-{aid}"),"name":name,"sect":"thaiHu","gender":"nam","realm":6,"layer":1,
                "titles":{"own":[],"on":""},"mail":[],"svTournament":{"aid":aid,"event":start(),"room":index+1}}));
            members.insert(
                aid,
                Entrant {
                    aid,
                    name,
                    sect: "thaiHu".into(),
                    gender: "nam".into(),
                    realm: 6,
                    level: 54,
                    at: start() + aid as i64,
                    since: start(),
                    next: start(),
                    pts: 7,
                    win: 2,
                    lose: 1,
                    fought: 3,
                    bye: 0,
                    hp: 1.,
                    met: vec![],
                },
            );
        }
        rooms.push(TournamentRoom {
            id: index as u32 + 1,
            band: room_band,
            sects: vec!["thaiHu".into()],
            members,
            frozen: vec![],
            bracket: vec![],
            matches: BTreeMap::new(),
            seq: 0,
        });
    }
    let mut events = BTreeMap::new();
    events.insert(
        start(),
        Event {
            start: start(),
            end: start() + 1_800_000,
            rooms,
            settled: false,
            champs: vec![],
        },
    );
    (state, db, Book { events })
}

#[test]
fn tournament_offline_settlement_after_title_deadline_still_mails_all_earned_pages() {
    let (state, mut db, mut book) = settlement_fixture(&[(0, 2)]);
    let now = window(start() + 1_800_000).start + 1_620_001;
    maintain(&state, &mut db, &mut book, now).unwrap();
    assert!(book.events[&start()].settled);
    for ch in db.characters.values() {
        assert_eq!(ch["mail"].as_array().unwrap().len(), 1);
        assert!(ch["mail"][0]["items"][0]["qty"].as_i64().unwrap() >= 30);
        assert_eq!(ch["mail"][0]["at"], now);
        assert!(ch["svTournamentResult"]["result"]["title"].is_null());
        assert!(ch["titles"]["own"].as_array().unwrap().is_empty());
    }
    let paid = db.characters.clone();
    maintain(&state, &mut db, &mut book, now + 7 * DAY).unwrap();
    assert_eq!(db.characters, paid);
}

#[test]
fn tournament_zero_credit_never_advertises_or_grants_a_title_or_mail() {
    let (state, mut db, mut book) = settlement_fixture(&[(0, 2)]);
    for p in book.events.get_mut(&start()).unwrap().rooms[0]
        .members
        .values_mut()
    {
        p.fought = 0;
        p.win = 0;
        p.lose = 0;
        p.pts = 0;
    }
    maintain(&state, &mut db, &mut book, start() + 1_620_000).unwrap();
    for ch in db.characters.values() {
        assert_eq!(ch["svTournamentResult"]["result"]["pages"], 0);
        assert!(ch["svTournamentResult"]["result"]["title"].is_null());
        assert!(ch["mail"].as_array().unwrap().is_empty());
        assert!(ch["titles"]["own"].as_array().unwrap().is_empty());
    }
}

#[test]
fn tournament_highest_band_title_and_local_champion_awards_use_enrolled_identity() {
    let (state, mut db, mut book) = settlement_fixture(&[(0, 2), (2, 2)]);
    // Changing identity after enrollment cannot prevent every other player's
    // settlement. The award refers to the sect/gender roster that competed.
    db.characters.get_mut(&3).unwrap()["sect"] = json!("tinhLien");
    db.characters.get_mut(&3).unwrap()["gender"] = json!("nu");
    let at = start() + 1_620_000;
    maintain(&state, &mut db, &mut book, at).unwrap();
    assert_eq!(
        db.characters[&1]["svTournamentResult"]["result"]["title"],
        "thuTichDeTu"
    );
    assert_eq!(
        db.characters[&3]["svTournamentResult"]["result"]["title"],
        "dsh_thaiHu"
    );
    assert_eq!(
        db.characters[&3]["titles"]["exp"]["dsh_thaiHu"],
        window(start() + 1_800_000).start + 1_620_000
    );
    assert_eq!(book.events[&start()].champs[0]["name"], "Entrant 3");
    for ch in db.characters.values() {
        assert_eq!(ch["mail"].as_array().unwrap().len(), 1);
    }
}

#[test]
fn tournament_offline_stage_advancement_closes_passed_rounds_and_settles_once() {
    let (state, mut db, mut book) = settlement_fixture(&[(0, 8)]);
    maintain(&state, &mut db, &mut book, start() + 22 * 60_000).unwrap();
    let r = &book.events[&start()].rooms[0];
    assert_eq!(r.bracket.len(), 3);
    assert!(r.bracket[0].iter().all(|bout| bout.win >= 0));
    assert!(r.bracket[1].iter().all(|bout| bout.win < 0));
    assert!(!book.events[&start()].settled);
    maintain(&state, &mut db, &mut book, start() + 27 * 60_000).unwrap();
    assert!(book.events[&start()].settled);
    assert!(book.events[&start()].rooms[0]
        .bracket
        .iter()
        .flatten()
        .all(|bout| bout.win >= 0));
    let paid = db.characters.clone();
    maintain(&state, &mut db, &mut book, start() + 29 * 60_000).unwrap();
    assert_eq!(db.characters, paid);
}
