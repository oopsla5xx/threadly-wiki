package repository

import (
	"errors"

	"github.com/jackc/pgx/v5"

	"threadly-api-v1/internal/domain"
)

// mapError translates driver errors into domain errors so services never see pgx.
func mapError(err error) error {
	if errors.Is(err, pgx.ErrNoRows) {
		return domain.ErrNotFound
	}

	return err
}
