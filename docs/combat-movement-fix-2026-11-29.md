# H5 combat effects and delayed movement — 2026-11-29

The H5 client now chooses monster skill artwork from the actual ability and species. Delayed movement replies retain the input entered after the acknowledged position, including the final manual-to-auto handoff.

## Changes

- `web/src/game/engine/monsterSkillVisuals.js` maps all 305 deployed ability IDs to 93 profiles in 19 visual families. Existing animations, particles, and ground art express charges, claws, stomps, webs, venom, fire, frost, lightning, and other mechanics. Species variants retain their elemental signature.
- The active FX dispatcher in `web/src/game/data/liveHero.js` uses those profiles for warmup and impact. Warmup explicitly requests only its selected animation through the existing asset loader: normal-mode readiness probes alone do not load cold art. Cache reuse, retries, and suppression rules are retained. Red warning geometry continues to show the server's damage area. Impacts use skill artwork; cold textures immediately use semantic vector outlines. Concurrent detailed effects and particles are bounded.
- Authoritative impacts cancel their matching warning images, tween, timer, and owned caster tint. Delayed telegraph/impact batches cannot resume a completed windup. Replacement and expiry clean warning entries; a different ability's late impact preserves the newer warning.
- `movementPrediction.js` retains bounded sent and unsent displacement history. Correlated replies consume acknowledged input and replay later input through current speed, control effects, terrain, and actor collisions. Old, duplicate, unknown, and wrong-epoch replies are ignored. Explicit server teleports reset prediction.
- The world controller retains predicted movement until its final committed acknowledgement when the server advertises `moveAck`. Older servers retain their schema-based auto movement. Ordinary visual reconciliation glides; actual teleports snap.
- A final waypoint smaller than the 0.01-tile sample threshold now commits when movement stops, including an immediate auto handoff. Previously that unsent step could leave `awaitingMove` true indefinitely and freeze auto movement. The regression failed before this change and passes with both stopping paths; idle frames do not resend the final packet.
- `src/ws.rs` computes movement credit after waiting for room/database locks. It acknowledges sequenced movement only after the position commit and room update, and correlates rejected positions with the original input. Auction settlement runs in nonoverlapping global housekeeping instead of blocking each room tick. Chase/patrol updates carry small movement deltas.
- Canvas UI painting and face texture uploads share a 4 ms per-scene frame budget with bounded queue visits. This removes the previous 48 ms urgent flush and unbounded face queue. A single rasterization/upload remains indivisible.

## Automated validation

- Backend: `cargo test --all-targets --locked -- --test-threads=4` completed with **1,254 passed, 1 ignored, 0 failed**. Database environment variables were unset for that run. The real WebSocket handshake test also passed after the movement capability handshake was added.
- Frontend: the final full suite completed with **490 passed, 0 failed**, including movement, network, actor, skill rendering, and paint scheduler regressions. The selected-artwork loader regression exercises the actual asset loader and FX dispatcher in normal mode. The focused prediction/controller/backpressure suite completed with **24 passed, 0 failed** after the final-waypoint fix.
- Production frontend build succeeded; the closure checker resolved all references across **1,002 files**.
- Aligned backend release SHA-256: `5229f67a669facf6278f034620ee57900122f600265a5e4b0863dc3215176238`.
- Browser fixture frontend release: `32be45f0b0cbde53f937281bfc01c4f901fff069c8fcd9fb3afe9ce785770c7d`.

## Browser validation

The browser check uses a copied production frontend and aligned backend, a disposable loopback PostgreSQL database, and a temporary account. It checks actual keyboard movement, ordered 200–500 ms delayed room packets, manual/auto handoff, stale acknowledgement replay, and naturally spawned normal-monster/boss attacks. Combat assertions cover cold-texture vector fallback, loaded skill animations, and warning ownership cleanup.

Asset paths in the isolated source root must remain contained within that root; use copies or hardlinks rather than escaping symlinks. The check verifies the real boss WebP response bytes before gameplay assertions. This avoids treating a fixture asset-routing failure as a renderer failure.

Run from the workspace root with Node 22 and an aligned release binary:

```sh
SMOKE_MOVEMENT=1 SMOKE_H5_COMBAT=1 \
TKL_BINARY=/absolute/path/to/thiendaoh5-server \
TKL_SOURCE_DIR=/absolute/path/to/isolated-h5-snapshot \
SMOKE_SCREENSHOT_DIR=/absolute/path/to/verification-output \
node scripts/verify-projects.mjs thiendaoh5 --browser
```

The final gameplay checks passed against that immutable client/server pair:

| Check | Result |
| --- | --- |
| Keyboard movement and sprite gait | Passed; committed/rendered position converged |
| Manual movement with ordered 200–500 ms delayed packets | 0.767 tiles of travel; 11 acknowledgements; 0 backward simulation/render motion; final server gap 0 |
| Manual stop | 0.001-tile final rounding adjustment |
| Return along a real controller route | Reached the anchor, cleared pending input, and converged without a forced fixture flush |
| Auto/manual steering with delayed packets | 1.073 tiles of travel; 12 acknowledgements; 0 backward simulation/render motion; 0 release rollback; final server gap 0 |
| Replayed stale acknowledgements | Ignored without position, epoch, or acknowledged-sequence mutation |
| Live Dã Trư charge | Real attacks/hits in both directions; cold-art Graphics fallback; warning and windup tint cleared |
| Live Bạo Nha Trư Vương | Real attacks/hits in both directions; `xungPhong` rendered `bcChargeAnim`; `diaChan` rendered `bcStompAnim`; warnings and windup tint cleared |

Observed acknowledgement delivery was 383–531 ms for manual movement and 399–611 ms for auto; headless scheduling adds time beyond the requested artificial delay. Assertions inspect real simulation and rendered coordinates, actual semantic animation calls, and cold-texture Graphics; the fixture does not fabricate combat events.

Evidence is in the workspace `artifacts/verification/h5-combat-movement-2026-11-29/` directory:

- `thiendaoh5-combat-movement.json` — successful movement and combat checks, generated at 2026-11-29 05:55:57 UTC.
- `thiendaoh5-run-manifest.json` — binds that result to the exact frontend/backend builds, command, ordinary movement/real-return checks, and aggregate resource-audit status.
- `thiendaoh5-daTru-skill.png` — normal-monster encounter.
- `thiendaoh5-baoNhaTruVuong-skill.png` — boss encounter; inspected to confirm visible game art and combat.

The gameplay probe completed successfully. The surrounding resource audit exited with an ambient-audio 404 for `/assets/amb/meadow.mp3`. The catalog references that key, but the original repository and isolated asset directory contain only `amb/village.mp3`; this is a missing source asset, not a snapshot-routing issue. It was left outside this combat/movement change. The aggregate integration command therefore exited 1, and is **not** reported as an all-green integration run. Inventory and admin checks passed. Completed gameplay stages were not rerun for this unrelated resource failure.

## Scope and limits

These are local source/build changes. The existing game containers and player database were not redeployed or modified. Headless Chrome with SwiftShader verifies behavior and rendered objects; it does not establish phone FPS or eliminate real network latency. Skill effects reuse installed game art; damage, cooldowns, and server attack geometry remain authoritative.
