
-- name: UpsertIAMRegistrationChallenge :one
INSERT INTO iam_registration_challenges (
    current_outbox_id,
    email,
    otp_hash,
    attempts,
    delivery_status,
    last_sent_at,
    registration_token_hash,
    expires_at
)
VALUES (
    sqlc.arg(current_outbox_id),
    LOWER(sqlc.arg(email)),
    sqlc.arg(otp_hash),
    0,
    'pending',
    NULL,
    NULL,
    NULL
)
ON CONFLICT (email) WHERE deleted_at IS NULL
DO UPDATE SET
    current_outbox_id = EXCLUDED.current_outbox_id,
    otp_hash = EXCLUDED.otp_hash,
    attempts = 0,
    delivery_status = 'pending',
    last_sent_at = NULL,
    registration_token_hash = NULL,
    expires_at = NULL,
    updated_at = NOW()
WHERE iam_registration_challenges.delivery_status = 'failed'
   OR (iam_registration_challenges.delivery_status = 'sent'
      AND iam_registration_challenges.last_sent_at <= NOW() - INTERVAL '60 seconds')
   OR (iam_registration_challenges.delivery_status = 'pending'
      AND iam_registration_challenges.updated_at <= NOW() - INTERVAL '10 minutes')
RETURNING *;

-- name: GetIAMRegistrationChallengeByEmail :one
SELECT *
FROM iam_registration_challenges
WHERE email = LOWER(sqlc.arg(email))
  AND deleted_at IS NULL;

-- name: IncrementIAMRegistrationChallengeAttempts :execrows
UPDATE iam_registration_challenges
SET attempts = attempts + 1,
    updated_at = NOW()
WHERE id = $1
  AND attempts < 5
  AND registration_token_hash IS NULL
  AND expires_at > NOW()
  AND deleted_at IS NULL;

-- name: VerifyIAMRegistrationChallenge :execrows
UPDATE iam_registration_challenges
SET registration_token_hash = $2,
    expires_at = $3,
    updated_at = NOW()
WHERE id = $1
  AND attempts < 5
  AND registration_token_hash IS NULL
  AND expires_at > NOW()
  AND deleted_at IS NULL;

-- name: GetIAMRegistrationChallengeByTokenHash :one
SELECT *
FROM iam_registration_challenges
WHERE registration_token_hash = $1
  AND expires_at > NOW()
  AND deleted_at IS NULL;

-- name: MarkIAMRegistrationChallengeSent :execrows
UPDATE iam_registration_challenges
SET delivery_status = 'sent',
    last_sent_at = NOW(),
    expires_at = sqlc.arg(expires_at),
    updated_at = NOW()
WHERE current_outbox_id = sqlc.arg(current_outbox_id)
  AND delivery_status = 'pending'
  AND deleted_at IS NULL;

-- name: MarkIAMRegistrationChallengeFailed :execrows
UPDATE iam_registration_challenges
SET delivery_status = 'failed',
    updated_at = NOW()
WHERE current_outbox_id = sqlc.arg(current_outbox_id)
  AND delivery_status = 'pending'
  AND deleted_at IS NULL;
