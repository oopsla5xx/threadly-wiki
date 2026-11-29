package repository

import (
	"errors"
	"testing"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgtype"

	"threadly-api-v1/internal/domain"
	sqlcdb "threadly-api-v1/internal/infrastructure/database/sqlc"
)

func TestMapError(t *testing.T) {
	if !errors.Is(mapError(pgx.ErrNoRows), domain.ErrNotFound) {
		t.Fatal("pgx.ErrNoRows must map to domain.ErrNotFound")
	}

	other := errors.New("boom")
	if mapError(other) != other {
		t.Fatal("other errors must pass through unchanged")
	}
}

func TestToDomainRegistrationChallengeTokenHash(t *testing.T) {
	nullHash := toDomainRegistrationChallenge(sqlcdb.IAMRegistrationChallenge{})
	if nullHash.RegistrationTokenHash != nil {
		t.Fatalf("NULL token hash must map to nil, got %q", *nullHash.RegistrationTokenHash)
	}

	validHash := toDomainRegistrationChallenge(sqlcdb.IAMRegistrationChallenge{
		RegistrationTokenHash: pgtype.Text{String: "hash", Valid: true},
	})
	if validHash.RegistrationTokenHash == nil || *validHash.RegistrationTokenHash != "hash" {
		t.Fatalf("valid token hash must be kept, got %v", validHash.RegistrationTokenHash)
	}
}
