# Unbound spirit-stone conversion: verified public contract

The `ltThuongConvert` handler is implemented in
`src/systems/social_economy.rs`. It exchanges the persisted character's
`wallet.ltThuong` for ordinary `linhThach` at exactly 1:1.

## Public evidence

The captured public client under `artifacts/parity/public/thiendaoh5` establishes:

- `cef019be0d3c7a1d.js` (`ltThuong-DZjl0YZl.js`), function `P`: send
  `ltThuongConvert` with `{amount}`; the amount selector starts at 1, is limited
  to the current `wallet.ltThuong`, and previews `linhThach + amount`.
- `82ea464866c188a0.js` (`shopExtra-DQyxN9uL.js`), translation
  `ui.ltThuong.convertNote`: exchange 1:1 into ordinary spirit stones, with no
  reverse exchange.
- `361e614ccb08d4a4.js`, the shared command policy: `ltThuongConvert` is `free`.
  This blocks death, breakthrough, tribulation and trial. Meditation, casting
  and stun alone are not excluded by that policy.
- `dc58471d351023e6.js` (`net-DX_zDr3B.js`): the `wallet` message replaces the
  separate wallet store, while `me` merges its supplied character fields.
  The implementation therefore sends the saved full wallet followed by
  `me: {linhThach}`; it does not replace unrelated character data.

## Implemented behavior

Only a canonical active login session and its own live socket may exchange.
The handler applies the public `free` policy. It validates the amount as a
positive integer representable by the server's currency type, reads both
balances from the authoritative persisted character, rejects insufficient or
malformed balances, and uses checked addition for the ordinary balance.
Client-provided wallet, destination balance, rate or reward fields are ignored.
No level, VIP, fee, reward item or reverse-conversion rule is invented.

Both balances change in one `AppState::mutate_persisted` transaction, holding
the existing save lock and database write lock until the atomic snapshot
replacement succeeds. Room locks are released before obtaining those locks;
the canonical session is checked again inside the transaction after any wait.
Only a durable success publishes `wallet` and `me`. A validation or storage
failure restores the old in-memory database and emits an error without either
success packet.

Concurrent exchanges always spend the latest balance. Two full-balance
requests can succeed only once, including a replay after reloading the saved
database. The public command contains no request identifier: repeated partial
requests are separate exchanges, and each accepted request debits its amount
from the remaining unbound balance while crediting that same amount to
ordinary spirit stones. No stronger request-idempotency guarantee is claimed.

## Verification

`cargo check --all-targets` passed; only pre-existing dead-code warnings remain.

```
cargo test systems::social_economy::tests -- --nocapture
10 passed; 0 failed
```

Six new conversion tests cover exact debit/credit and unchanged unrelated
fields; the real handler's wallet and merge-patch packets; reload; unknown
reverse commands; forged client balances/rates; missing, nonnumeric,
nonpositive, fractional, oversized and overdrawn amounts; malformed server
balances; overflow; legacy absent ordinary balance; concurrent full-balance
requests and replay; disk-write rollback with no success packets and safe
retry; stale socket/session rejection; death, breakthrough, tribulation and
trial gates; and allowed meditation/casting. The four pre-existing market
tests also pass.

## Separate gap: friendly sparring

`sparAsk`, `sparQuit` and `inviteReply` with `kind: "spar"` remain unsupported.
Public `f9dc20973fcd97d5.js` defines level 9, a 3-second countdown, 180-second
duration, a 5-second out-of-ring deadline, and timeout comparison by remaining
HP percentage with differences below 1 percentage point treated as a tie.
`390e2e2e5dbbe6c2.js` restricts ordinary-map invitations to a 6-tile distance;
`365253629db68f3c.js` describes friendly combat, no cultivation loss, and HP
restoration afterward. The exact rule that chooses the ring's center and
radius has not been established from the captured assets. This implementation
does not substitute a guessed ring rule or claim complete sparring parity.
