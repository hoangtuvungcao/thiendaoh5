# Native UI action implementation notes

This note records the H5 server implementation added on 2026-11-29. Public
client files establish the formulas and packet shapes; local choices and
remaining boundaries are identified below. It does not claim verification
against a private upstream backend.

## Commands and persistence

`src/systems/ui_actions.rs` handles `tut`, `warAuto`, `tuTam`, `petGodCraft`,
`petGodStudy`, `petGodEquip`, `guildStashPut`, `hbGrab`, `recallClaim`,
`festival`, and `translate`. Guild red-envelope `useItem` requests are
intercepted before the ordinary per-character consumable handler because their
source item and shared guild budget must commit together.

Mutating requests validate the live sender channel, current session, account
token, account ban state, and persisted room membership. The room remains locked
through the durable transaction and publication. Character, wallet, guild,
effect, reward, and chat success packets are emitted only after storage succeeds.
An unsuccessful save preserves the in-memory database and runtime effects.

Tutorial requests only OR a bounded nonnegative mask into `tut`. Divine craft
and study use the client's `at` value as a compare-and-set snapshot, not an award
amount. The server chooses red-envelope split values and festival results.
Festival errors preserve the client's `request` value in a `festival` response;
the regular error toast is not a substitute for that protocol.

## Public rules used

| Feature | Public source | Implemented rule |
| --- | --- | --- |
| Divine pet research | `web/src/game/data/maps.js`, `web/src/game/core/petDivine.js` | Four skills; research ranks 1–5; 100 fragments per book; god-book costs 1,1,1,2,3; base-book costs 1,2,3,4,5. Equipping requires an owned evolved pet and matching base mastery 3; only the current follower is active. |
| Divine pet combat | `web/src/game/data/companion.v2.js`, `web/src/game/i18n/vi.v3.js` | Fire retains its ordinary proc roll and queues a separate fire hit plus at most one nearby splash; ice root shares a target-wide ten-second gate; shield adds 3–7 percentage points and cleanses slow; blood requires actual capped healing and has a ten-second owner gate. Its follow-up cannot drain or recurse. |
| Tu Tâm | `web/src/game/data/tuTam.js` | Daily 30-minute gift; 30-minute purchases at 50 unlocked jade plus 10 per previous purchase that day; combined stored/running cap five hours; +50% monster cultivation reward while active. |
| Automatic war | Public war schedule and `tuTam.js` settings | Three selectable UTC+7 slots: 15:00, 20:30, 23:35. The server schedules the existing official admission path during the five-minute signup window; settings alone do not grant entry or spend a ticket. |
| Kho Tông | `web/src/game/data/tongVan.js`, `web/src/game/data/tinhVuc.js` | Unlock at 900,000 guild experience; eligible owned item is destroyed; worth is based on one quarter of price and the public rarity multiplier; floor-difference contribution/experience grants respect the daily donation cap. Mặc Ngọc is excluded. |
| Guild red envelopes | `web/src/game/data/maps.js`, `web/src/game/core/log.js`, `web/src/game/i18n/vi.v3.js` | Totals 50,62,100,125,250,500,625,1250,2500; ten positive shares below 250 and twenty otherwise; 24-hour expiry; claims credit locked jade. Own, cross-guild, late-join, expired, exhausted, and repeated claims fail. |
| Recall and monthly festival | `web/src/game/data/recall.js`, `web/src/game/data/liveContent.js` and extracted `ui_festival_public.json` | Native staged child implementations; recall snapshots run before daily counters reset; festival progress comes from successful server activities and catalog-identified boss kills. See the separate recall/festival notes and tests. |

The base fire skill describes an extra hit with coefficient 1.5. Divine fire
replaces that extra coefficient with 1.65–1.85; it does not multiply the legacy
combined normal-plus-fire value of 2.5. Its captured basis precedes both that
legacy aggregation and the companion ally reduction.

Tu Tâm keeps `svTuTamUntil` as its persisted timer because ordinary room-effect
serialization may replace the public effects snapshot. Login/travel restoration,
online maintenance, and spar restoration project that entitlement into the live
display-only `tuTam` effect. This does not relax generic catalog effect
validation. Pause refunds only the unused active time once, and expiration removes
the display and stops the reward bonus.

## Explicit local choices and boundaries

- The public red-envelope messages specify a full queue and a realm gate but do
  not expose their numeric thresholds. Local defaults are 50 pending envelopes
  per guild and character level 9 for receiving. One inventory envelope is used
  per request; batch issuance is rejected.
- Red-envelope budgets and claim receipts survive restart. Login projects
  unexpired, unclaimed envelopes into native guild-chat buttons only for the
  current eligible recipient. This projection retains the original envelope
  ID/time and does not issue another envelope, rebroadcast globally, or spend a
  share. Expired, exhausted, own, late-join, cross-guild, and claimed rows are
  omitted.
- Divine companions can follow an owner's explicit player target only after
  the existing PK, protected-map, event, and spar policy admits that pair.
  Automatic fallback continues to select monsters, without scanning for nearby
  players. Native PvP pulses recheck admission on impact; divine root is halved,
  secondary hits carry a private half-damage scale, and combined drain healing
  against players is halved. Blood follow-ups require actual healing attributable to the pet and
  cannot drain again.
- Public stat computation caps owner lifesteal at 30%; pet rank rates remain
  separate. Both share an eligible actual damage basis of 5% owner maximum HP
  per second against bosses, elites, players and activities. The explicit local
  rolling 1,000 ms implementation persists the owner budget; see
  `docs/local-shared-drain.md` for exact source constants and local boundaries.
- Translation has no configured provider. It returns the shipped `translated`
  packet with `err: "off"`, ending the pending client operation without inventing
  a translation.
- Kho Tông publishes the donor's changed guild view. Other members receive the
  current shared state when they use the existing guild-view path.

## Verification scope

The UI owner added 28 native tests: eleven dispatcher/session/storage/protocol/
display tests, two pet-economy tests, two Tu Tâm/schedule tests, two guild-stash
tests, four red-envelope tests, five divine-combat tests, one companion
target-selection test, and one PvE owner-first healing-attribution test. These cover stale
snapshots, malformed tutorial masks, ownership and membership gates, full bags,
failed durable saves, split conservation, replay rejection, actual-heal and
root cooldown gates, raw fire power and nearest splash selection, festival error
correlation, saved-ledger red-envelope reconnect projection, and Tu Tâm
reconnect/expiry display projection. The PvP owner adds separate native
admission, real-damage, healing, and divine-impact tests.

`rustfmt --config skip_children=true` parsed the owned Rust files successfully,
and the scoped `git diff --check` passed. The parent integration agent owns the
Cargo compile and test gates; those results must be reported separately from
this source-author review. Recall/festival and spar have their own additional
tests and handoff notes.
