# World-boss rules and remaining source limits

This note records the public client contracts connected to the local Rust
world-boss settlement. It does not claim parity with an unavailable private
server drop caller.

## Daily reward claims

`web/src/game/data/contentRef.js:107–110` defines the complete public counter:

- `Gt(card, extra)` is `3 + (card ? 2 : 0) + extra`.
- `Kt` and `qt` read `character.bossDay.day` and `bossDay.n[capKey]` only for the
  current Vietnam date; `Yt` increments that key once, resetting the object on
  the next date. Other counters and fields survive an increment within a day.
- `itemsAndEquipmentCatalog.js:929–936` resolves the active hunt card and the
  paid tier's `bossExtra`, then uses the monster's `capKey`. The five current
  world bosses in `maps.js:1060` all use `capKey: "worldBoss"`.
- `shared/bosses.js` uses the same key for its remaining-claims display.
  `i18n/vi.v2.js`'s `ui.dmg.noCapped` says a capped player can still help fight
  and receives new claims at midnight.

`src/systems/world_boss.rs` therefore shares one daily counter across these
bosses, maps, public lines and scheduled rounds. Only a qualifying, unspent
individual reward consumes one claim. The active card is restored through the
combat effect expiry contract; an expired saved effect gives no extra claims.
The VIP bonus comes from the configured tier selected by paid `topupVnd`, not
from a requested or character-supplied VIP number. Increasing the cap leaves
the day's spent count intact.

At the cap, damage and qualifying kill/progress records still work, but the
normal individual reward has zero material, gear rolls and cultivation.
Qualified capped participants retain the rank's 3/2/1 independent limited-item
rolls at half chance, as `ui.bosses.capWorld` and `limitedNote` explicitly
describe. `maps.D` exports the matching 0.5 factor. A capped limited-item mail
does not consume another normal claim or advance unique pity. Newer explicit
quota text says no cultivation at the cap; the older less precise
`msg.boss.cappedWorld` is not used to invent a cultivation multiplier.

The round receipt records damage qualification separately from `capped` and
normal `rolls` separately from `limited_rolls`. Mail, quota, pity, stone claims,
auction lots, shared HP and the round receipt are staged in the caller's
durable combat transaction. Old receipts without the added fields still
deserialize.

The domain tests compare the cap and counter directly with the shipped Node
modules, including all configured VIP thresholds, card expiry and Vietnam
midnight. They also exercise sharing across every current boss and different
lines, replay, a failed save of the final claim, and restart at the cap.

## Connected normal payout

`tongVan.js:434–438` supplies rank cultivation units (200 for first, 150 for
second–third, 120 for fourth–tenth, otherwise 90) and independent own-roll
counts (3/2/1). `tongVan.pc` supplies the damage threshold scaled by standard
attack at player and boss levels. `activityDrops.js` owns ordinary activity
materials rather than the raw monster drop list.

The existing local normal-gear caller chooses an eligible slot and invokes the
source-derived generic generator with the catalog's `rarityBonus: 1.5`. This
connection is a local interpretation because the private world-boss gear
caller is missing. It does not establish the private slot-selection order,
additional quality multipliers or pity behavior.

The existing rank cultivation is a native monster reward and uses the shared
consumable helper: active Tu Linh, Tu Luyện, wedding blessing and authenticated
party wine add their published percentages before one integer rounding. Wine
uses only living authenticated characters physically in the finishing combat
room, on the same map/line/instance with reciprocal party membership. A stored
contributor, remote line, departed character or expired drink does not create
wine presence. This is an explicit local settlement boundary for a boss whose
damage pool spans lines. The source room is snapshotted before mutable monster
access; settlement never reacquires its lock.

Phúc Duyên adjusts actual ordinary/set/unique gear and limited-item chance
checks by +10%, clamped to one. It does not add rank-owned rolls, alter a unique
pity threshold, multiply fixed activity material quantities, or create an
extra special-stone lottery. Chiêu Tài does not increase world-boss currency or
material checks. This settlement has no separate native linh-thạch currency
payout; consumables do not invent one from the catalog preview. Existing rank
activity materials, exchange quantities, stone quota and auction policy remain
their own activity rewards. Exact effect expiry is evaluated at settlement,
and the computed reward is preserved in its durable receipt.

## Set and unique caller policy

The shipped private drop caller remains unavailable. The following choices
are explicit local gameplay policy, rather than a claim about that caller.
They connect the advertised source-visible loot without changing its public
catalog, generator, displayed probabilities, or fixed unique affixes.

Each eligible rank-owned roll adds a separate set check and independent checks
for each catalog unique row. They are additive to ordinary equipment, not
replacements. A successful set check chooses uniformly from the catalog's
eight eligible pieces (seven shared slots plus the contributor's sect weapon),
sorted by concrete ID for process-independent RNG. The contributor's sect was
captured at the first authoritative damage; settlement does not trust a
client-supplied item or switch an existing contribution's sect. Unique IDs
resolve to the catalog's sect variant where present, otherwise its validated
shared unique. All use the existing source-compared generic gear generator
and explicit `rarityBonus`; fixed unique rarity remains 5.

`world_boss_loot::level_factor` ports `maps.in` and `farm._`. Unbuffed set chance is
`0.5 * factor`, unique chance is `0.03 * factor`, and the guaranteed kill
is `round(50 / factor)`, as in the preview's `farm.S` resolver:

| Boss level | Factor | Guaranteed unique kill |
|---|---:|---:|
| 18 | 1 | 50 |
| 62 | 0.03734145440815869 | 1339 |
| 98 | 0.010662976486952072 | 4689 |
| 71 | 0.025892947048923285 | 1931 |
| 85 | 0.015190488728657364 | 3292 |

Pity stores consecutive eligible failed kills per account and
`bossID:baseUniqueID` in `worldBoss:v1.loot`. It persists across schedules,
Vietnam midnight, normal quota resets, and sect changes. Each unique advances
independently; a random or guaranteed success resets only its counter. The
guaranteed roll still consumes the chance draw. Capped and insufficient
contributors do not create or change this ledger. Legacy books default to an
empty loot ledger. The existing character `pity[baseUniqueID]` is updated as a
server-written projection for the shipped personal-pity UI; that UI describes
the threshold in kills. A rank's 3/2/1 chance rolls therefore advance each
counter only once when all rolls miss. If any roll grants that unique its
counter resets. At the threshold the first own-roll guarantees the unique;
later own-rolls keep their independent ordinary chances.

## Limited items and special rare stones

Every rank-owned limited roll independently checks the catalog's `rare:true`
rows in catalog order. Frame/background and morph entries use 0.003, attire
uses 0.0005, and ten `thanThuAn` use 0.003. Qualified capped participants use
half these rates. These items are explicitly unbound, matching the limited
note's sellability. No extra per-day success ceiling is invented: the shipped
limited note means boss-exclusive and still available after normal runs,
not a visible one-success-per-item counter. A successful row consumes a
quantity draw, including for a fixed quantity.

For the separate special-stone contract, `tongVan.js:438` supplies two eligible
IDs (`huyetThanhHoang`, `phanHaHanBat`), `daoVucChau`, the `wbChau` counter,
level 63, 0.25, rank weights 1 / 0.5 / 0.25 / 0.06, and the fallback of twenty
`vucThach`. Its private boolean caller is absent. The local mapping is
`qualified && !capped`, consistent with the UI distinguishing `stones` from
the capped `limited` category.

Before personal rolls, each eligible kill makes one 25% stone lottery if any
eligible account has an unspent `wbChau` claim. On success, a second draw picks
at most one such account by the public rank weights. The selected recipient
gets one unbound `daoVucChau` and spends `bossDay.n.wbChau`; this is one claim
per Vietnam day across both bosses. All other qualified uncapped level-63
participants receive twenty unbound `vucThach`, including those who have
already spent today's stone claim. This fallback and weighted draw order are
explicit local caller policy. Normal `worldBoss` claims and `wbChau` remain
independent keys, with the public Vietnam-date reset behavior.

## Winning-guild auction caller policy

Public auction rules establish a world-boss source and loot pool but do not
provide a winning score or lot count. The local policy captures a real guild
at the contributor's first recorded damage only when the persisted character
and actual guild roster agree. At settlement, only positive authoritative
damage from accounts still in that same valid guild counts. Guild totals use
wide integers. The highest total wins; ties use the earliest contributing hit
and then guild ID. Only the winner's actual qualified contributors are passed
to `guild_auction::create_from_event_in_db` for one `worldBoss` lot with event
ID `map:kind:start` and the round start time.

The existing helper retains its catalog pool, tenure-at-event-start check,
small-guild world-auction fallback, and permanent replay receipt. A missing
guild, forged character affiliation, departed member, or legacy contribution
without a guild snapshot cannot create a phantom score. A winner with no
eligible qualified roster produces no lot and does not transfer the award to
a runner-up. This scoring/count policy does not assert private-server parity.

## Verification

Focused tests compare the level factor at levels 0–250 and every current
boss's set pool and concrete unique IDs for all sects with the shipped Node
modules. They force success, miss, adjusted pity boundaries, sect changes,
normal/capped rate boundaries, independent rank-owned rolls, and stone
weighted/day eligibility. Auction tests cover affiliation forgery/removal,
ties, tenure, qualification, absent recipients and replay. The durable
combat test forces both unique pity and limited rows, injects a failed save,
then verifies committed mail, pity and auction state after restart. Existing
mail claiming assigns fresh owned UIDs while retaining generated payloads.
