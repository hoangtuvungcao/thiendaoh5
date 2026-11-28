# Local consensual sparring

The public client establishes `sparAsk {name}`, `inviteReply {kind:"spar",from,accept}`,
`sparQuit`, the `invite` and `spar` packets, minimum level 9, a 3-second countdown,
a 180-second fight, a 5-second boundary grace period, inside radius `r + 0.35`,
and timeout comparison by current HP/max HP (a difference below 0.01 is a draw).
The invitation UI displays a 30-second expiry. Settlement text promises restoration
of the resources present when the invitation was accepted. No public server caller
is present, so the remaining native policies below are explicit local choices.

The ring has radius 8, centered between the two players. Both must be on the same
ordinary physical map and line, alive, level 9+, no more than 6 tiles apart, outside
other activities, and free of recent combat/hurt for 5 seconds. Asking is throttled
to once per 5 seconds. An invitation binds both account IDs, both live sessions,
the inviter name, and the physical room; acceptance rechecks every condition.
The ring does not teleport players, change map geometry, or heal them at acceptance.

The durable `spar:v1` book owns invitation consumption, opponent admission,
countdown, deadlines, outside clocks, and the first terminal result. Opponent hits
are nonlethal and never enter real death/PK/bounty/ranking rewards. Outsiders remain
subject to ordinary map PK rules; an actual positive outsider hit interrupts the
match as a draw. A positive monster hit also interrupts; fatal environment damage
ends it as a loss, without a death loss.
HP, MP, and pre-match unexpired effects are restored at every terminal result.
Inventory, currency, XP, ranks, quest progression, PK, and rewards are untouched.
Skill cooldowns and combat timestamps retain ordinary engine behavior.

Leaving, disconnecting, forfeiting, dying to the environment, remaining outside for
5 seconds, timeout, or logging in with a saved match all settle once. Both missing
fighters or both outside fighters produce a draw. A login ends the prior session's
match; the opponent receives a return receipt projected by its next checkpoint.
Orphaned mirrors carry a recovery snapshot. Settled book rows are retained ten
minutes; independent return receipts survive that cleanup. All room mutations and
packets use the buffered native transaction path; failed persistence leaks neither
a successful invitation nor a match packet.

Shared integration must call `can_attack` before ordinary PK admission (with a
safe-map bypass only for `Some(true)`), `note_hit` after every real HP subtraction
(direct, bonus, reflection, DOT), and clamp a true pair's target HP to at least 1.
Call `checkpoint_room` before death/kill rewards and on each room world checkpoint.
`active` suppresses real death penalties while settlement is pending, including
the deadline tick. Login invokes `restore_character` before spawning the entity.
