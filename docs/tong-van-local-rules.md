# Tông Vận server contract and local decisions

The server now runs a real cart in line one of a supported public map. It no
longer substitutes a private wave dungeon, kill count or elapsed time for cart
health. Old private-wave runs terminate without escort rewards and retain their
saved return position. No guessed refund is minted for old records that did not
store a tier or paid fee.

## Recovered public behavior

The active client `tongVan.js`, `GuildEvents.js`, `BossDamageRankingHud.js`,
`PkModeSelectorHud.js`, `contentRef.js` and Vietnamese catalogs supply the
following behavior:

- Opening is 19:30–20:00 Vietnam time. The opener must be chief/deputy and the
  guild must reach level 2/4/6. The five-minute rally needs 3/6/10 living eligible
  guild members within eight tiles. Insufficient attendance cancels and refunds
  the exact frozen fee. A guild's daily run is consumed only on departure.
- Routes are the exact deterministic public outputs for all eleven maps,
  checked into `tong_van_routes.json`; speed is `min(0.5, routeLength / 480)`.
  Three actual route stations stop the cart for thirty seconds each. Movement
  requires at least one eligible guild member within eight tiles. Escort credit
  uses its separate ten-tile radius.
- Level twelve, each map's normal lower unlock, and a maximum eight levels
  above its field-leader monster govern escort/pickup eligibility. Chest tenure
  is twenty-four hours before opening, not twenty-four hours before settlement.
- At least half the actual route is required for a chest. Chest reward scaling,
  the opener's 1.5 multiplier, late half-HP scaling and guild experience use the
  public arithmetic. The 25-minute total deadline settles a still-running cart
  as late. A tier-three extra auction lot requires actual arrival, at least
  sixty percent real HP and actual qualified half-route participants.
- HP crossing eighty/sixty/forty percent creates three ground bags per mark,
  once. Bags last sixty seconds; pickup uses a live 1.6-tile distance. The
  personal limit is three per Vietnam day; the shared-network message scopes
  its three-bag limit to a trip. Public daily state is
  `bossDay: {day: "YYYY-MM-DD", n: {tongVanBao: count}}`.
- Cart-zone PK uses guild hostility within twelve tiles, retaining ordinary
  party/partner and novice protections, the public upper-level gate and NPC
  safety radius 3.5. Healing uses the corresponding ally policy. Only fresh
  ordinary-monster aggression is suppressed; boss aggression and existing
  retaliation remain ordinary combat behavior.
- Base item rewards use the actual stochastic resolver contract, not rounded UI
  previews: ordered rates 0.53 Thú Hồn Thạch and 3 Bồi Linh Đan per 420 abstract
  kills at eligible levels. See `tong-van-reward-rates.md` for extraction and
  oracle coverage. The current public Tông Vận shop has no offers, so its client
  does not include Tiêu Kỳ Lệnh in rewards; the server follows that condition.

## Explicit local choices where server source is unavailable

Public assets expose `hp`, `hpPer`, `crowdCap: 50` and `maxDps: 4`, but do not
include the hidden server formulas. This implementation freezes cart maximum HP
at departure as `tier.hp + tier.hpPer * min(eligibleNearbyEscorts, 50)` and caps
actual cart damage at four HP per account per one-second server bucket, with at
most fifty distinct damaging accounts in a bucket. These are explicit local
normalization choices, not a claim of exact hidden-server parity. Actual damage
always comes from a permitted native combat hit; time and escort kills never
reduce HP. Nearby/credit rosters over fifty are ordered by account ID.

Credit is the cart distance travelled between consecutive observations of the
same current session within ten tiles. Gaps over five seconds earn no movement
or escort catch-up. A returning/new session must first establish a fresh
observation. A restart during an overdue rally cancels/refunds it; a travelling
cart retains its route and HP, but gains no movement during downtime. Expired
travel settles through the shared timer even when nobody is in that map.

The API exposes a client-supplied device identifier, not a verified network IP.
The per-trip shared bag budget therefore uses matching nonempty current device
identifiers as an advisory proxy. The authoritative daily account budget still
applies if the identifier is absent or changes. This is not IP-based anti-abuse.

The public broken-outcome helper computes zero HP scaling but its chest helper
still has a fifty-percent item/contribution floor. In the absence of hidden
server coupling, qualified half-route participants retain that floor on a
broken cart, with zero tokens, zero guild experience and no auction lot. This
choice is explicit rather than silently inferring that broken means no chest.

The public constants reveal a five-minute repeated-victim contribution cooldown,
but no numeric daily contribution-kill cap. The server grants five contribution
per qualifying hostile cart-zone kill, at most once per killer/victim pair per
five minutes; it does not invent an unavailable numeric daily cap.

## Commit and recovery guarantees

Fees, refunds, HP, damage buckets, threshold receipts, bag claims, participation,
mail, contribution, daily claims and auction production share persisted server
transactions. Native cart/zone projections and success packets publish only
after a successful commit. Failed writes retain the previous native projection
and can retry. Private persisted random entropy makes reward retries stable
without deriving rewards from public cart IDs. Mail IDs are real claimable IDs;
claiming/deleting mail cannot recreate a settled chest or bag. No extra XP-loss
hook is needed because current monster/PvP death paths already apply zero
cultivation loss; a scoped helper records the intended cart-zone protection.
