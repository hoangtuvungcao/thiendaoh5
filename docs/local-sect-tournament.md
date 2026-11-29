# Thi Đấu Môn Phái

The tournament uses the archived public `thiDau.js`,
`SectTournamentWindow.js`, `actRecord.js` and activity drop resolver as its
client contract. The former private best-of-three bot encounter is no longer
reachable from `thiDauJoin`. Competitors are authenticated accounts in durable
real-player rosters; no opponent account or bot is invented to fill a room.

The schedule is Wednesday and Sunday 18:50–19:20 in UTC+7, with a five-minute
announcement. Minimum level is 18. An optional server-owned
`liveops_state["server:openedAt"]` millisecond timestamp enforces opening on
the seventh local calendar day. If no opening date is configured the event is
unlocked, as in the public helper with an unset opening date.

The public 16/2/3/3/3/3-minute stages, eight ring positions, realm bands, room
capacity of sixteen, same-sect preference, adjacent-band fallback and small
same-faction room merge are implemented on the server. Registration closes
after qualifiers; rostered players can rejoin from ordinary maps. Rejoin
cannot escape another active instance. Private addresses include the full
event timestamp and roster room ID, independently of the public map line.

Qualifier pairing prioritizes the longest wait, similar points and avoiding
the previous two opponents. Wins give three points, losses one and byes two.
An unmatched participant waits twenty seconds for a bye. Qualifiers allow
twelve attempts including byes. Native contribution credit depends on real
damage of at least 2% of the opponent's maximum HP, independently for each
fighter; waiting, healing or a quick opponent forfeit does not invent damage.
Reward participation is the public `max(0,2*fought+bye-win-lose)` formula.

Matches use the existing authoritative nonlethal spar combat pipeline with a
five-second countdown, twenty-to-120-second fight duration, ring escape grace,
saved resources and durable outcome receipts. Players may attack only the
paired opponent. Third-party damage and support are denied throughout the
tournament map; same-party and same-guild membership do not bypass this.
Leaving, disconnected sessions and login replacement forfeit the active
match. Ordinary consensual sparring retains its existing invitation and timing
rules.

At rest, qualifier ranks freeze by points, wins, remaining HP ratio and join
time. The public two/four/eight-slot seed patterns, byes and knockout rounds
feed the native name-based bracket. For a knockout draw, absent pair or a
round missed during a server outage, the better frozen qualifier seed
advances. This deterministic server policy is recorded explicitly because
the archived client does not expose the original server's tie-break policy.

Honor writes the native `thiDauResult` packet and sends earned pages plus
source-derived activity drops to mail in one transaction. Full bags do not
block settlement. The public page amounts and drop multipliers are used,
including active exchange tokens. Each event has durable payout receipts;
deleting or claiming a mail cannot repeat the reward. Best local finishers
receive the public sect/gender title in the highest realm band, or
`thuTichDeTu` in lower rooms. Titles expire at the following event's honor;
a delayed settlement never grants an already-expired title.

Lifetime results use the native `record.act.thiDau` shape
`{n,w,best,sum}` and the public `wins*3+losses` score. The native rank window
supports the local `thiDau` board. An earned event also advances the dedicated
`thiDau` quest event. These results do not consume arena fight budgets or
alter arena Elo.

Calendar, roster, combat receipt, contribution, room isolation, leave,
restart, stage advancement, reward/title expiry and failed-commit regressions
live in `social_tournament_tests.rs`, `social_tournament_edge_tests.rs`,
`social_tournament_rewards_tests.rs` and `ws_tournament_tests.rs`. Reward
resolver tests compare 8,032 public JavaScript scenarios and RNG draw counts.
The available artifact is a public client; original private server behavior
and cross-server infrastructure cannot be asserted from these local tests.
