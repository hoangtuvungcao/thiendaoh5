CREATE TABLE runtime_imports (
    source_sha256 TEXT PRIMARY KEY CHECK (length(source_sha256) = 64),
    account_count BIGINT NOT NULL,
    character_count BIGINT NOT NULL,
    imported_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
