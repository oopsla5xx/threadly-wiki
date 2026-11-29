-- +goose Up
CREATE TABLE iam_registration_challenges (
    id                      BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email                   TEXT NOT NULL,
    otp_hash                TEXT NOT NULL,
    attempts                SMALLINT NOT NULL DEFAULT 0,
    last_sent_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    registration_token_hash TEXT,
    expires_at              TIMESTAMPTZ NOT NULL,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at              TIMESTAMPTZ,

    CONSTRAINT iam_registration_challenges_email_check
        CHECK (email = lower(email) AND length(email) <= 254),

    CONSTRAINT iam_registration_challenges_attempts_check
        CHECK (attempts >= 0 AND attempts <= 5)
);

CREATE UNIQUE INDEX iam_registration_challenges_email_uidx
    ON iam_registration_challenges (email)
    WHERE deleted_at IS NULL;

CREATE UNIQUE INDEX iam_registration_challenges_registration_token_hash_uidx
    ON iam_registration_challenges (registration_token_hash)
    WHERE deleted_at IS NULL;

-- +goose Down
DROP TABLE IF EXISTS iam_registration_challenges;
