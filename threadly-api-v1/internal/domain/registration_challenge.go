package domain

import "time"

// RegistrationChallenge is the OTP step of sign-up. RegistrationTokenHash is
// nil until the OTP has been verified.
type RegistrationChallenge struct {
	ID                    int64
	Email                 string
	OTPHash               string
	Attempts              int16
	RegistrationTokenHash *string
	LastSentAt            time.Time
	ExpiresAt             time.Time
	CreatedAt             time.Time
	UpdatedAt             time.Time
}
