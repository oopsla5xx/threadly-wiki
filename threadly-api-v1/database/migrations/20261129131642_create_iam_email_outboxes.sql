-- +goose Up
CREATE TABLE iam_email_outboxes (
    id                 UUID PRIMARY KEY DEFAULT uuidv7(),
    topic              TEXT NOT NULL,
    payload            JSONB NOT NULL,
    status             TEXT NOT NULL DEFAULT 'pending',
    attempts           SMALLINT NOT NULL DEFAULT 0,
    max_attempts       SMALLINT NOT NULL DEFAULT 3,
    next_retry_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    locked_until       TIMESTAMPTZ,
    provider_msg_id    TEXT,
    last_error         TEXT,
    sent_at            TIMESTAMPTZ,
    created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at         TIMESTAMPTZ,

    CONSTRAINT iam_email_outboxes_status_check
        CHECK (status IN ('pending', 'processing', 'sent', 'failed')),

    CONSTRAINT iam_email_outboxes_attempts_check
        CHECK (attempts >= 0 AND attempts <= max_attempts)
);

CREATE INDEX iam_email_outboxes_next_retry_at_idx
    ON iam_email_outboxes (next_retry_at ASC)
    WHERE status IN ('pending', 'processing'); 

-- +goose Down
DROP TABLE IF EXISTS iam_email_outboxes;
