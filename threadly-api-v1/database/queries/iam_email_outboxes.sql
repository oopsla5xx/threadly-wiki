-- name: InsertIAMEmailOutbox :one
INSERT INTO iam_email_outboxes (
  topic,
  payload,
  status,
  next_retry_at
)
VALUES(
  sqlc.arg(topic),
  sqlc.arg(payload),
  'pending',
  NOW()
)
RETURNING *;
