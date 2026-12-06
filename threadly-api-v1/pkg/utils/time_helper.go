package utils

import (
	"time"

	"github.com/jackc/pgx/v5/pgtype"
)

func ToTimePtr(t pgtype.Timestamptz) *time.Time {
	if !t.Valid {
		return nil
	}
	return &t.Time
}

