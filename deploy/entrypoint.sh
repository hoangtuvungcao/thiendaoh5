#!/bin/sh
set -eu

read_secret() {
    secret_path="$1"
    [ -f "$secret_path" ] && [ -r "$secret_path" ] || {
        echo "Required secret file is missing or unreadable: $secret_path" >&2
        exit 1
    }
    tr -d '\r\n' < "$secret_path"
}

if [ -n "${ADMIN_TOKEN_FILE:-}" ]; then
    ADMIN_TOKEN="$(read_secret "$ADMIN_TOKEN_FILE")"
    export ADMIN_TOKEN
fi

: "${ADMIN_TOKEN:?ADMIN_TOKEN or ADMIN_TOKEN_FILE is required}"
[ "${#ADMIN_TOKEN}" -ge 32 ] || {
    echo "ADMIN_TOKEN must contain at least 32 characters." >&2
    exit 1
}

if [ -z "${DATABASE_URL:-}" ]; then
    : "${POSTGRES_USER:?POSTGRES_USER is required when DATABASE_URL is unset}"
    : "${POSTGRES_DB:?POSTGRES_DB is required when DATABASE_URL is unset}"
    : "${POSTGRES_HOST:?POSTGRES_HOST is required when DATABASE_URL is unset}"
    : "${POSTGRES_PORT:=5432}"
    : "${POSTGRES_PASSWORD_FILE:?POSTGRES_PASSWORD_FILE is required when DATABASE_URL is unset}"
    for value in "$POSTGRES_USER" "$POSTGRES_DB"; do
        case "$value" in
            ''|*[!A-Za-z0-9_-]*)
                echo "POSTGRES_USER and POSTGRES_DB must use URL-safe letters, digits, underscore or hyphen." >&2
                exit 1
                ;;
        esac
    done
    case "$POSTGRES_HOST" in
        ''|*[!A-Za-z0-9._-]*)
            echo "POSTGRES_HOST must be a DNS hostname or IPv4 address when constructing DATABASE_URL." >&2
            exit 1
            ;;
    esac
    case "$POSTGRES_PORT" in
        ''|*[!0-9]*)
            echo "POSTGRES_PORT must be numeric." >&2
            exit 1
            ;;
    esac
    POSTGRES_PASSWORD="$(read_secret "$POSTGRES_PASSWORD_FILE")"
    case "$POSTGRES_PASSWORD" in
        ''|*[!A-Za-z0-9_-]*)
            echo "PostgreSQL password must use URL-safe characters; generate a hex secret." >&2
            exit 1
            ;;
    esac
    [ "${#POSTGRES_PASSWORD}" -ge 32 ] || {
        echo "PostgreSQL password must contain at least 32 characters." >&2
        exit 1
    }
    DATABASE_URL="postgres://${POSTGRES_USER}:${POSTGRES_PASSWORD}@${POSTGRES_HOST}:${POSTGRES_PORT}/${POSTGRES_DB}"
    export DATABASE_URL
fi

# Rust validates the HTTPS origins and acquires PostgreSQL writer ownership.
# Its embedded repo-local database.sql supplies schema and initial catalogs.
exec /usr/local/bin/thiendaoh5-server "$@"
