package domain

import (
	"time"

	"github.com/google/uuid"
)

// RegistrationChallenge is the OTP step of sign-up. RegistrationTokenHash is
// nil until the OTP has been verified.
type RegistrationChallenge struct {
	ID                    uuid.UUID
	Email                 string
	OTPHash               string
	Attempts              int16
	DeliveryStatus        string
	RegistrationTokenHash *string
	LastSentAt            *time.Time
	ExpiresAt             *time.Time
	CreatedAt             time.Time
	UpdatedAt             time.Time
}
