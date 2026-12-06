package domain

import (
	"time"

	"github.com/google/uuid"
)

type User struct {
	ID           uuid.UUID
	Email        string
	Username     string
	PasswordHash string
	IsPrivate    bool
	Status       string
	CreatedAt    time.Time
	UpdatedAt    time.Time
}
