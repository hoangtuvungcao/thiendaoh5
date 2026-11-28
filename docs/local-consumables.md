# Local consumable rules

The server handles the 119 shipped usable consumables that previously reached
the unsupported-item branch: 103 title tokens, ten duration cards, Tẩy Tủy Đan,
Tẩy Kinh Đan, Tịnh Nghiệp Đan, Linh Thạch Lệnh, Nữ Nhi Hồng, and Âm Dương Đan.
Item IDs and effects come from the repository's public SQL catalogs and shipped
client data. A request supplies an owned bag UID and optional quantity; it cannot
select a reward, title, duration, gender, or refund amount.

## Atomic item use

New item actions require the current room session and its exact, non-banned
account token. The server checks bag ownership, locked status, required level,
and quantity. Effect changes and inventory consumption commit in the same
durable mutation. A failed save publishes neither the changed character nor a
room effect. Replaying a spent UID cannot grant the effect again. Quantities
must be integer values from 1 through 999 and are bounded by the owned stack.

| Item | Effect and consumption |
| --- | --- |
| Tẩy Tủy Đan | Refund the four canonical allocated attributes into `attrPoints`, then zero those allocations. Preserve `attrFree`. Consume one only when there are allocated points. |
| Tẩy Kinh Đan | Refund the actual cumulative learning cost into `skillPoints`: basic rank one is free; ordinary ranks through ten and ultimate ranks through five cost one; later ranks cost two. Preserve `skillFree`, retain learned basic attacks at rank one, and clear hotbar entries for removed skills. Consume one only when there is a paid allocation. |
| Tịnh Nghiệp Đan | Remove five karma per pill, consuming only the pills needed to reach zero. Clear the real red-name color at zero and preserve the selected PK mode. |
| Linh Thạch Lệnh | Grant ten hours of the existing hourly stone-income formula at the server's current character level, multiplied by consumed quantity. |
| Âm Dương Đan | While alive and outside restricted combat/progression states, swap `nam`/`nu`, preserving character progression and bag contents. Consume one. |

Refunds, currency, and duration arithmetic reject overflow rather than partially
applying an action. Currency/refund values stay within JavaScript's safe integer
range. Invalid saved skills reject an entire skill reset.

## Titles and appearance

Each title token uses its own `use.title` and optional `use.titleDays` metadata.
Permanent tokens consume one and reject an already permanent entitlement.
Timed tokens extend from the later of the current deadline or current time.
A permanent token upgrades timed ownership and removes its deadline. An active
valid title is preserved; otherwise a newly granted title equips automatically.

Ownership is stored in `titles.own`, selection in `titles.on`, and timed
deadlines in `titles.exp`. Expiry is exact (`deadline <= now`). Login and live
maintenance remove expired ownership, deadline, and selection, recalculate
collection stats, and update the visible room identity. Title-dependent
appearance checks use the same expiry-aware ownership rule.

Gender changes follow the two public same-story legend outfit pairs:
`yVuongLam`/`yLyMoUyen` and `yTieuPham`/`yTuyetKy`, preserving ownership and stars.
An incompatible avatar preference remains saved and becomes visible again on
swapping back. Visible avatars and outfits must be catalog entries whose
gender and unlock conditions match the character.

## Cards, wine, and real rewards

The seven- and thirty-day cards extend their existing server effect deadline;
repeated use extends time and does not stack effect strength. Exact expiry
stops all benefits, including after a persisted reload.

| Family | Public effect |
| --- | --- |
| Tu Luyện | Monster tu vi +25%. |
| Ủy Thác | Up to sixteen hours of actual retained offline hunting per Vietnam calendar day. |
| Phúc Duyên | Monster stones +20% and item/equipment drop chance +10%. |
| Săn Yêu Vương | Two additional reward claims for each Yêu Vương each day, using the existing native claim ledger. |
| Bách Yêu | Each eligible ordinary overworld species kill adds two bestiary records while active, otherwise one. Public variants count toward their base species. |
| Nữ Nhi Hồng | Thirty minutes per bottle, extending the deadline. Each authenticated same-room party drinker contributes +5% monster and campfire tu vi, capped at five unique drinkers (+25%). |

Wine requires reciprocal persisted party membership and the same map,
instance, and line. Duplicate effects and repeated room account IDs do not
increase its strength. Expired, banned, token-rotated, or stale-session drinkers
do not contribute. Campfire wine applies only to the existing fire-ring reward,
not quiz answers, transmission, or settlement rewards.

The shared local monster reward helper adds percentage bonuses before final
integer rounding: Tu Linh +25%, Tu Luyện +25%, wedding blessing +10%, and wine
up to +25%. Stone bonuses add Chiêu Tài +30% (excluding world bosses) and Phúc
Duyên +20%. Material chance adds eligible-instance Chiêu Tài +15% and Phúc
Duyên +10%; equipment chance receives Phúc Duyên +10%. Probabilities are
clamped to one. This explicit additive stacking is the local combination rule;
the public individual descriptions do not define a different combination rule.

The native secret-vault and world-boss writers use the same helper for their
existing monster rewards and actual item/gear chance rolls. Fixed activity
material quantities, special stone lotteries and auction lots remain activity
rewards. World-boss wine is limited to current authenticated players in the
finishing combat room; a cross-line damage-ledger entry is not room presence.
See `local-hoang-lang-secret.md` and `WORLD_BOSS_RULES_2026-11-28.md` for those
native settlement boundaries and the preserved quota/pity contracts.

## Real offline hunting

Disconnecting while auto combat is enabled retains the actual live room fighter
only on eligible public field maps, outside private instances, while alive,
and with `autoCfg.away` enabled (default true). It uses ordinary automatic
casting, damage, monster deaths, reward writers, and inventory limits. The
server does not synthesize kills or estimated payouts.

The daily allowance is sixteen hours with an active Ủy Thác card. Without the
card it is at least four hours, increased by the public VIP schedule to six,
eight, or ten hours. Usage is saved as `awayDay: { day, ms }`; day boundaries
use UTC+7. Each lease checkpoints elapsed time once, recomputes the allowance
at card expiry, and stops the fighter before another automatic cast when its
allowance is exhausted or its account/session/location/health becomes invalid.

The internal `_offlineHunt` marker records the exact retained session and its
checkpoint. Reconnecting with the current account token durably cancels that
lease and checkpoints its final health, effects, and position before releasing
the old session slot. A failed save leaves the original fighter and session
intact for a safe retry. Normal live sessions cannot be reclaimed this way.

Offline hunting runs only while the server process and world loop are alive.
A restart has no retained fighter: login clears the stale marker without
charging downtime or paying catch-up rewards. No historical item use, expired
titles, missed claims, or offline kills are backfilled.

## Verification ownership

The consumable helper, identity, offline-lease, websocket, and campfire tests
cover catalog metadata, exact expiry, refunds, rollback/retry, persisted reload,
stale authentication, real disconnect combat, and reclaim. Full Rust gates run
through the coordinating root agent to avoid competing Cargo builds.
