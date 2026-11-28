# Ordinary vault lifecycle

The ordinary vault implementation is `src/systems/vault.rs`. It excludes the
Hoàng Lăng secret vault, guild bosses, and other activities. Public content is
read from the repository's shipped catalog documents. No operator database or
private account data is used.

## Authority and persistence

`liveops_state["ordinaryVault:v1"]` owns each `wv…` run. Catalog content ID and
round instance ID remain separate in packets (`vault` and `id`). Admission
requires the current authenticated session, its physical room, an alive
character, the nearby vault NPC, and the party leader. Only alive, authenticated
party members within 12 tiles enter. Phong Lô requires 2–5; others permit solo.
All admitted members are checked for level, current activity and individual
daily budget before any budget is charged. Ordinary VIP/purchased extras apply;
Phong Lô exhausted members enter training individually without a reward charge.
Existing legacy daily counts are honored during migration. Future `since` dates
are enforced (Tinh Kiều is locked until 2099-01-05, UTC+7).

Entry, choices, settlement, mail and room projections use the buffered durable
room transaction. Monster IDs are `vlt:<round>:<stage>:<index>`; real damage
changes durable HP through `monster_damage`. Client kill/result/contribution
values are never accepted. Monster drops, money and experience are zero on the
native projections, preventing the generic kill reward path from paying twice.
Native AI phases and summoned adds are captured by `checkpoint_room`; a rebuilt
room projects persisted surviving HP and never resurrects defeated mobs.

Each reward has a stable mail receipt. RNG for checkpoint gear is seeded by that
receipt. Retries cannot reroll or duplicate a checkpoint. Already banked mail is
preserved through death, departure, timeout, reconnect and terminal settlement.
Login calls `restore_character` before selecting the room. Expired and orphaned
runs return safely to the recorded ordinary origin. Native room IDs are claimed
even if their book is absent, so legacy activity waves cannot manufacture loot.

## Public contract

The catalog supplies waves, bosses, maps, minimum levels, party limits, time,
budgets, `of`, scale ranges, tower/survival flags and explicit reward arrays.
`reward: []` remains empty. The shipped public helpers supply prep 10 seconds,
exit 4 seconds, party HP factor `1 + .45*(players-1)`, difficulty HP/ATK/loot
`1/1/1`, `1.8/1.5/1.3`, `3/2.2/1.7`, difficulty levels 0/20/27, nightmare extra
hard multipliers, fast-clear material bonus 50%, and one Ôn Kiếm Thạch only when
the configured clear reward is nonempty. Clear quantities use ceiling.

Phong Lô has five stages and a 12-minute deadline. Paid rewards bank at 2, 4, 5.
Attack adds 8% PATK/MATK per stack; guard subtracts 8 percentage points from
damage taken; both cap at two. Heal restores 20% maximum HP and never revives.
A dead member spectates for the remainder of the run. Both manual revival and
automatic respawn must call `suppress_revive`; death is also enforced by tick.
Actual positive allied healing can contribute through `record_heal` (self-heal
does not). A member missing a checkpoint keeps earlier banked receipts.

Pillar positions and floor/path geometry come from each map. Pillars and escort
take the public .004 maximum-HP fraction per second per nearby living enemy.
The escort moves at 1.2 tiles/second only with an alive ally nearby and no enemy
in its blocking radius. It must reach the stop/end and the wave must be cleared.
Collapse warns for 2500ms, then deals 50% maximum HP inside radius 3.5; server HP,
death state and visible native FX are updated together.

## Explicit local policies where the private caller was not shipped

* Rest lasts 10 seconds. Every rest/prep allows one boon per member. After stages
  2 and 4, a strict majority of living, nondeparted members must vote continue
  before the rest deadline; otherwise the team withdraws. Votes are immutable.
* Three contribution points are required at the checkpoint. A positive real hit
  or allied heal earns at most one point per second, capped at three; points
  reset each combat stage. Training, dead and departed members do not bank.
* Public checkpoint rows `(chance, low, high, ember)` are interpreted as one
  generic level-appropriate gear piece: stage 2 quality 2; stage 4 quality 3 with
  30% probability, otherwise 2, plus one Hỏa Tủy; stage 5 quality 4 with 15%
  probability, otherwise 3, plus two Hỏa Tủy. The shared source-derived generic
  gear factory rolls all affixes and metadata. Attachments are bound. Public
  abstract `kills` reward rows have no complete native resolver, so no invented
  abstract-kill materials or experience are minted.
* Scaled level is the highest admitted level clamped to the public scale range.
  Base monster stats normalize by `1.068^(runLevel-monsterLevel)`; attack/defense
  use the square root. This is local scaling, not a claim about archived server
  internals. Public difficulty/nightmare/party multipliers apply afterward.
* Guard stages hold 45 seconds with at least one surviving pillar; nearby enemies
  damage pillars within 3.5 tiles. Clearing mobs early still requires the hold.
* Collapse begins its first warning after 7 seconds and later warnings 4 seconds
  after a hit, rotating the public floor points. Tick catch-up is capped at two
  seconds of escort/pillar movement/damage so downtime does not apply a burst.
* Tower starts after the leader's saved best, has four local increasing thiQuy
  waves followed by each fifth-floor catalog boss, and grows HP by 12% per floor
  (attack/defense by its square root). The public 3-minute limit resets per floor.
  Every new weekly record floor mails one Trấn Yêu Phù Ấn and at most 35 weekly
  Vương Lâm soul seals. Weekly buckets use epoch weeks in UTC+7. It does not
  replace empty configured rewards with a generic soul item.
* Sweep requires a prior clear and 15 levels above entry and excludes survival
  and tower. A request may spend multiple remaining runs. One free batch per
  vault/day is the local free-quota policy; free sweeps halve the aggregate
  materials and XP before flooring, as the public helper does. Full sweeps debit
  the requested bound/unbound jade using the public price
  `n * round(15 * (kills ?? 150) / 150)`. Both modes use configured materials,
  the public one-stone append, and the exact public `maps.Ut` XP interpolation.
  The source client omits NPC ID on sweep, so the physical nearby gate is found
  from the room's catalog NPCs.
* All-dead active rooms lose; completely disconnected rooms remain durable until
  the deadline. Explicit departure returns that member immediately with full HP
  and MP and no death progression penalty. Terminal cards last four seconds.

## Integration hooks

Route `handle` before legacy social activity commands. Merge `modifiers` during
stat recalculation. Dispatch `monster_damage` before generic HP subtraction;
record actual allied HP deltas with `record_heal`. Call `checkpoint_room` after
native AI phase/add changes in the combat transaction. Run `restore_character`
before login room selection. Gate manual/automatic revival with
`suppress_revive`. The ordinary legacy tick delegates to `vault::tick` before
locking its room; unrelated and secret activities keep their existing handlers.
