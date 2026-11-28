# syntax=docker/dockerfile:1.7
# A build helper only. The disposable lab runs this Bookworm-linked binary in
# postgres:16-bookworm so its glibc never comes from a newer host distribution.
FROM rust:1.93-bookworm AS builder
WORKDIR /src/thiendaoh5
ENV CARGO_BUILD_JOBS=2

COPY Cargo.toml Cargo.lock database.sql ./
COPY src ./src

RUN --mount=type=cache,target=/usr/local/cargo/registry \
    --mount=type=cache,target=/usr/local/cargo/git \
    --mount=type=cache,target=/src/thiendaoh5/target \
    touch src/main.rs && \
    cargo build --locked --release --bin thiendaoh5-server && \
    install -D target/release/thiendaoh5-server /out/thiendaoh5-server

LABEL vn.thiendaoh5.capacity-builder=true
