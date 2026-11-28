# syntax=docker/dockerfile:1.7

FROM node:22-bookworm-slim AS frontend
WORKDIR /src/thiendaoh5/web

COPY web/package.json web/package-lock.json ./
RUN --mount=type=cache,target=/root/.npm \
    ELECTRON_SKIP_BINARY_DOWNLOAD=1 npm ci --no-audit --no-fund

# Vite inventories the local art, variants and head tracking files while building.
# The full assets directory is also needed by the runtime static file server.
COPY web/ ./
RUN npm run build

FROM rust:1.93-bookworm AS backend
WORKDIR /src/thiendaoh5

COPY Cargo.toml Cargo.lock database.sql ./
COPY src ./src
RUN --mount=type=cache,target=/usr/local/cargo/registry \
    --mount=type=cache,target=/usr/local/cargo/git \
    --mount=type=cache,target=/src/thiendaoh5/target,sharing=locked \
    touch src/main.rs && \
    cargo build --locked --release --bin thiendaoh5-server && \
    install -D target/release/thiendaoh5-server /out/thiendaoh5-server

FROM debian:bookworm-slim AS runtime

ENV APP_ENV=production \
    BIND_ADDR=0.0.0.0 \
    PORT=3000 \
    GAME_BASE_DIR=/app \
    RUST_LOG=info

RUN apt-get update \
    && apt-get install --no-install-recommends -y ca-certificates curl \
    && rm -rf /var/lib/apt/lists/* \
    && groupadd --system --gid 10001 game \
    && useradd --system --uid 10001 --gid game --home-dir /nonexistent --shell /usr/sbin/nologin game \
    && install -d -o 10001 -g 10001 /app/data /app/web

COPY --from=backend --chown=10001:10001 /out/thiendaoh5-server /usr/local/bin/thiendaoh5-server
COPY --from=frontend --chown=10001:10001 /src/thiendaoh5/web/dist/ /app/web/dist/
COPY --from=frontend --chown=10001:10001 /src/thiendaoh5/web/assets/ /app/web/assets/
COPY --chown=10001:10001 deploy/entrypoint.sh /usr/local/bin/thiendaoh5-entrypoint

RUN chmod 0555 /usr/local/bin/thiendaoh5-server /usr/local/bin/thiendaoh5-entrypoint

WORKDIR /app
USER 10001:10001
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --retries=3 \
    CMD curl --fail --silent --show-error http://127.0.0.1:3000/readyz >/dev/null || exit 1

ENTRYPOINT ["/usr/local/bin/thiendaoh5-entrypoint"]
