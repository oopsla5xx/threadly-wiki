package repository

import (
	"context"
	"errors"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgtype"

	"threadly-api-v1/internal/domain"
	sqlcdb "threadly-api-v1/internal/infrastructure/database/sqlc"
)

type RegistrationChallengeRepository struct {
	queries *sqlcdb.Queries
}

func NewRegistrationChallengeRepository(
	queries *sqlcdb.Queries,
) *RegistrationChallengeRepository {
	return &RegistrationChallengeRepository{
		queries: queries,
	}
}

func (r *RegistrationChallengeRepository) Upsert(
	ctx context.Context,
	email string,
	otpHash string,
	expiresAt time.Time,
) (domain.RegistrationChallenge, error) {
	row, err := r.queries.UpsertIAMRegistrationChallenge(
		ctx,
		sqlcdb.UpsertIAMRegistrationChallengeParams{
			Email:   email,
			OTPHash: otpHash,
			ExpiresAt: pgtype.Timestamptz{
				Time:  expiresAt,
				Valid: true,
			},
		},
	)

	if errors.Is(err, pgx.ErrNoRows) {
		return domain.RegistrationChallenge{}, domain.ErrRegistrationResendCooldown
	}
	if err != nil {
		return domain.RegistrationChallenge{}, mapError(err)
	}

	return toDomainRegistrationChallenge(row), nil
}

func (r *RegistrationChallengeRepository) GetByEmail(
	ctx context.Context,
	email string,
) (domain.RegistrationChallenge, error) {
	row, err := r.queries.GetIAMRegistrationChallengeByEmail(ctx, email)
	if err != nil {
		return domain.RegistrationChallenge{}, mapError(err)
	}

	return toDomainRegistrationChallenge(row), nil
}

func (r *RegistrationChallengeRepository) IncrementAttempts(
	ctx context.Context,
	id int64,
) (int64, error) {
	return r.queries.IncrementIAMRegistrationChallengeAttempts(ctx, id)
}

func (r *RegistrationChallengeRepository) Verify(
	ctx context.Context,
	id int64,
	registrationTokenHash string,
	expiresAt time.Time,
) (int64, error) {
	return r.queries.VerifyIAMRegistrationChallenge(
		ctx,
		sqlcdb.VerifyIAMRegistrationChallengeParams{
			ID: id,
			RegistrationTokenHash: pgtype.Text{
				String: registrationTokenHash,
				Valid:  true,
			},
			ExpiresAt: pgtype.Timestamptz{
				Time:  expiresAt,
				Valid: true,
			},
		},
	)
}

func (r *RegistrationChallengeRepository) GetByTokenHash(
	ctx context.Context,
	registrationTokenHash string,
) (domain.RegistrationChallenge, error) {
	row, err := r.queries.GetIAMRegistrationChallengeByTokenHash(
		ctx,
		pgtype.Text{
			String: registrationTokenHash,
			Valid:  true,
		},
	)
	if err != nil {
		return domain.RegistrationChallenge{}, mapError(err)
	}

	return toDomainRegistrationChallenge(row), nil
}

func toDomainRegistrationChallenge(row sqlcdb.IAMRegistrationChallenge) domain.RegistrationChallenge {
	var registrationTokenHash *string
	if row.RegistrationTokenHash.Valid {
		registrationTokenHash = &row.RegistrationTokenHash.String
	}

	return domain.RegistrationChallenge{
		ID:                    row.ID,
		Email:                 row.Email,
		OTPHash:               row.OTPHash,
		Attempts:              row.Attempts,
		RegistrationTokenHash: registrationTokenHash,
		LastSentAt:            row.LastSentAt.Time,
		ExpiresAt:             row.ExpiresAt.Time,
		CreatedAt:             row.CreatedAt.Time,
		UpdatedAt:             row.UpdatedAt.Time,
	}
}
