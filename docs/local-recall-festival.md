# Recall and monthly festivals

The native server implements the shipped `recallClaim` and `festival` messages.
All requests run through the authenticated room/session boundary and the existing
durable character transaction. Client quantities, balances, clocks, reward rows,
minigame results, and progress claims are never authoritative.

Recall snapshots are made before daily maintenance resets counters. They capture
the preceding Vietnam server day, require prior welfare history and level 15,
and cannot be regenerated to clear claimed bits. Eligible vaults, missed daily
quests, activity milestones, level snapshots, weighted costs, half rewards, and
Tu Vi use the public `shared/recall.js` formulas. Base activity materials use
source-extracted `activityDrops.gl/xl` rates with server stochastic rounding,
bound splits, and the public daily-material lottery. Unlike a preview, this is
an actual native item grant. No quest completion, vault completion, progression
unlock, live activity participation, or current-day counters are fabricated.

Monthly festival actions are native ports of the public `liveContent.js`
account, calendar, earn, and action functions (`Tt`, `Et`, `Nt`, `Bt`). The
checked-in `ui_festival_public.json` is extracted from that public module,
`activityDrops.js`, and `tinhVuc.js`. Tests import the actual public JavaScript
and compare the frozen configuration, recall rates, prices, and native economic
action results. The server uses the shipped default configuration; no separate
private festival configuration or operator service is assumed.

The public engine accepts a server-selected point amount for world callbacks
without exposing that private callback's conversion table. The local policy is
20 points per actual ordinary field-boss completion and 30 per Hoang Lang clear,
subject to the public daily source caps, total cap, and seven earning days per
round. The bounty event awards boss points only for the exact source-derived
rotating list of level-appropriate, reachable field bosses. Public journey
tasks award their exact configured 30 points at their completion thresholds.
The generic server progress hook and the specific actual-kill bounty hook are
separate to avoid double credit. Community totals and member thresholds are
computed from persisted characters, including offline characters; they are
local server totals, not a remote cross-server community service.

Exchanges enforce offer, book/page, ownership, cosmetic-season, material-credit,
free/paid, bounty and craft gates. Pack purchases enforce shared day/round
markers and use Kim Phieu. Draw pity, paid/free ticket order, nine-cell grids,
board movement, and monthly featured rewards use server RNG. Rewards are bound.
Missing inventory space or currency rolls back the entire action, including
its limit marker and reward receipt. Paid Ngoc spend uses normal liveops spend
accounting only after a successful native grant.

Fish, memory, and runner sessions use the public durations, Vietnam-day game
rotation, server prompts and seed, sequential inputs, minimum input intervals,
goals, free-run caps, and practice rules. Restart preserves an active session.
Packets hide unopened memory cards and the grid prize location. The central
character projection omits the private festival account and receipt fields
from `me` and welcome messages.

Request receipts survive restart and bind the nonce to its entire operation.
Reward/payment receipts are retained for their whole calendar month; repeated
requests return the prior result without another debit or grant. The current
session's most recent input receipt is retained under a fixed key and earlier
inputs are rejected by the monotonic sequence. Quit is an idempotent session
cleanup and does not append receipts. At 16,384 retained monthly receipts new
economic/start actions return `limit` instead of evicting a paid receipt and
allowing its replay; viewing, current-session input, and quitting still work.

This implementation does not grant geo-restricted availability based on an
untrusted client country. The local server has no authoritative country policy
service, so its ordinary local deployment policy applies to festival actions.
