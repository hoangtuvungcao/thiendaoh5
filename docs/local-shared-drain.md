# Shared owner and pet drain

The public `ui.statTip.lifesteal` and `ui.companion.effect.hapHuyet`
descriptions in `web/src/game/core/characterLabels.js` state that DOT does
not drain, player healing is halved, and owner and pet share the restricted
damage basis against bosses, elites, players and activity targets.
`itemsAndEquipmentCatalog.js` resolves those placeholders from `nguyenThan.js`
(`ct = 0.30`, `lt = 0.05`) and `PkModeSelectorHud.js` (`u = 0.50`).
The actual `nguyenThan.js` stat calculation also caps owner lifesteal at 30%.
Pet rank rates remain separate; this cap does not flatten pet upgrades.

`src/systems/shared_drain.rs` applies the owner stat cap, then lets owner and
pet use the same actual HP damage basis once. Restricted basis is at most
5% of the owner's effective maximum HP per second, rounded down to whole
damage points. Combined healing includes source healing modifiers and is
halved against players. Missing HP caps actual healing; owner healing fills
that headroom before any remainder is attributed to a pet. Ordinary skill
drain does not count as pet healing. Divine blood uses only that actual pet
remainder. `_petNoDrain` leaves and DOT cannot heal or charge the budget.

The shipped client does not expose the private server window implementation.
The explicit local policy is a rolling 1,000 ms owner event book stored in
`svDrainBudget`. Owner and pet attacks, PvE and PvP, and all eligible targets
share it. Eligible damage consumes basis even at full HP or with zero healing
modifiers. A zero drain rate consumes none. Entries expire at exactly 1,000 ms;
future timestamps are retained conservatively. The book holds at most 128
entries; excess oldest entries merge at the newer timestamp, never releasing
basis early. Effective maximum-HP changes do not erase already spent basis.

Live PvE counts actual HP loss after shields and overkill, including a Jade
damage leaf once. Boss, world-boss, elite, native activity monsters and private
activity instances use the limit; ordinary monsters outside activities do not.
Live PvP, event combat, spar and arena use the restricted basis. Effect DOT
ticks remain on their existing separate path and never enter this helper.

Real owners keep the book on their persistent character, including during
arena combat, entry, exit and reconnect. Account-zero arena opponents use
checkpointed duel runtime. Buffered combat commits include budget mutations;
failed storage preserves both the former book and live vitals. The historical
test-only public arena simulation remains an independent public-source oracle.

Focused tests cover separate pet ranks, owner-first actual attribution, player
reduction after modifiers, shared PvE/PvP basis, ordinary-monster exemption,
full-health charging, DOT/leaf exclusion, bounded conservative expiration,
native boss/elite/activity and player combat, rollback and arena reconnect.
The root integration agent owns Cargo compilation and test execution.
