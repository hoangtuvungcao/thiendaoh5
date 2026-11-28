#!/usr/bin/env bash
set -euo pipefail

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker is required for the disposable PostgreSQL integration test." >&2
  exit 2
fi

container_id="$(docker run --rm -d \
  -e POSTGRES_DB=thiendaoh5_test \
  -e POSTGRES_USER=th5_test \
  -e POSTGRES_PASSWORD=th5_test \
  -p 127.0.0.1::5432 \
  postgres:16-alpine)"
cleanup() {
  docker rm -f "$container_id" >/dev/null 2>&1 || true
}
trap cleanup EXIT

port="$(docker port "$container_id" 5432/tcp | sed -n 's/.*://p' | head -n 1)"
if [[ -z "$port" ]]; then
  echo "Could not determine the disposable PostgreSQL container port." >&2
  exit 2
fi

ready=0
for _ in $(seq 1 40); do
  if docker exec "$container_id" pg_isready -h 127.0.0.1 -U th5_test -d thiendaoh5_test >/dev/null 2>&1; then
    ready=1
    break
  fi
  sleep 0.5
done
if [[ "$ready" != 1 ]]; then
  echo "Disposable PostgreSQL did not become ready in time." >&2
  docker logs "$container_id" >&2 || true
  exit 2
fi

export THIENDAOH5_TEST_DATABASE_URL="postgres://th5_test:th5_test@127.0.0.1:${port}/thiendaoh5_test?sslmode=disable"
cargo test --bin thiendaoh5-server postgres_import_is_atomic_and_idempotent -- --nocapture
cargo test --bin thiendaoh5-server authority::tests:: -- --nocapture --test-threads=1
