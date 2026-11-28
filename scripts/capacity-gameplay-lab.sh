#!/usr/bin/env bash
# Local release-binary H5 gameplay lab. Game + PostgreSQL share one cgroup.
set -euo pipefail
project_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
lab_name="${H5_LAB_NAME:-game2-h5-capacity-current}"
lab_port="${H5_LAB_PORT:-3180}"
label='vn.thiendaoh5.disposable-capacity-lab'
binary="${H5_LAB_BINARY:-$project_dir/../tutienpixel/target/release/thiendaoh5-server}"
mixed="${H5_LAB_MIXED:-0}"
pixel_port="${H5_LAB_PIXEL_PORT:-3189}"
pixel_dir="$project_dir/../tutienpixel"
pixel_binary="${H5_LAB_PIXEL_BINARY:-$pixel_dir/target/release/tutienpixel-server}"
validate_target() {
  [[ "$lab_name" =~ ^[a-zA-Z0-9][a-zA-Z0-9_.-]+$ && "$lab_port" =~ ^[0-9]{1,5}$ ]] || exit 2
  lab_port=$((10#$lab_port))
  ((lab_port >= 1024 && lab_port <= 65535)) || exit 2
  case "$lab_port" in 3000|3001|3100|3101|5173|5174) echo 'Refusing a game/development port.' >&2; exit 2;; esac
  [[ "$mixed" == 0 || "$mixed" == 1 ]] || { echo 'H5_LAB_MIXED must be 0 or 1.' >&2; exit 2; }
  if [[ "$mixed" == 1 ]]; then
    [[ "$pixel_port" =~ ^[0-9]{1,5}$ ]] || exit 2
    pixel_port=$((10#$pixel_port))
    ((pixel_port >= 1024 && pixel_port <= 65535 && pixel_port != lab_port)) || exit 2
    case "$pixel_port" in 3000|3001|3100|3101|5173|5174) echo 'Refusing a Pixel game/development port.' >&2; exit 2;; esac
  fi
  local endpoint="${DOCKER_HOST:-}"
  if [[ -n "${DOCKER_CONTEXT:-}" ]]; then endpoint="$(docker context inspect --format '{{.Endpoints.docker.Host}}' "$DOCKER_CONTEXT")"; elif [[ -z "$endpoint" ]]; then endpoint="$(docker context inspect --format '{{.Endpoints.docker.Host}}')"; fi
  [[ "$endpoint" == unix:///* ]] || { echo 'Requires local Docker Unix socket.' >&2; exit 2; }
}
require_lab() {
  validate_target
  [[ "$(docker inspect --format "{{index .Config.Labels \"$label\"}}" "$lab_name")" == true ]] || { echo 'Not a disposable H5 lab; refusing.' >&2; exit 1; }
  [[ "$(docker inspect --format '{{(index (index .NetworkSettings.Ports "3000/tcp") 0).HostIp}}:{{(index (index .NetworkSettings.Ports "3000/tcp") 0).HostPort}}' "$lab_name")" == "127.0.0.1:$lab_port" ]] || { echo 'Lab publish address does not match.' >&2; exit 1; }
}
start_game() {
  local password
  password="$(docker exec "$lab_name" printenv POSTGRES_PASSWORD)"
  docker exec --detach --user postgres \
    --env "DATABASE_URL=postgres://h5_lab:$password@127.0.0.1:5432/h5_lab" \
    --env APP_ENV=test --env GAME_BASE_DIR=/opt/game --env BIND_ADDR=0.0.0.0 \
    --env PORT=3000 --env TOKIO_WORKER_THREADS=2 --env RUST_LOG=warn \
    "$lab_name" sh -c 'echo "$$" > /tmp/h5-capacity-server.pid; exec /opt/lab/server > /tmp/h5-capacity-server.log 2>&1'
  for ((attempt=0; attempt<90; attempt++)); do
    if curl --noproxy '*' --max-time 2 --fail --silent "http://127.0.0.1:$lab_port/readyz" >/dev/null; then return; fi
    sleep 1
  done
  docker exec "$lab_name" tail -30 /tmp/h5-capacity-server.log >&2
  echo 'Lab server did not become ready.' >&2; exit 1
}
start_pixel() {
  local password
  password="$(docker exec "$lab_name" printenv POSTGRES_PASSWORD)"
  docker exec --detach --user postgres \
    --env "DATABASE_URL=postgres://h5_lab:$password@127.0.0.1:5432/h5_lab" \
    --env APP_ENV=test --env GAME_BASE_DIR=/opt/pixel --env BIND_ADDR=0.0.0.0 \
    --env PORT=3001 --env TOKIO_WORKER_THREADS=2 --env RUST_LOG=warn \
    "$lab_name" sh -c 'echo "$$" > /tmp/pixel-capacity-server.pid; exec /opt/lab/pixel-server > /tmp/pixel-capacity-server.log 2>&1'
  for ((attempt=0; attempt<90; attempt++)); do
    if curl --noproxy '*' --max-time 2 --fail --silent "http://127.0.0.1:$pixel_port/ready" >/dev/null; then return; fi
    sleep 1
  done
  docker exec "$lab_name" tail -30 /tmp/pixel-capacity-server.log >&2
  echo 'Mixed lab Pixel server did not become ready.' >&2; exit 1
}
case "${1:-status}" in
  start)
    validate_target
    [[ -x "$binary" ]] || { echo 'Build release first, or set H5_LAB_BINARY to an executable.' >&2; exit 1; }
    if docker container inspect "$lab_name" >/dev/null 2>&1; then echo 'Lab container already exists; inspect or dispose it explicitly.' >&2; exit 1; fi
    lab_dir="$(mktemp -d /tmp/h5-capacity.XXXXXX)"
    cp -- "$binary" "$lab_dir/server"
    chmod 0755 "$lab_dir" "$lab_dir/server"
    extra_options=()
    if [[ "$mixed" == 1 ]]; then
      [[ -x "$pixel_binary" && -f "$pixel_dir/database.sql" ]] || { echo 'Mixed lab requires a final Pixel release binary and schema.' >&2; exit 1; }
      cp -- "$pixel_binary" "$lab_dir/pixel-server"
      chmod 0755 "$lab_dir/pixel-server"
      extra_options+=(--publish "127.0.0.1:$pixel_port:3001" --label 'vn.tutienpixel.disposable-capacity-lab=true' --label 'vn.thiendaoh5.mixed-lab=true' --mount "type=bind,source=$pixel_dir/web,target=/opt/pixel/web,readonly")
    fi
    password="$(od -An -N24 -tx1 /dev/urandom | tr -d ' \n')"
    docker run --detach --name "$lab_name" \
      --label "$label=true" --label 'vn.thiendaoh5.gameplay-lab=true' --label "vn.thiendaoh5.lab-dir=$lab_dir" \
      --cpus 2 --memory 1792m --memory-swap 1792m --pids-limit 512 \
      --publish "127.0.0.1:$lab_port:3000" \
      --env POSTGRES_USER=h5_lab --env POSTGRES_DB=h5_lab --env "POSTGRES_PASSWORD=$password" \
      --mount "type=bind,source=$lab_dir,target=/opt/lab,readonly" \
      --mount "type=bind,source=$project_dir/web,target=/opt/game/web,readonly" \
      "${extra_options[@]}" \
      postgres:16 postgres -c listen_addresses=127.0.0.1 -c shared_buffers=128MB -c max_connections=32 >/dev/null
    ready=false
    for ((attempt=0; attempt<60; attempt++)); do
      if docker exec "$lab_name" pg_isready -h 127.0.0.1 -U h5_lab -d h5_lab >/dev/null 2>&1; then ready=true; break; fi
      sleep 1
    done
    [[ "$ready" == true ]] || { echo 'Lab database did not become ready.' >&2; exit 1; }
    # Binary bootstraps its own independent, initially empty database.
    start_game
    if [[ "$mixed" == 1 ]]; then
      # Explicitly bootstrap only this new lab's independent Pixel schema.
      # The shared database keeps H5 under h5.* and Pixel under pixel.*.
      docker exec --interactive "$lab_name" psql -U h5_lab -d h5_lab --set ON_ERROR_STOP=1 --single-transaction < "$pixel_dir/database.sql" >/dev/null
      docker exec "$lab_name" psql -U h5_lab -d h5_lab --set ON_ERROR_STOP=1 --command \
        "UPDATE pixel.runtime_documents SET document_value = jsonb_set(jsonb_set(jsonb_set(document_value, '{starter,map_id}', '\"thanh_truc_lam\"'), '{starter,spawn_tx}', '10'), '{starter,spawn_ty}', '3') WHERE document_key = 'server_config';" >/dev/null
      start_pixel
      echo "Mixed Pixel ready: http://127.0.0.1:$pixel_port (same cgroup/PostgreSQL)."
      sha256sum "$lab_dir/pixel-server"
    fi
    echo "H5 lab ready: http://127.0.0.1:$lab_port (2 CPU, 1792 MiB shared, no swap)."
    sha256sum "$lab_dir/server"
    ;;
  status)
    require_lab
    docker inspect --format 'Id={{.Id}} CPUs={{.HostConfig.NanoCpus}} Memory={{.HostConfig.Memory}} MemorySwap={{.HostConfig.MemorySwap}} OOMKilled={{.State.OOMKilled}}' "$lab_name"
    docker stats --no-stream "$lab_name"
    docker exec "$lab_name" sh -c 'cat /sys/fs/cgroup/cpu.stat /sys/fs/cgroup/memory.current /sys/fs/cgroup/memory.peak /sys/fs/cgroup/memory.events; sha256sum /opt/lab/server'
    ;;
  restart)
    require_lab
    [[ "$(docker inspect --format '{{index .Config.Labels "vn.thiendaoh5.mixed-lab"}}' "$lab_name")" != true ]] || { echo 'Recreate a mixed lab to change either release binary.' >&2; exit 2; }
    [[ "$(docker inspect --format '{{index .Config.Labels "vn.thiendaoh5.gameplay-lab"}}' "$lab_name")" == true && -x "$binary" ]] || exit 1
    docker exec "$lab_name" sh -c 'kill -TERM "$(cat /tmp/h5-capacity-server.pid)"; for i in $(seq 1 50); do kill -0 "$(cat /tmp/h5-capacity-server.pid)" 2>/dev/null || exit 0; sleep 1; done; exit 1'
    lab_dir="$(docker inspect --format '{{index .Config.Labels "vn.thiendaoh5.lab-dir"}}' "$lab_name")"
    [[ "$lab_dir" == /tmp/h5-capacity.* && -d "$lab_dir" ]] || exit 1
    cp -- "$binary" "$lab_dir/server.next"
    chmod 0755 "$lab_dir/server.next"
    mv -- "$lab_dir/server.next" "$lab_dir/server"
    start_game
    sha256sum "$lab_dir/server"
    ;;
  stop)
    require_lab
    [[ "$(docker inspect --format '{{index .Config.Labels "vn.thiendaoh5.gameplay-lab"}}' "$lab_name")" == true ]] || exit 1
    docker stop --time 45 "$lab_name" >/dev/null
    docker rm --volumes "$lab_name" >/dev/null
    echo 'Disposed only the labelled H5 gameplay lab and its anonymous PostgreSQL volume.'
    ;;
  *) echo 'Usage: bash scripts/capacity-gameplay-lab.sh {start|status|restart|stop}' >&2; exit 2;;
esac
