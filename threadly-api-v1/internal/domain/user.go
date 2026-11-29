package domain

import "time"

type User struct {
	ID           int64
	Email        string
	Username     string
	PasswordHash string
	IsPrivate    bool
	Status       string
	CreatedAt    time.Time
	UpdatedAt    time.Time
}
