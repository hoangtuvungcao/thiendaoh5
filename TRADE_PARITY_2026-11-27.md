# Direct trade: verified public contract

The direct-trade server implementation is `src/systems/social_trade.rs`, routed
before other social handlers by `social_economy.rs`. It uses the existing atomic
database transaction for both characters, both inventories and both wallets.

## Public evidence

The archived client files under `artifacts/parity/public/thiendaoh5` establish:

- `48cdde62bb164ce2.js` (`trade-DP4lZ7_z.js`): 300,000 ms lifetime,
  1,000,000,000 LT offer cap and `ltThuong` currency.
- `0d500e6b1ff6cdd3.js`: eight item cells, `tradeAsk`, `tradePut`, `tradeTake`,
  `tradeLt`, toggle `tradeLock`, `tradeConfirm`, `tradeCancel`; side fields
  `name/sect/gender/realm/layer/outfit/items/lt/locked/confirmed` and `until`.
- `390e2e2e5dbbe6c2.js`, `9d2167d64b3e3487.js`, `85576d8caf160601.js`:
  distance at most 12, unlock level `an(1,1) = 9` (Trúc Cơ tầng 1).
- `361e614ccb08d4a4.js`: exclude quest/event/noTrade/keep/Mặc Ngọc items,
  locked/bound items, positive refinement/stars and occupied sockets. Command
  `alive`/`free` policy blocks dead players; `free` additionally blocks
  breakthrough, tribulation and trial. It does not itself block meditation,
  casting, or ordinary combat effects.
- `dc58471d351023e6.js`: the final frame with both confirmations supplies
  received-item/LT presentation before the null frame closes the trade window.

The generic invitation lifetime and bounded outstanding invite list follow the
existing local social invitation implementation (30 seconds, 50 pending).
The public Trade bundle does not independently establish the pending-list cap.

## Implemented behavior

Invitations bind both canonical login sessions and must still be valid when
accepted. Both characters must be online, alive, near each other in the exact
same room, meet the public unlock level, and be outside another trade.

Item selection resolves the owned inventory UID; client item IDs and metadata
cannot override it. Offers hold at most eight distinct owned UIDs, quantities
1–9999, non-stack items in quantity one, and LT within wallet and public cap.
Editing resets both locks and confirmations. A locked offer cannot be edited.
Both parties must lock and individually confirm. Confirmations never move
assets until both have confirmed; repeating one participant's confirmation
cannot count for the other.

Completion rechecks ownership, full item metadata, restrictions and balances,
removes both outgoing offers, checks both incoming bags, then saves both sides
atomically. Full bags can swap outgoing slots. Transferred items receive fresh
UIDs and preserve server-owned rolls. A failed inventory check or disk write
rolls back the entire transaction. Replaying a completed confirmation fails
without transferring again. There is no invented fee.

Expiry, death, travel, moving out of range, disconnection, or either session
changing cancels both views. Offers never remove assets into escrow, so these
cancellations do not need recovery payouts. Restarted sessions cannot revive
an old trade. The tick hook does not write snapshots while idle.

Integration hooks are `social_trade::restore(state, account_id, tx)` after JOIN
and `social_trade::tick(state, now)` outside room locks in the world tick.

## Verification

`cargo check --all-targets` passed. At implementation completion:

```
cargo test systems::social_trade::tests -- --nocapture
7 passed; 0 failed
```

Coverage includes real-item/LT conservation, metadata preservation, fresh UIDs,
duplicate confirmations, reload, level/distance/room/session gates, expired and
forged invitations, third-party commands, busy/alive policy, restricted items,
eight slots, amount and quantity limits, unlock/reset flow, changed ownership,
full recipient rollback, full-bag swaps, disk failure rollback, and runtime
expiry/disconnection/distance/restart cancellation.
An additional real-handler integration test verifies the invitation packet,
both confirmed loot frame preceding close, the saved wallet, unrelated shared
invitation routing and stale-socket rejection.

## Source limits and local policy

The client starts with direct trade hidden until `liveContent.trade` is true;
VIP (`ltVip`, default 1) and geography/Gamota link flags can restrict exposure.
Those deployment flags and account linking are not established by the archived
public assets or present local account schema. Runtime exposure must be set by
the local bootstrap/configuration; it must not be described as proof of the
public deployment's current policy. The private server's exact race scheduling,
offer-edit lock policy and cancellation distance policy are also not disclosed.
The implementation enforces conservative authoritative validation rather than
claiming private-server identity.
