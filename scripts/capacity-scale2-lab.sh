#!/usr/bin/env bash
# Disposable local lab: PostgreSQL 16 and the release game share one cgroup.
# Never reads an operator's DATABASE_URL, data directory, or another game repo.
set -euo pipefail

project_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
lab_name="${H5_LAB_NAME:-thiendaoh5-capacity-lab}"
lab_host="${H5_LAB_HOST:-127.0.0.1}"
lab_port="${H5_LAB_PORT:-3180}"
command_name="${1:-status}"
marker_label='vn.thiendaoh5.disposable-capacity-lab'
run_label='vn.thiendaoh5.capacity-run-id'
directory_label='vn.thiendaoh5.lab-dir'
name_label='vn.thiendaoh5.lab-name'
runtime_image="${H5_LAB_IMAGE:-postgres:16-bookworm}"
supplied_binary="${H5_LAB_BINARY:?Set H5_LAB_BINARY to the approved frozen executable; this lab never builds.}"
supplied_sql="${H5_LAB_SQL:?Set H5_LAB_SQL to the approved frozen database.sql.}"
[[ "$supplied_sql" == /* && -f "$supplied_sql" && ! -L "$supplied_sql" ]] || { printf "%s\n" "Approved absolute frozen SQL file required." >&2; exit 2; }
memory_bytes=1879048192

fail() { printf '%s\n' "$*" >&2; exit 2; }

[[ "$#" -le 1 ]] || fail 'Usage: bash scripts/capacity-scale2-lab.sh {start|status|stop}'
case "$runtime_image" in
  postgres:16-bookworm|postgres:16) ;;
  *) fail 'H5_LAB_IMAGE must be postgres:16-bookworm or postgres:16.' ;;
esac
case "$command_name" in
  start|stop)
    [[ "${H5_LAB_ACK:-}" == disposable ]] ||
      fail 'Set H5_LAB_ACK=disposable to explicitly create or dispose synthetic lab data.'
    ;;
  status) ;;
  *) fail 'Usage: bash scripts/capacity-scale2-lab.sh {start|status|stop}' ;;
esac
[[ ( "$lab_name" =~ ^thiendaoh5-capacity-lab([.-][a-zA-Z0-9][a-zA-Z0-9_.-]*)?$ || "$lab_name" == game2-h5-scale2-owned ) && ${#lab_name} -le 128 ]] ||
  fail 'H5_LAB_NAME must use the dedicated capacity-lab prefix or exact game2-h5-scale2-owned scale2 name.'
[[ "$lab_host" == 127.0.0.1 ]] || fail 'H5_LAB_HOST must be exactly 127.0.0.1; this lab is local only.'
[[ "$lab_port" =~ ^[0-9]{1,5}$ ]] || fail 'H5_LAB_PORT must be an integer between 1024 and 65535.'
lab_port=$((10#$lab_port))
(( lab_port >= 1024 && lab_port <= 65535 )) || fail 'H5_LAB_PORT must be between 1024 and 65535.'
case "$lab_port" in
  3000|3001|3100|3101|5173|5174)
    fail 'Refusing an existing game/development port; use a dedicated lab port such as 3180.'
    ;;
esac
command -v docker >/dev/null 2>&1 || fail 'Docker is required for the disposable local lab.'
# A remote Docker context would publish on a different host than the loopback
# address used by the workload runner. Refuse that ambiguity before any write.
docker_endpoint="${DOCKER_HOST:-}"
if [[ -n "${DOCKER_CONTEXT:-}" ]]; then
  docker_endpoint="$(docker context inspect --format '{{.Endpoints.docker.Host}}' "$DOCKER_CONTEXT")"
elif [[ -z "$docker_endpoint" ]]; then
  docker_endpoint="$(docker context inspect --format '{{.Endpoints.docker.Host}}')"
fi
[[ "$docker_endpoint" == unix:///* && "$docker_endpoint" != *[$'\n\r\t ']* ]] ||
  fail 'Use a local Docker Unix-socket endpoint; remote Docker endpoints are not supported.'

safe_directory() {
  local directory="$1" expected_run="$2" saved_run=''
  [[ "$directory" =~ ^/tmp/thiendaoh5-capacity\.[a-zA-Z0-9]{8}$ &&
     -d "$directory" && ! -L "$directory" &&
     -f "$directory/owner" && ! -L "$directory/owner" ]] || return 1
  [[ "$(stat -c '%u' -- "$directory")" == "$(id -u)" ]] || return 1
  IFS= read -r saved_run < "$directory/owner" || return 1
  [[ "$saved_run" == "$expected_run" && "$saved_run" =~ ^[a-f0-9]{32}$ ]]
}

remove_directory() {
  local directory="$1" expected_run="$2" filename entry
  safe_directory "$directory" "$expected_run" || return 1
  # No recursive removal: an unexpected file or a symlink makes cleanup stop.
  for entry in "$directory"/* "$directory"/.[!.]* "$directory"/..?*; do
    [[ -e "$entry" || -L "$entry" ]] || continue
    case "${entry##*/}" in
      server|database.sql|image-id|owner) [[ -f "$entry" && ! -L "$entry" ]] || return 1 ;;
      *) return 1 ;;
    esac
  done
  for filename in server database.sql image-id owner; do
    if [[ -e "$directory/$filename" || -L "$directory/$filename" ]]; then
      [[ -f "$directory/$filename" && ! -L "$directory/$filename" ]] || return 1
      rm -- "$directory/$filename" || return 1
    fi
  done
  rmdir -- "$directory"
}

owned_container() {
  local container="$1" expected_run="$2" actual_marker actual_run
  [[ "$container" =~ ^[a-f0-9]{64}$ ]] || return 1
  actual_marker="$(docker container inspect --format "{{index .Config.Labels \"$marker_label\"}}" "$container" 2>/dev/null)" || return 1
  actual_run="$(docker container inspect --format "{{index .Config.Labels \"$run_label\"}}" "$container" 2>/dev/null)" || return 1
  [[ "$actual_marker" == true && "$actual_run" == "$expected_run" ]]
}

require_lab() {
  local details actual_name actual_marker actual_run actual_directory stored_name actual_image port_mapping
  details="$(docker container inspect --format \
    "{{.Id}}|{{.Name}}|{{index .Config.Labels \"$marker_label\"}}|{{index .Config.Labels \"$run_label\"}}|{{index .Config.Labels \"$directory_label\"}}|{{index .Config.Labels \"$name_label\"}}|{{.Config.Image}}" \
    "$lab_name")" || fail 'No disposable H5 lab container exists under this name.'
  IFS='|' read -r container_id actual_name actual_marker actual_run actual_directory stored_name actual_image <<< "$details"
  [[ "$container_id" =~ ^[a-f0-9]{64}$ && "$actual_name" == "/$lab_name" &&
     "$actual_marker" == true && "$actual_run" =~ ^[a-f0-9]{32}$ &&
     "$stored_name" == "$lab_name" && "$actual_image" == "$runtime_image" ]] ||
    fail 'Refusing a container without the complete disposable H5 lab identity.'
  safe_directory "$actual_directory" "$actual_run" ||
    fail 'Refusing a lab with an invalid temporary directory or ownership marker.'
  port_mapping="$(docker container inspect --format \
    '{{range $port, $bindings := .HostConfig.PortBindings}}{{range $bindings}}{{printf "%s=%s:%s;" $port .HostIp .HostPort}}{{end}}{{end}}' "$container_id")"
  [[ "$port_mapping" == "3000/tcp=$lab_host:$lab_port;" ]] ||
    fail 'Lab port binding differs from the dedicated local H5_LAB_PORT setting.'
  run_id="$actual_run"
  lab_dir="$actual_directory"
}

case "$command_name" in
  start)
    command -v curl >/dev/null 2>&1 || fail 'curl is required for local readiness checks.'
    [[ -f "$project_dir/database.sql" && -f "$project_dir/Cargo.lock" ]] || fail 'The standalone H5 schema and Cargo.lock are required.'
    [[ -f "$project_dir/web/dist/index.html" ]] || fail 'Build the H5 web frontend before starting this lab (cd web && npm run build).'
    if [[ -v H5_LAB_BINARY ]]; then
      [[ -n "$supplied_binary" && "$supplied_binary" == /* ]] || fail 'H5_LAB_BINARY must be an explicit absolute executable release path.'
      supplied_binary="$(readlink -f -- "$supplied_binary")"
      [[ -f "$supplied_binary" && -x "$supplied_binary" ]] || fail 'H5_LAB_BINARY must resolve to a regular executable release binary.'
      docker image inspect "$runtime_image" >/dev/null 2>&1 || fail 'Preload the compatible H5_LAB_IMAGE before using a supplied release; this mode never builds or pulls images.'
    fi
    # An existing container is never stopped/replaced automatically, even if it
    # has the lab label. A failed Docker daemon also cannot be mistaken for one.
    docker info --format '{{.ServerVersion}}' >/dev/null
    if docker container inspect "$lab_name" >/dev/null 2>&1; then
      fail 'This lab container name already exists. Inspect it and explicitly stop the disposable lab first.'
    fi
    run_id="$(od -An -N16 -tx1 /dev/urandom | tr -d ' \n')"
    [[ "$run_id" =~ ^[a-f0-9]{32}$ ]] || fail 'Could not generate a disposable lab identity.'
    lab_dir="$(mktemp -d /tmp/thiendaoh5-capacity.XXXXXXXX)"
    printf '%s\n' "$run_id" > "$lab_dir/owner"
    builder_image="thiendaoh5-capacity-build:$run_id"
    export_id=''
    container_id=''
    startup_complete=false

    cleanup_startup() {
      local outcome="$?" removed_container=true candidate_id=''
      trap - EXIT INT TERM
      # A signal can arrive after Docker creates a container but before its ID
      # reaches the shell. Recover only this run's cryptographic identity.
      if [[ -z "$export_id" ]]; then
        export_id="$(docker container ls --all --no-trunc --quiet \
          --filter "label=$run_label=$run_id" --filter "ancestor=$builder_image" 2>/dev/null || true)"
      fi
      if [[ -n "$export_id" ]]; then
        if [[ "$export_id" =~ ^[a-f0-9]{64}$ &&
              "$(docker container inspect --format "{{index .Config.Labels \"$run_label\"}}" "$export_id" 2>/dev/null || true)" == "$run_id" ]]; then
          docker container rm "$export_id" >/dev/null 2>&1 ||
            printf '%s\n' 'Docker could not remove the temporary binary export container for this run.' >&2
        fi
      fi
      if [[ "$(docker image inspect --format "{{index .Config.Labels \"$run_label\"}}" "$builder_image" 2>/dev/null || true)" == "$run_id" ]]; then
        docker image rm "$builder_image" >/dev/null 2>&1 || true
      fi
      if [[ "$startup_complete" != true && -z "$container_id" ]]; then
        candidate_id="$(docker container inspect --format '{{.Id}}' "$lab_name" 2>/dev/null || true)"
        if owned_container "$candidate_id" "$run_id"; then
          container_id="$candidate_id"
        fi
      fi
      if [[ "$startup_complete" != true && -n "$container_id" ]]; then
        removed_container=false
        if owned_container "$container_id" "$run_id"; then
          if docker container rm --force --volumes "$container_id" >/dev/null 2>&1; then
            removed_container=true
          fi
        fi
      fi
      if [[ "$startup_complete" != true ]]; then
        if [[ "$removed_container" == true ]]; then
          remove_directory "$lab_dir" "$run_id" || printf '%s\n' "Temporary lab directory retained: $lab_dir" >&2
        else
          printf '%s\n' 'Startup failed and Docker could not safely dispose the labelled lab. Run the acknowledged stop command when Docker is available.' >&2
        fi
      fi
      exit "$outcome"
    }
    trap cleanup_startup EXIT
    trap 'exit 130' INT
    trap 'exit 143' TERM

    if [[ -n "$supplied_binary" ]]; then
      # Final verification can supply a frozen release, avoiding another build
      # during timed load windows. Copy it into this lab's owned fixture and
      # require an exact hash match; a later source rebuild cannot replace it.
      source_fingerprint="$(sha256sum -- "$supplied_binary")"
      source_fingerprint="${source_fingerprint%% *}"
      [[ "$source_fingerprint" =~ ^[a-f0-9]{64}$ ]] || fail 'Could not fingerprint the supplied release binary.'
      cp -- "$supplied_binary" "$lab_dir/server"
      copied_fingerprint="$(sha256sum -- "$lab_dir/server")"
      [[ "${copied_fingerprint%% *}" == "$source_fingerprint" ]] || fail 'Supplied release changed while it was being copied.'
    else
      # The default always builds from this checkout. An explicit tar allowlist
      # keeps assets, secrets and unrelated files out of the build context.
      tar -C "$project_dir" -cf - Cargo.toml Cargo.lock database.sql src scripts/capacity-lab.Dockerfile | \
        docker build --file scripts/capacity-lab.Dockerfile --target builder \
          --tag "$builder_image" --label "$run_label=$run_id" \
          --iidfile "$lab_dir/image-id" -
      # Docker generates the helper name; cleanup tracks its exact run marker.
      export_id="$(docker create --label "$run_label=$run_id" "$builder_image" /bin/true)"
      [[ "$export_id" =~ ^[a-f0-9]{64}$ ]] || fail 'Could not identify the temporary binary export container.'
      docker cp "$export_id:/out/thiendaoh5-server" "$lab_dir/server"
      docker container rm "$export_id" >/dev/null
      export_id=''
    fi
    cp -- "$supplied_sql" "$lab_dir/database.sql"
    sql_fingerprint="$(sha256sum -- "$supplied_sql")"
    copied_sql_fingerprint="$(sha256sum -- "$lab_dir/database.sql")"
    [[ "${sql_fingerprint%% *}" == "${copied_sql_fingerprint%% *}" ]] || fail 'Approved SQL changed while being copied.'
    chmod 0755 "$lab_dir" "$lab_dir/server"
    # chmod applies only to the freshly created temporary binary/directory;
    # source checkout ownership and permissions are never modified.
    lab_password="$(od -An -N24 -tx1 /dev/urandom | tr -d ' \n')"
    lab_admin_token="$(od -An -N24 -tx1 /dev/urandom | tr -d ' \n')"
    [[ "$lab_password" =~ ^[a-f0-9]{48}$ && "$lab_admin_token" =~ ^[a-f0-9]{48}$ ]] || fail 'Could not generate test credentials.'
    container_id="$(POSTGRES_PASSWORD="$lab_password" docker create --name "$lab_name" \
      --label "$marker_label=true" --label "$run_label=$run_id" \
      --label "$directory_label=$lab_dir" --label "$name_label=$lab_name" \
      --label 'vn.thiendaoh5.workload=idle' \
      --label 'vn.thiendaoh5.gameplay-lab=true' \
      --label "vn.thiendaoh5.binary-sha256=$source_fingerprint" \
      --label "vn.thiendaoh5.sql-sha256=${sql_fingerprint%% *}" \
      --cpus 2 --memory 1792m --memory-swap 1792m --pids-limit 512 \
      --shm-size 128m --ulimit nofile=65536:65536 \
      --log-opt max-size=10m --log-opt max-file=2 \
      --publish "$lab_host:$lab_port:3000" \
      --env POSTGRES_USER=h5_lab --env POSTGRES_DB=h5_lab --env POSTGRES_PASSWORD \
      --mount "type=bind,source=$lab_dir/server,target=/opt/lab/server,readonly" \
      --mount "type=bind,source=$project_dir/web,target=/opt/game/web,readonly" \
      "$runtime_image" postgres -c listen_addresses=127.0.0.1 \
      -c shared_buffers=128MB -c max_connections=32 -c work_mem=4MB \
      -c effective_cache_size=512MB)"
    owned_container "$container_id" "$run_id" || fail 'Could not verify the newly created disposable lab.'
    docker start "$container_id" >/dev/null
    ready=false
    for ((attempt=0; attempt<90; attempt++)); do
      if docker exec "$container_id" pg_isready -h 127.0.0.1 -U h5_lab -d h5_lab >/dev/null 2>&1; then
        ready=true
        break
      fi
      sleep 1
    done
    [[ "$ready" == true ]] || fail 'Disposable PostgreSQL did not become ready.'
    existing_schema="$(docker exec "$container_id" psql --no-psqlrc -U h5_lab -d h5_lab --tuples-only --no-align \
      --set ON_ERROR_STOP=1 --command "SELECT count(*) FROM pg_namespace WHERE nspname='h5';")"
    [[ "$existing_schema" == 0 ]] || fail 'Expected a completely empty disposable PostgreSQL database.'
    docker exec --interactive "$container_id" psql --no-psqlrc -U h5_lab -d h5_lab \
      --set ON_ERROR_STOP=1 --single-transaction < "$lab_dir/database.sql" >/dev/null
    # These exact mutable tables are cleared only in the new container, before
    # the game starts. Catalogs, neutral templates and default giftcodes remain.
    docker exec --interactive "$container_id" psql --no-psqlrc -U h5_lab -d h5_lab \
      --set ON_ERROR_STOP=1 --single-transaction >/dev/null <<'H5_LAB_SQL'
TRUNCATE h5.characters, h5.accounts, h5.sepay_orders, h5.sepay_transactions,
  h5.market_listings, h5.market_sales, h5.shop_stock, h5.guilds,
  h5.admin_history, h5.runtime_commit_receipts, h5.runtime_imports RESTART IDENTITY;
UPDATE h5.giftcodes SET used_by = '[]'::jsonb;
UPDATE h5.runtime_meta SET next_account_id = 1, revision = 0,
  authority_epoch = 0, authority_token = '' WHERE singleton = 1;
H5_LAB_SQL
    docker exec --user root "$container_id" install -d -o postgres -g postgres -m 0700 /opt/game/data
    DATABASE_URL="postgres://h5_lab:$lab_password@127.0.0.1:5432/h5_lab" \
      ADMIN_TOKEN="$lab_admin_token" \
      docker exec --detach --user postgres --workdir /opt/game \
      --env DATABASE_URL --env ADMIN_TOKEN --env APP_ENV=test \
      --env GAME_BASE_DIR=/opt/game --env BIND_ADDR=0.0.0.0 --env PORT=3000 \
      --env TOKIO_WORKER_THREADS=2 --env RUST_LOG=warn \
      --env "PUBLIC_ORIGIN=http://$lab_host:$lab_port" \
      --env "CORS_ALLOWED_ORIGINS=http://$lab_host:$lab_port" \
      "$container_id" sh -c 'printf "%s\n" "$$" > /tmp/h5-capacity-server.pid; exec /opt/lab/server > /tmp/h5-capacity-server.log 2>&1'
    ready=false
    for ((attempt=0; attempt<90; attempt++)); do
      if curl --noproxy '*' --max-time 2 --fail --silent "http://$lab_host:$lab_port/readyz" >/dev/null; then
        ready=true
        break
      fi
      sleep 1
    done
    [[ "$ready" == true ]] || fail 'Disposable H5 game did not become ready; startup rollback will remove the lab.'
    player_rows="$(docker exec "$container_id" psql --no-psqlrc -U h5_lab -d h5_lab --tuples-only --no-align \
      --set ON_ERROR_STOP=1 --command 'SELECT (SELECT count(*) FROM h5.accounts) + (SELECT count(*) FROM h5.characters);')"
    [[ "$player_rows" == 0 ]] || fail 'Disposable lab bootstrap unexpectedly created player rows.'
    actual_limits="$(docker container inspect --format '{{.HostConfig.NanoCpus}}:{{.HostConfig.Memory}}:{{.HostConfig.MemorySwap}}' "$container_id")"
    [[ "$actual_limits" == "2000000000:$memory_bytes:$memory_bytes" ]] || fail 'Docker did not apply the required shared CPU/RAM/no-swap limits.'
    startup_complete=true
    printf '%s\n' "Lab ready: http://$lab_host:$lab_port" \
      'Shared PostgreSQL + game budget: 2 CPU, 1792 MiB RAM, no swap; 256 MiB of a 2 GiB VPS remains for the OS.' \
      'Fresh synthetic-only database; PostgreSQL listens only inside the container.' \
      "Dispose with: H5_LAB_ACK=disposable H5_LAB_IMAGE=$runtime_image H5_LAB_NAME=$lab_name H5_LAB_PORT=$lab_port bash scripts/capacity-scale2-lab.sh stop"
    ;;
  status)
    require_lab
    docker container inspect --format 'Running={{.State.Running}} CPUs={{.HostConfig.NanoCpus}} Memory={{.HostConfig.Memory}} MemorySwap={{.HostConfig.MemorySwap}} OOMKilled={{.State.OOMKilled}}' "$container_id"
    if [[ "$(docker container inspect --format '{{.State.Running}}' "$container_id")" == true ]]; then
      docker stats --no-stream "$container_id"
      docker exec "$container_id" sh -c 'for file in /sys/fs/cgroup/cpu.stat /sys/fs/cgroup/memory.current /sys/fs/cgroup/memory.peak /sys/fs/cgroup/memory.events; do if test -r "$file"; then printf "%s\n" "$file"; cat "$file"; fi; done'
    fi
    ;;
  stop)
    require_lab
    owned_container "$container_id" "$run_id" || fail 'Lab ownership verification failed.'
    docker stop --time 30 "$container_id" >/dev/null
    # -v removes only anonymous volumes belonging to this verified disposable
    # container; named/live PostgreSQL volumes are never mounted by this lab.
    docker container rm --volumes "$container_id" >/dev/null
    if remove_directory "$lab_dir" "$run_id"; then
      printf '%s\n' 'Disposed the H5 lab, synthetic PostgreSQL volume and temporary binary.'
    else
      printf '%s\n' "Disposed the H5 lab and synthetic PostgreSQL volume; unexpected temporary files were retained at $lab_dir." >&2
    fi
    ;;
esac
