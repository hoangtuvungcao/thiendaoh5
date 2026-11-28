# Hoàng Lăng secret vault: public contract and local server policy

This is an authoritative implementation, not a client reward adapter. Gate
admission, the shared vault roster, monster HP, departure locks, timers, quota,
pity and kill receipts are persisted with the character transaction. Room
monsters are projections. A failed durable write cannot leave a paid kill or a
successful admission behind. Client payloads cannot choose a monster, reward,
timer, instance, gate roll or success result.

## Public facts retained

`web/src/game/data/hoangLang.js` publishes three normal floors, the secret map
`hoangLangBiKho`, gate probabilities 25%/35%/50%, a 60-second gate, a 10-minute
vault, 3-minute waves, 45-second entry protection, `minLeftMs=180000`, eight
thieves, four chests and `cap=30`. The public daily opening slots are 10:30 and
22:30 Vietnam time for 60 minutes. The ordinary activity entry owns enforcement
of that schedule and the public floor level gates.

`hoangLangGate {}` enters the gate; `eventLeave {}` leaves either floor or vault.
The status message is flat `hoangLang` data with `level`, `me.kills`, `gate` and
`vault.{endsAt,safeUntil,nextWaveAt}`. The gate's public admission radius is an
inclusive three tiles. Entry has no invented item or currency fee. The secret
map retains the public 56×40 size, [28,35.5] spawn, hidden/instanced flags,
`hoangLang:0` and guild PvP mode. The server uses its existing `w` private-room
transport rather than the frontend's unused `k` formatter so the established
authoritative reconnect validation remains in effect.

Public translations say the gate can follow a leader kill, protection applies
on entry, death or voluntary departure prevents another entry to that same
vault, scheduled waves replenish thieves/chests and introduce bosses, and
vault expiry returns the player to the original floor gate. The implementation
retains those state transitions and all three actual catalog bosses, their
native attacks, telegraphs, phases and summons.

## Explicit bounded local choices where the private caller is absent

* The completed normal-floor encounter is the leader-clear trigger. One stable
  roll of its server-created run ID is shared by its existing roster. Clearing
  or reconnecting again cannot reroll or repay the normal floor. The gate is
  placed at the normal map's center; a client cannot move it.
* Gate ownership is the frozen normal-run roster, capped at 30. Existing normal
  party admission can be stricter. Each member must personally reach the gate,
  be alive on the matching floor/instance/line and enter during its 60 seconds.
  `minLeftMs` requires three minutes of the normal public session remaining and
  three minutes of the shared vault remaining. No unrelated player can join.
* The first admission starts a shared 10-minute vault and creates an initial
  wave. At each 3-minute boundary the server refills missing ordinary thieves
  to eight and chests to four. It offers the next boss in the published order
  while allowing at most one living vault boss. `cap=30` bounds all living
  encounter monsters, including native summons. Positions are a fixed bounded
  interior layout. Missed/offline waves never create a catch-up army.
* The first entrant's public band/floor formula sets displayed encounter level.
  Combat uses the authoritative monster catalog's real HP, ATK, DEF, attacks
  and abilities; no unpublished dynamic-stat multiplier is fabricated.
* Entry protection covers incoming monster/PvP damage and ends at 45 seconds or
  the first authoritative outgoing attack. The existing guild-PvP rules apply
  after protection. Death returns the player to the floor with one HP, records
  the permanent vault lock and does not restore combat health or protection.
* Returning from the vault holds the already-cleared original floor until its
  public `sessionEnds`. A vault that outlasts that session has a bounded
  60-second exit grace. The expired gate stays closed and the floor cannot pay
  or generate waves again. A second leave, or that deadline, returns to the
  original ordinary-map return point. A gate never entered closes and actually
  returns waiting players on a room tick or reconnect.
* The authenticated final hitter receives one native monster reward. Summoned
  adds have real combat but never grant loot, cultivation, quota or quest
  credit. Every ordinary monster and boss has one durable lethal receipt.
  Shared damage ranking or an unpublished private distribution is not invented.

## Reward fidelity

The shipped `activityDrops.js` has no base `hoangLang` or `boss` payout. The
NPC's 4/6 jade values are previews, not additional grants. The implementation
preserves the raw bound-jade rows: thieves 30% for one, chests guaranteed 1–2,
and vault bosses guaranteed 5–8. The normal leader's raw row is 3–5, owned by
the existing native combat kill pipeline. Normal-floor completion records its
one-time completion/progress receipt and gate only; it adds no fixed jade or
hourly-stone bonus. No extra 4/6 secret bonus is granted.

The active public raw filter permits jade and `ngocTuy` for these definitions.
It rejects managed enhancement materials/beast books and the raw `thuNoan`,
`tangBaoDo`, `thaiSoLinhDich` rows. The secret reward path implements the public
exchange-only `activityDrops.gl/xl` result for `boss` and `hoangLang`: no base
activity items, and one kill times each active global exchange rate, merging
duplicate tokens before stochastic rounding. It does not send those unsupported
reasons to the shared siege/contest/world-boss base-reward factory. Native
monster cultivation and stone amounts remain independent catalog rewards.
Rare rows keep the existing
separate limited-drop contract, including half chance after normal quota.

Native cultivation and stones use the shared consumable reward helper at the
lethal transaction: Tu Linh, Tu Luyện, wedding blessing and party wine affect
cultivation; Chiêu Tài and Phúc Duyên affect stones. Eligible raw item checks
use the additive instance Chiêu Tài +15% and Phúc Duyên +10%; ordinary/set/unique
gear checks use Phúc Duyên +10%. Chance checks clamp at one, and effect expiry
is exact. Quota, rank/roll count, unique pity thresholds, denied-item filters,
bound flags, exchange activity quantities and summon exclusions are preserved.

Wine uses a snapshot of authenticated living accounts physically present in
the source room, further filtered through this vault's entered, unlocked
roster and matching active character admission. A saved roster member, a
physical intruder, stale account token or another room cannot contribute.
Direct skills, jade, reflection, damage-over-time and Pháp Tượng carry the
same source-room evidence before borrowing a monster; the native reward path
never reacquires a held room lock. No-room helpers give no party-wine bonus.

Boss normal quota is `3 + 2 while theSanBoss is active + actual VIP bossExtra`,
reset at Vietnam midnight in `bossDay.n`. All three vault bosses share
`hoangLangThuLinh`. Capped kills cannot receive normal jade, gear, cultivation,
stones or advance set/unique pity. Generic equipment, set/unique selection and
pity reuse the source-tested native factories. Connecting catalog gear chance,
tier and rarity bonus to one final-hitter roll, with one of the five existing
ordinary drop slots, is an explicit local private-caller choice.

Rewards are placed in durable claimable mail, preserving full rolled gear,
bound flags, native cultivation and stone amounts even when bags are full.
Native HP, mail, quota, pity and lethal receipt commit together. Native phase
consumption and its newly created summons are checkpointed together after the
AI inserts its adds, so a hit followed by a restart cannot lose those summons.
Room combat
and DOT paths must exclude `is_monster` IDs (including summon descendants) from
all generic kill rewards. Closed rounds retain receipts for seven days; an old
expired gate cannot recreate a pruned round.

## Verification

`src/systems/hoang_lang_secret_tests.rs` covers free/proximate/owned admission,
shared one-time rolls, protection, real waves/abilities/summons, refill bounds,
HP/reward replay and serialization, exact raw jade/filter/quota behavior,
death/departure locks, timer/reconnect return, physical-room removal before
combat, stale/wrong-room attacks and persistence-failure rollback/retry. An
additional Node source-contract regression compares both public activity
reasons across levels and exchange-calendar boundaries, including RNG draws.
