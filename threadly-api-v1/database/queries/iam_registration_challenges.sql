
-- name: UpsertIAMRegistrationChallenge :one
INSERT INTO iam_registration_challenges (
    email,
    otp_hash,
    attempts,
    last_sent_at,
    expires_at
)
VALUES (
    LOWER(sqlc.arg(email)),
    sqlc.arg(otp_hash),
    0,
    NOW(),
    sqlc.arg(expires_at)
)
ON CONFLICT (email) WHERE deleted_at IS NULL
DO UPDATE SET
    otp_hash = EXCLUDED.otp_hash,
    attempts = 0,
    last_sent_at = NOW(),
    registration_token_hash = NULL,
    expires_at = EXCLUDED.expires_at,
    updated_at = NOW()
WHERE iam_registration_challenges.last_sent_at
      <= NOW() - INTERVAL '60 seconds'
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
