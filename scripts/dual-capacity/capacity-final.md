# Reproduce the final simultaneous capacity check

Run these commands from the parent workspace containing adjacent `thiendaoh5/` and `tutienpixel/` Git checkouts. The tracked harness lives in `thiendaoh5/scripts/dual-capacity/`; it exercises both checkouts.

This harness starts four isolated containers using a locally cached `postgres:16-bookworm` image. The two games use explicit frozen release binaries and independent fresh PostgreSQL clusters. It does not build or pull images. Database ports remain private; game ports bind only to loopback. Existing labs, development servers, databases and volumes are untouched.

| Service | CPU quota | RAM, no swap |
| --- | ---: | ---: |
| H5 game | 0.75 | 512 MiB |
| H5 PostgreSQL | 0.25 | 256 MiB |
| Pixel game | 0.75 | 512 MiB |
| Pixel PostgreSQL | 0.25 | 256 MiB |
| Total | 2 | 1536 MiB |

These are the individual caps in both `compose.vps-small.yaml` overrides. The games run in production mode with unprivileged users, read-only roots and explicit HTTPS origin configuration. The local test clients use loopback HTTP/WebSockets; this does not exercise a TLS proxy. The 512 MiB host allowance is nominal on a 2 GiB VPS; testing on a larger shared development machine does not prove that the host itself fits that allowance.

Run the current-source backend gate from a workspace containing both checkouts. Each gate records all Rust/Cargo/SQL inputs before and after the complete test suite and rejects a passing test run if those inputs changed. The downstream helper accepts only that unchanged successful result, runs the isolated PostgreSQL gate, then creates a fresh release binary. Use a new label for each attempt; do not reuse an older successful snapshot after source edits.

```sh
node thiendaoh5/scripts/dual-capacity/test-final-current.mjs thiendaoh5 release-candidate
node thiendaoh5/scripts/dual-capacity/finish-final-backend.mjs thiendaoh5 release-candidate
node thiendaoh5/scripts/dual-capacity/test-final-current.mjs tutienpixel release-candidate
node thiendaoh5/scripts/dual-capacity/finish-final-backend.mjs tutienpixel release-candidate
```

The full gate deliberately unsets runtime database variables; PostgreSQL tests use only disposable databases created by the project's Make targets. The helpers store raw logs and before/after manifests under the workspace's `artifacts/capacity/2026-11-29/`. The shared source manifest also recursively tracks literal Rust `include!`, `include_str!` and `include_bytes!` inputs outside `src/`, including the Pixel rift catalog and client-contract fixtures. Symlinked, computed or checkout-escaping includes fail closed. Share one existing Cargo target directory to avoid duplicating dependencies. A test or build result with `sourceStable: false` remains failed verification evidence even when Cargo itself exits successfully.

After backend tests pass, freeze both release files and keep them unchanged until load verification and provenance capture finish. Run fixture tests without a game or Docker mutation:

```sh
node --test thiendaoh5/scripts/dual-capacity/capacity-final.test.mjs
node --test thiendaoh5/scripts/dual-capacity/fingerprint-final-capacity.test.mjs
```

After the source is frozen and backend checks pass, the release helper records per-file Rust/Cargo/SQL hashes before and after `cargo build --release --locked`. It returns a preserved binary path and SHA256 only when compilation succeeds and the input manifests match. A build with changed inputs exits unsuccessfully even if Cargo completed. Use one existing shared target directory to avoid duplicating large dependency trees; build both games before starting measurement:

```sh
export CARGO_TARGET_DIR=/absolute/workspace/tutienpixel/target
node thiendaoh5/scripts/dual-capacity/build-final-capacity.mjs thiendaoh5 /absolute/report-directory
node thiendaoh5/scripts/dual-capacity/build-final-capacity.mjs tutienpixel /absolute/report-directory
```

Use each successful result's `binaryPath` below. Keep the source, embedded SQL and runtime frontend output unchanged through the run, and record any later test-only fixture changes separately from production inputs.

Before starting the lab, capture provenance using those two successful release result files. This streams SHA256 hashes without copying the multi-GiB asset tree. It checks the complete Rust/Cargo/SQL build manifests and frozen binaries before and after hashing H5 runtime `dist/`, `assets/`, `public/` and root HTML, the whole Pixel `web/`, actual SQL, all harness copies present in the workspace and their recursive local driver imports. H5 `node_modules/`, `release/` and `android/` are excluded. Capture stops before the runtime walk if either release or source precheck fails.

The payload explicitly records presence or absence of each harness copy. The copy containing the invoked helper must exist with all five entrypoints; every other present copy must also be complete. An absent optional copy is supported, and verification rejects adding or removing a copy.

For the separately evidenced H5 test-fixture adjustment, capture accepts an optional `--h5-test-attestation PATH` argument. Version 1 permits only the two exact `src/ws.rs` fixture transformations within its existing `#[cfg(test)]` module, with pinned built/current file hashes and complete 134-entry source manifests. The sidecar stores both full manifests, the original `.after.json` checksum and exact reverse patch. Capture checks the proof before and after runtime hashing; verify rereads it automatically. `buildSources` retains the actual current source hash, while the release record retains its original build hash. Every other source change requires a matching rebuild.

```sh
node thiendaoh5/scripts/dual-capacity/fingerprint-final-capacity.mjs capture \
  /absolute/report-directory/provenance-before.json \
  /absolute/report-directory/thiendaoh5-release.result.json \
  /absolute/report-directory/tutienpixel-release.result.json
```

After measurement and durability checks finish, verify the same inputs before disposing the lab. Both commands require a new output path, save a sanitized success/failure artifact and exit unsuccessfully on invalid provenance or any added, removed or changed input. Keep both artifacts with the load report; provenance is an edit guard, not an atomic filesystem snapshot.

```sh
node thiendaoh5/scripts/dual-capacity/fingerprint-final-capacity.mjs verify \
  /absolute/report-directory/provenance-before.json \
  /absolute/report-directory/provenance-after.json
```

The historical admission defaults remain H5 `5` and Pixel `10`. To test larger populations, explicitly set `FINAL_H5_WS_LIMIT` and `FINAL_PIXEL_WS_LIMIT` before creating the lab. Each accepts only a decimal integer from `1` through `10000`; whitespace, leading zeros, fractions and scientific notation are rejected. These are connection admission ceilings, not measured capacity or extra CPU/RAM. Fixture creation, inspection and the sanitized report use the same ceilings. Missing, duplicate, malformed or changed container admission settings fail inspection.

Choose a fresh dedicated suffix and unused ports. Keep the same lab name, two ports and two admission limits for start, status, measurement and disposal; changing either limit does not resize an existing owned fixture:

```sh
export FINAL_LAB_NAME=game2-final-capacity-confirm
export FINAL_H5_PORT=3190
export FINAL_PIXEL_PORT=3191
export FINAL_H5_WS_LIMIT=5
export FINAL_PIXEL_WS_LIMIT=10
export FINAL_LAB_ACK=disposable
export H5_FINAL_BINARY=/absolute/frozen/thiendaoh5-server
export PIXEL_FINAL_BINARY=/absolute/frozen/tutienpixel-server
node thiendaoh5/scripts/dual-capacity/capacity-final-lab.mjs start
node --experimental-websocket thiendaoh5/scripts/dual-capacity/probe-dual-final-capacity.mjs \
  --h5 5 --pixel 10 --duration 180 --warmup 10 \
  --out /absolute/existing/report-directory/dual-final.json
node thiendaoh5/scripts/dual-capacity/capacity-final-lab.mjs status
```

The measurement runner requires an empty owned lab. Every distinct population/duration experiment uses a fresh lab; a failed run is retained as failed. Account/password/token data lives only in the disposable databases and process memory, and is excluded from the report.

After saving the baseline report, verifying provenance and disposing that exact lab, advance conservatively through fresh fixtures:

| Stage | H5 clients / limit | Pixel clients / limit | Measurement | Warmup |
| --- | ---: | ---: | ---: | ---: |
| Historical baseline | 5 | 10 | 180 seconds | 10 seconds |
| Ramp 1 | 10 | 15 | 180 seconds | 10 seconds |
| Ramp 2 | 15 | 20 | 180 seconds | 10 seconds |
| Short soak at the last passing population | Same as passing stage | Same as passing stage | 1800 seconds | 10 seconds |

For example, with the same frozen binaries and a new output path, Ramp 1 is:

```sh
export FINAL_LAB_NAME=game2-final-capacity-h10-p15
export FINAL_H5_WS_LIMIT=10
export FINAL_PIXEL_WS_LIMIT=15
node thiendaoh5/scripts/dual-capacity/capacity-final-lab.mjs start
node --experimental-websocket thiendaoh5/scripts/dual-capacity/probe-dual-final-capacity.mjs \
  --h5 10 --pixel 15 --duration 180 --warmup 10 \
  --out /absolute/existing/report-directory/dual-h10-p15.json
node thiendaoh5/scripts/dual-capacity/capacity-final-lab.mjs status
```

Verify provenance again and dispose using those same exported values before attempting another fresh stage. Save a separate report for every stage, including failures, and stop increasing load when any gate fails. The runner rejects a requested population above either configured ceiling before Docker access, account creation or controlled restarts. Capture fresh provenance after any harness edit; earlier fingerprints describe the earlier harness. No admission setting changes the fixed total 2 CPU / 1536 MiB resource budget or relaxes the fresh-account, durability or provenance checks.

The default `--rooms 1` is the hotspot layout: all H5 clients join one native room and all Pixel clients join one native channel. The hotspot Pixel ramp stops at 20. A server's room/channel capacity remains enforced; increasing the global WebSocket ceiling cannot bypass it.

Use `--rooms 2` through `--rooms 5` for the distributed layout. Each client joins native H5 line / Pixel channel `index % rooms + 1` through the existing drivers and protocols. Both populations must cover all requested rooms, and the native servers must advertise enough lines/channels. The report records layout, room count, expected and observed distributions and each client's exact expected/observed native room. Timing starts only after the H5 room/alive and Pixel map/channel/snapshot preconditions pass. Verdicts require every client's exact assignment and measured PvE hits in every requested room, in addition to all existing per-client liveness, progress, durability and resource guards.

Pixel native preparation saves characters in starter channel 1. Distributed admission therefore connects and transfers clients targeting other channels first, then admits clients whose final target is channel 1. This preserves native login headroom when every final channel is exactly at its player cap. Client arrays and evidence retain their original index order, and every client still passes the native target-channel/snapshot checks.

After a passing hotspot stage, compare a fresh distributed fixture at the same population. Then increase distributed populations conservatively with new fixtures; for example `10/15`, `25/50`, then `50/100` H5/Pixel over five rooms/channels, stopping on the first failure. For a fresh five-room `25/50` experiment:

```sh
export FINAL_LAB_NAME=game2-final-capacity-h25-p50-r5
export FINAL_H5_WS_LIMIT=25
export FINAL_PIXEL_WS_LIMIT=50
node thiendaoh5/scripts/dual-capacity/capacity-final-lab.mjs start
node --experimental-websocket thiendaoh5/scripts/dual-capacity/probe-dual-final-capacity.mjs \
  --h5 25 --pixel 50 --rooms 5 --duration 180 --warmup 10 \
  --out /absolute/existing/report-directory/dual-h25-p50-r5.json
node thiendaoh5/scripts/dual-capacity/capacity-final-lab.mjs status
```

Verify provenance and dispose with the same exported values before another experiment. Keep separate evidence for hotspot and distributed runs; these remain ordinary native PvE workloads. Boss events require a separate explicit native boss workload and verdict. A 1800-second pass is a short soak, not evidence of multi-day stability.

The runner registers accounts through the real password APIs, creates native characters, joins the real combat maps, and drives H5 auto-PvE at 5 movement inputs/s and Pixel ordinary PvE at 10 movement inputs/s plus 1 attack attempt/s. Every client sends one application ping/s. Pixel navigation reads the lab's authoritative map catalog and respects blocking tiles, decorations, visible props and dangerous story guards. It never changes player stats or grants rewards through SQL.

Both games share one measurement start/end barrier. A pass requires every client alive in its exact intended native room/map/channel, measured PvE hits in every requested room, actual authoritative gameplay progress, at least 4.5 H5 or 9 Pixel movement inputs/s per client, no current or recovered authoritative-motion gap over 20 seconds, per-client ping completion, no recovered ping/snapshot outage over two seconds, zero protocol/snapshot-delta errors or disconnects, passing periodic readiness checks, complete resource coverage, and no lifetime cgroup OOM. Cgroup CPU/RAM is measured for all four containers and summed at each sample. Driver CPU and event-loop delay are recorded separately outside the budget.

Reward baselines are read after warmup, and the report records the small baseline-to-measurement overhead. After load stops, both game processes must shut down cleanly. Progression, currency, inventory and equipment digests must match exactly after restart, and every account must authenticate again with its password. Each fresh token must then rejoin through the native WebSocket protocol and reload the saved character's identity, progression, currency, inventory and equipment before durability can pass. These reload checks send no movement, attack, automation or character-creation commands. This verifies durable reload for the measured native characters. It does not prove every game activity, browser rendering, device FPS, WAN latency, event peaks, database growth or multi-day stability.

Dispose only this exact owned lab after saving its sanitized report/logs:

```sh
node thiendaoh5/scripts/dual-capacity/capacity-final-lab.mjs stop
```

The stop command verifies immutable container IDs, exact limits, labels, ports, mounts, volume ownership and network identity before removing those four containers, their two synthetic database volumes and dedicated network. Reports stored outside Docker remain available. Report an observed passing workload with its duration and binary hashes; do not present a finite local pass as an absolute safe production CCU ceiling.
