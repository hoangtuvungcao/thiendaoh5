# Tong Van source reward rates

`src/systems/tong_van_rewards.json` records the exact expected quantities from
`web/src/game/data/activityDrops.js` `gl` (lines 734–741), before the source
runtime `f` / `xl` (lines 752–778) performs stochastic rounding. The UI preview
`p` / `Sl` (line 780) omits quantities below 0.1 and rounds visible quantities;
it is not suitable for settlement.

The extractor used Node's `vm.SourceTextModule` with an appended export of the
original `gl` in memory. Imported dependency namespaces were supplied through
`vm.SyntheticModule`. No active JavaScript module was changed or copied to a
temporary source file. Every level from 0 through 250 was evaluated at 420
abstract kills, timestamp zero, each of the five valid elements, no element,
and an invalid element. Identical consecutive rows are stored as ranges. The
tested upper bound 250 is an extraction bound, not a claim about the game cap.

At timestamp zero, levels 0–11 have no Tong Van base reward. Levels 12–250 have
ordered expected entries `thuHonThach: 0.53` and `boiLinhDan: 3` per 420 kills.
The source scales each entry as `kills / 420 * dailyAmount`. All tested roots
give identical rows, multiplier `m = 1`, and `own` containing those two IDs.
There are no wildcard IDs or pools in these Tong Van rows. Because `m = 1`,
these base rows have no bound uplift. Timed liveops exchange tokens are a
separate addition from `Jn(at, "exchange")`; timestamp zero deliberately does
not substitute for current event processing.

The runtime consumes one random draw per expected entry even when its expected
quantity is integral: `floor(expected) + (rng() < expected % 1)`. Zero kill
budget returns no items and consumes no draws. Non-wildcard items retain their
source order. In the general source algorithm, multiplier uplift is bound:
for an `own` item when `m > 1`, another stochastic rounding of `qty / m` determines
the unbound share and the remainder becomes bound. This path is absent from the
extracted Tong Van base rows and must not be fabricated.

Verification compared the simple ordered rounding of the original unrounded
`gl` rows with the unmodified exported runtime `f` for all 251 levels, seven
root inputs, ten kill budgets, and four starting offsets in the deterministic
draw sequence `[0, .18, .49999999999999994, .9999999999999999]`. All 70,280
cases matched item output and number of consumed random draws. The complete
1,757 expected-row matrix was also checked for exact root independence.

## Map level gate

`web/src/game/data/tongVan.js:463` exports `w` / `al`, reading the map's
field-leader monster level through `I` / `J`. The `N` / `ol` high-level check is
strictly `playerLevel - bossLevel > 8`; equality at eight is permitted.

| Map | Boss level |
| --- | ---: |
| huyetTrach | 17 |
| coMo | 18 |
| cuuU | 26 |
| bangCung | 35 |
| loiKiep | 44 |
| phiThang | 53 |
| honDon | 62 |
| coThanh | 71 |
| kiepHoa | 80 |
| thienHa | 89 |
| nguyetTam | 98 |

## Exact conflict sources

`web/src/game/data/tongVan.js:600–606` checks only these source slot arrays:

- `Rn.thanTuong.slots`: daily 15:30–16:00 and Sunday, Monday, Wednesday,
  Friday 21:00–21:30 (`tongVan.js:281`).
- `Xn` / `go`: Dao Hoa daily 18:30–18:45 (`tongVan.js:308`).
- `Xt` / `ls`: siege Tuesday, Thursday, Saturday 21:00–21:30.

All slots use the source local timezone, currently UTC+7. Their announcement
period is five minutes, but the conflict helper tests the activity start/end,
not announcement start. For each slot, it obtains the current-or-next interval
from `maps.js` `Ta` / `Cp` and returns the first intersection in source order:
`slot.startsAt < at + 1_500_000 && at < slot.endsAt`. Endpoint equality is not
an intersection. The helper does not include Tien Minh, despite that event
having a 19:30 slot. Under the current schedules there is no regular overlap
inside Tong Van's 19:30–20:00 opening window. These facts do not authorize
inventing additional conflicts.
