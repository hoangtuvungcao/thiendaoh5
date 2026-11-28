# Chính Tà Chi Chiến: authoritative local rules

The shipped public client (`core/war.js`, `data/tinhVuc.js`, `data/maps.js`)
defines the 15:00, 20:30 and 23:35 UTC+7 schedule, twenty-minute duration,
five-minute registration, level 9 admission, one free round each day and one
`chinhTaLenh` for subsequent rounds. Only registered players may reenter after
the start. Registration, payment, side, room and the original return location
are durable; leaving and reconnecting cannot purchase a second entitlement.

All scores come from server HP loss. Opposing sides fight outside both radius-7
bases; entry and respawn protection lasts eight seconds. Allies may support
allies. Real PvP kills award 6/6/8/10/12 according to the victim's public rank
thresholds; the public 3/5/8 streak increments and six-point shutdown apply.
Actual damage within thirty seconds awards each other allied contributor one
three-point assist. Each runtime corpse has a durable receipt. An additional
local anti-farming rule grants no points for the same killer/victim within
thirty seconds; the death and protection still happen.
The overhead military rank is projected from these same durable points.
Buffered `warPts` and `warFeed` packets use the public faction, viewer-relation,
kill, streak and shutdown fields. Replayed or farm-suppressed corpses produce no
score feedback; a failed durable room commit publishes no packets. Streak
milestones 3/5/8 and every fifth kill from ten are announced in the battle room.

The three public flags are at (45,12), (45,28), (45,44). Depleting their real HP
captures them for two points, restores HP, replaces the runtime generation and
locks capture for twenty seconds. Each controlled flag adds one team point per
ten live seconds. Troop positions follow the public mirrored eighteen soldiers,
three elites and one general per side. Soldiers award one point and respawn
after sixty seconds; elites award three and respawn after 120 seconds. Generals
appear after eight minutes, award ten personal points plus sixty team points,
and never respawn. Standard attack at the room's representative public level
times 10/45/150 seconds determines troop HP. A flag uses twenty seconds of that
attack as an explicit local durability policy. Monsters never grant generic
world drops, currency or cultivation.
Their attacks use the shipped target-health fractions (soldier 1/90, elite
2/90, general 4%) before shield and damage-taken absorption; catalog attack 10
is not used as an ordinary attack-versus-defense value.
Flag captures and general defeats queue the public `flag` and `leadSlain`
feed payloads in their battle ledger, keyed by the defeated runtime generation.
The next room synchronization delivers them only to admitted active sessions
in that battle and removes the queue in the same durable buffered transaction.
An event committed before restart remains pending; a failed flush preserves it
and publishes nothing. Consumed events and stale objective generations cannot
publish a second notification.

Rooms admit forty registered players. The existing room closest to a player's
public realm band fills first, with the fullest as the tie breaker. New rooms
open only when all existing rooms are full. The smaller side receives the next
registration, with natural sect faction breaking ties. A common 0.5 PvP hit
scale doubles effective health; the public underdog formula improves damage
dealt and received up to 1.4. These are combat-policy hooks, not changes to saved
character stats, so healing and shields retain their character-health ratio.

Attendance is sampled from the active session inside the locked room, with no
credit for unobserved intervals longer than 2.5 seconds. Stopped servers do not
catch up flag hold points. Eligibility requires 75% of the interval from entry
(no earlier than the start) until scheduled end, plus earned points or two
minutes of observed attendance. The winning side gets sixty ranking points;
this bonus cannot make an absent player reward-eligible.

Settlement sends one durable mail, even with a full bag. Public elemental gems,
8/6/4 base `chienHuan` plus one per four points (maximum ten extra), and the
ticket round's half-Huân rule are preserved. Material expectations are the
public war resolver's exact level breakpoints for `yeuHuyet` and `tayPhachDan`;
they use its stochastic rounding and the public floor multiplier's bound split. Active configured
exchange tokens also use the actual end timestamp. Cultivation uses public
400/300/250 abstract kills and 0.5 war multiplier. The private rank curve is
unavailable: the explicit local curve is 2× for first, 1.6× for top three,
1.3× for top ten and 1× thereafter. No linh thach is awarded.

Eligible settled points enter the UTC+7 Monday weekly ledger. The top ten get
40/30/25/15 Huân; top three receive the shipped temporary titles with
1%/0.7%/0.5% damage and health bonuses until the following Monday. Title bonus
and expiry are separately exposed for the stat integration. Mail IDs and
round/weekly receipts prevent replay. Settled round journals retain thirty-five
days; settled weekly standings retain fifty-two weeks plus the current week.
A durable retirement floor prevents retired weeks from being recreated or
rewarded after restart. Unsettled rounds and weekly rewards pin that floor
until their existing entitlements settle; they are never removed by age.
The optional automatic-registration UI is not advertised because the
three supported public actions are manual information, join and leave.

No client score, faction, kill, assist, victory, reward, HP or timer field is
trusted. The transport must validate the live session, ordinary NPC proximity,
and persist room changes before publishing them. Objective damage must call
`monster_damage` before generic subtraction; all actual PvP HP loss must call
`record_player_damage` and real deaths call `record_pvp_kill`. Combat hostility,
monster targets, support, respawn, death-loss suppression, damage multiplier,
player side projection and title stat bonus use the corresponding exported
hooks. All activity mutation belongs to the existing rollback-safe database
and room transaction.
