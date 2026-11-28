# Horn, reports and Đạo Hỏa server rules

This implementation backs the packets sent by the active web bundle. It does
not claim to reproduce the hidden public server. All state below is stored in
the existing PostgreSQL-backed `liveops_state` or character/guild documents.

## Recovered client contracts

- `compose.js` sends `horn {text}`. VIP 1, one unlocked `kimLoa`, at most 60
  Unicode characters, link/contact exclusions and the public multilingual word
  lists are checked again on the server. The server strips invisible/control
  characters, normalizes spacing, and filters common Unicode/leet obfuscations.
  The delivered `chat` packet has canonical name, VIP/sect, time and `horn:true`.
  The active client queues each received horn for a ten-second display.
- `playerActs.js` sends `report {name,reason,note?}`. Allowed reasons are
  `spam`, `abuse`, `cheat`, `scam`, `name`, `other`; notes are limited to 200
  characters. Exact unique target names resolve to saved IDs. Reports become
  `admin_history` events (`action:player_report`), visible in the existing
  administrative history. A report never directly penalizes its target.
- `GuildEvents.js` sends `daoHoaInfo {}`, `daoHoaJoin {}`, `daoHoaStoke {}`;
  `QuizCard.js` sends `quizAnswer {i,pick}`. Join is actual travel into the
  member's private `tongMonDia` court, including outside the event window.
  Join follows its public `free` action policy: living, outside breakthrough,
  tribulation or trials. Its real source room stays read-locked through the
  saved travel commit. Info, Stoke and Answer preserve their public `any`
  policy, with their own membership, location and event checks.
- `tongVan.js` specifies daily 18:30–18:45 Vietnam time, five questions starting
  three minutes after opening, a two-minute gap and a 30-second answer window.
  Fire position is `(24,18)`, ring interval five seconds, stoking costs 30 Ngọc
  or Ngọc khóa, once per member, +5% per stoker up to +100%.
- The public activity experience curve in `maps.js` is
  `round(minutes × interpolatedRate(level)/15 × (300+9×level))`; interpolation
  knots are `(0,30), (18,43), (27,48), (36,62), (45,60)`.
  `GuildEvents.js` uses 20 minutes per correct answer, 100 minutes extra for
  all five, and 100/60/40 minutes for the first three global ranks. Contribution
  is ten per correct answer plus fifty for all five. The server snapshots these
  amounts at enrollment, ranks by correct count, then correct-answer response
  time, then account ID for deterministic ties.
- Every two minutes, nearby members at least four levels apart can pair for
  automatic transmission (`tongVan.js` Ao/ko). Each member pairs at most once
  per pulse. Receivers earn at most twice (25 activity minutes each); givers
  earn at most three times (six minutes each), and can still help afterward.
  A pair is excluded when both current sessions supply the same nonempty
  optional `mid`, matching the public client's pairing rule. This is an advisory
  comparison, not trusted authentication or reliable device identification.
  The `near`, `tcUp` and `tcDown` status fields use actual living room sessions,
  guild membership, current physical positions and the same pairing exclusion.
  Initial eligible members therefore see transmission availability before their
  first reward; saved character coordinates cannot falsify the status badges.

## Explicit local choices where the public server is absent

- The exported public question-bank function returns an empty array. The local
  default bank derives factual next-realm and sect-element questions from the
  loaded authoritative catalogs. Each event freezes five random questions and
  shuffled choices; the answer key is never included before the deadline.
  This is a local bank, not recovered public-server questions.
- The ring radius is eight map units; its exact public-server radius was not
  distributed. Only living, current sessions physically inside their canonical
  guild court and within the ring receive periodic experience/transmission.
  Delayed ticks grant one observed interval, never offline/backfilled intervals.
  Reconnects start a fresh observation interval. The optional join `mid` is
  sanitized and held only for the current session, never in character records.
- Horn actor cooldown defaults to 30 seconds and the shared queue reserves at
  most six ten-second displays. The active bundle contains related constants
  but does not prove the hidden server's exact policy. An identical retry during
  cooldown is a durable replay: no second item and no second broadcast.
- Reports default to one new report per ten seconds, twenty per Vietnam day;
  identical reports within sixty seconds acknowledge the existing receipt.
- Quiz rewards become pending experience mail at event end, with contribution
  credited atomically to members still in their original guild. Mail claim uses
  the ordinary authoritative experience/progression path. Round settlement is
  independent of mail existence: claiming/deleting it cannot reissue rewards.
  Old unsettled rounds settle on the next normal occupied-room tick or utility
  request after a restart. Settled rounds are retained for thirty days.
- The active packet supplies no round identifier. The server accepts answers
  only for the currently open index, preserves the first pick, and treats an
  identical pick as replay. No client-supplied score, answer key, time, rank,
  reward, cost, VIP or identity is authoritative.

## Operator configuration

These entries are server configuration in `liveops_state`, not player inputs.
No public write endpoint is introduced.

`social:utilities:config` may contain:

```json
{
  "hornCooldownMs": 30000,
  "hornMaxPending": 6,
  "reportCooldownMs": 10000,
  "reportDuplicateMs": 60000,
  "reportDailyCap": 20,
  "words": {"vulgar": [], "politic": []}
}
```

Time policies are bounded to 1–300 seconds, horn pending capacity to 1–60 and
report cap to 1–100. Custom word groups add to the public defaults; they cannot
waive those defaults. Each group has at most 500 entries of at most 40 letters
or symbols, with at least one letter. Malformed groups fail closed for horns.

`social:quiz:config` may supply a `bank` of 5–200 distinct questions, each with
`text` (1–200 characters), four distinct string `refs` (1–100 characters each)
and zero-based integer `answer` (0–3). It may override the snapshot `rewards`
fields `perTuVi`, `perfectTuVi`, `rank1TuVi`, `rank2TuVi`, `rank3TuVi`, and
`perContribution`. Experience amounts are bounded to 0–1,000,000,000 and
contribution to 0–1,000. Existing rounds remain frozen after configuration or
catalog edits; new rules affect subsequent rounds/enrollments.

## Persistence and authority

Horn inventory/queue/receipt, report receipt/history, quiz answer/timing,
stoking wallet/bonus, ring/transmission grants and final mail/contribution all
commit through `mutate_persisted` before a success packet. A failed save leaves
the canonical state untouched and allows the same action to retry. The server
checks current session and channel identity; stale sockets cannot spend or
report on behalf of an account. No database lock is held while awaiting a room
lock.

Regression coverage lives in `social_utilities.rs`, `social_horn_filter.rs` and
`social_quiz_tests.rs`. Tests exercise direct packet calls, forged identity and
rewards, Unicode validation, VIP/locked-item/queue limits, report retention,
current question/deadline/pick, replay, reconnect, ranking, final mail, ring
clock/position, and a real obstructed persistence file rollback/retry.
