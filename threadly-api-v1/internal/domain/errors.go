// Package domain holds the business entities and errors shared by every layer.
// It must not import infrastructure packages (pgx, sqlc, gin...).
package domain

import (
	"errors"
	"time"
)

// ErrNotFound is returned by repositories when the requested record does not exist.
var ErrNotFound = errors.New("not found")
var ErrRegistrationResendCooldown = errors.New("registration resend cooldown active")

type RateLimitedError struct {
	RetryAfter time.Duration
}

func (e *RateLimitedError) Error() string {
	return "rate limited"
}
