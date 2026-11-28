# Local H5 idle-session capacity lab

This lab measures authenticated, connected H5 sessions with one native application ping per second. Each test user registers, creates a real character and joins a native line over `/ws/world`. The benchmark sends no movement, attack, PvP, GM or admin command. Idle H5 world patches are conditional; their count is reported, but a constant snapshot rate is not invented as an idle-session requirement.

The game and a fresh PostgreSQL database share exactly 2 CPU cores and 1792 MiB of RAM with swap disabled. The remaining 256 MiB of a 2 GiB VPS is reserved for its operating system. PostgreSQL has no published host port. The load generator runs outside the constrained container. These are per-game measurements; running both games on the same VPS requires a separate combined-budget test.

For the separately provisioned workspace dual-game lab, pass `--lab-budget shared --lab-container game2-dual-capacity-lab`. This mode additionally requires the explicit dual-lab marker and allows the second game's dedicated loopback port; PostgreSQL ports remain private. It measures the same H5 idle workload against the shared 2 CPU/1792 MiB cgroup. Record simultaneous Pixel activity and both report time windows before drawing a combined-VPS conclusion.

```sh
node --test scripts/load-test.test.mjs
H5_LAB_ACK=disposable bash scripts/capacity-lab.sh start
node --experimental-websocket scripts/load-test.mjs \
  --url http://127.0.0.1:3180 --lab-ack disposable \
  --scenario distributed --rooms 5 --stages 10,25,50,100,250,500 \
  --duration 90 --warmup 5 --out /tmp/h5-idle-distributed.json
H5_LAB_ACK=disposable bash scripts/capacity-lab.sh status
H5_LAB_ACK=disposable bash scripts/capacity-lab.sh stop
```

Node 22+ enables WebSocket by default. Node 20 needs `--experimental-websocket`. The scripts use Node built-ins and require no npm dependencies. Starting the lab builds an optimized release binary; no product service or existing database is used. Destroying the lab removes its PostgreSQL data and the exact temporary binary directory owned by that lab.

After the complete test suite and final release build, set an explicit `H5_LAB_BINARY=/absolute/path/to/thiendaoh5-server` to copy that frozen release instead of building again. The script verifies the copy by SHA-256 and never modifies the supplied file. This mode requires a compatible runtime image already cached locally; it never builds or pulls an image. Set `H5_LAB_IMAGE=postgres:16` if that cached image is required by the host-built binary's glibc version. The default Docker build uses `postgres:16-bookworm`. Use the same `H5_LAB_IMAGE`, name and port for status/stop as for start. Record the runner's actual binary fingerprint before attributing results to a source revision.

The URL and disposable acknowledgement are mandatory. Only literal `127.0.0.1` or `[::1]` HTTP origins with the dedicated lab port are accepted. Existing game/development ports `3000`, `3001`, `3100`, `3101`, `5173` and `5174` are rejected. Set an unreserved `H5_LAB_PORT` consistently for lab startup and the runner if port 3180 is occupied. `H5_LAB_NAME` similarly changes the container name. Before making any HTTP request, the runner inspects the container's disposable label, actual port mapping, isolated database name, running state and exact resource limits. Health, signup and character POST requests all reject redirects.

Every run creates fresh `lab_...` identities. There is no token cache or login against existing accounts, and output reports contain no passwords or session tokens. Account creation is paced separately with `--signup-rate 2`; steady-state measurement begins after paced admission (`--connect-rate 5`) and warmup. Reports include the total account count because previously created accounts still contribute to database and in-memory size when a lab is reused. Start a new lab for independent comparisons.

`hotspot` joins line 1. `distributed` spreads connections across the requested number of native lines, verifies that the server advertises those lines, and verifies each admitted line. The current default configuration admits 100 players per line across five lines. A full line is a measured admission limit, not evidence that the process crashed or exhausted its memory. The runner preserves these native limits.

A stage passes only when every target client remains admitted, every client receives at least 80% of its expected pongs, application ping p95 stays at or below `--max-rtt 200` ms, no ping times out, no client stalls, no protocol/admission/transport error occurs, exact-container cgroup samples remain readable and PostgreSQL+server report no OOM event. Cgroup CPU, throttling, memory and OOM deltas are included. The runner also checks its own CPU use and event-loop lag; generator use above 0.9 CPU core or event-loop lag p95 above 50 ms means the driver cannot establish server capacity at that stage. Default stages stop at the first failure.

With `--out`, the full report is written to that file and stdout contains only a compact result. Stage progress remains on stderr.

Reports distinguish account setup, admission/warmup and measured steady state. Use at least 60–90 seconds per stage for capacity decisions; a two-second fixture only tests the harness. The highest passing tested stage is a lower bound for this exact idle workload. It does not measure active combat, boss/event bursts, login bursts, browser rendering/FPS, mobile memory, internet latency, DDoS resilience, long-session operation or a shared VPS running both games. Those workloads require their own recorded measurements before deriving a release player cap.

## Active gameplay complement

`capacity-load.mjs` uses the same disposable lab, with native server auto-PvE, legitimate small position inputs at 5 Hz and application ping at 1 Hz. It verifies the client's own positive damage against server-advertised monsters; zero-damage dodges and passive reflection do not satisfy combat verification. Total hit attempts and positive damage are reported separately. After a real death and server respawn, the bot enables auto-PvE again through the same public action; it grants no HP/items and bypasses no cooldown. Reports count deaths, auto resumes, live/moving clients and the minimum per-client input rate to expose a workload drifting idle. Hotspot tests use `--rooms 1`; distributed tests spread players across the requested native lines. Competition for monsters can limit how many players score hits, so reports include active hitters and total hits separately.

```sh
node --test scripts/capacity-load.test.mjs
node --experimental-websocket scripts/capacity-load.mjs \
  --url http://127.0.0.1:3180 --lab-name thiendaoh5-capacity-lab \
  --lab-ack disposable --stages 5,10,25 --rooms 1 \
  --stored-characters 100 --duration 60 --warmup 10 \
  --accounts /tmp/h5-gameplay-accounts.json --out /tmp/h5-gameplay.json
```

Run active stages in a freshly created lab for a controlled population. The optional account cache is mode 0600 and belongs to the exact container ID; a recreated lab requires a different or removed cache. `--stored-characters` prepares a fixed population before measurements, and the report separately verifies the real PostgreSQL character count. `--prepare-only true` prepares accounts without opening gameplay sockets. Reports contain neither passwords nor tokens. A failed stage stops the ramp and exits with status 1; setup or harness errors exit with status 2.

Active pass requires all admissions, every client receiving at least 80% of expected pongs, application ping p95 ≤200 ms, ≥95% aggregate completion allowing one in-flight ping per player, no ping older than two seconds at stage end, verified PvE hits, no protocol/disconnect/OOM error, readable resource evidence and an unsaturated driver. Replies can cross the warmup boundary, so pongs and pings inside a stage may differ by an in-flight packet. Cgroup and host I/O PSI are recorded to expose storage-pressure interference.

For the workspace two-game lab, set `--lab-name game2-dual-capacity-lab` and its dedicated H5 URL. The active runner requires the explicit dual-lab marker, private SQL ports and both binary hashes. This lab runs two independent PostgreSQL clusters. Time-align both games' active workload stages to measure their combined budget; a single active game with the other idle cannot establish combined active capacity.
