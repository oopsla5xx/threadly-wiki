-- +goose Up
CREATE TABLE iam_registration_challenges (
    id                      UUID PRIMARY KEY DEFAULT uuidv7(),
    current_outbox_id       UUID REFERENCES iam_email_outboxes (id) ON DELETE SET NULL,
    email                   TEXT NOT NULL,
    otp_hash                TEXT NOT NULL,
    attempts                SMALLINT NOT NULL DEFAULT 0,
    delivery_status         TEXT NOT NULL DEFAULT 'pending',
    last_sent_at            TIMESTAMPTZ,
    registration_token_hash TEXT,
    expires_at              TIMESTAMPTZ,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at              TIMESTAMPTZ,

    CONSTRAINT iam_registration_challenges_email_check
        CHECK (email = lower(email) AND length(email) <= 254),

    CONSTRAINT iam_registration_challenges_attempts_check
        CHECK (attempts >= 0 AND attempts <= 5),

    CONSTRAINT iam_registration_challenges_delivery_status_check
        CHECK (delivery_status IN ('pending', 'sent', 'failed')),

    CONSTRAINT iam_registration_challenges_sent_timestamps_check
        CHECK (
            (delivery_status = 'sent' AND expires_at IS NOT NULL AND last_sent_at IS NOT NULL)
            OR
            (delivery_status <> 'sent' AND expires_at IS NULL)
        )
);

CREATE UNIQUE INDEX iam_registration_challenges_email_uidx
    ON iam_registration_challenges (email)
    WHERE deleted_at IS NULL;

CREATE UNIQUE INDEX iam_registration_challenges_registration_token_hash_uidx
    ON iam_registration_challenges (registration_token_hash)
    WHERE deleted_at IS NULL AND registration_token_hash IS NOT NULL;

-- +goose Down
DROP TABLE IF EXISTS iam_registration_challenges;
