package repository

import (
	"context"
	"errors"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgtype"
	"github.com/jackc/pgx/v5/pgxpool"

	"threadly-api-v1/internal/domain"
	sqlcdb "threadly-api-v1/internal/infrastructure/database/sqlc"
	"threadly-api-v1/pkg/utils"
)

type RegistrationChallengeRepository struct {
	pool    *pgxpool.Pool
	queries *sqlcdb.Queries
}

func NewRegistrationChallengeRepository(
	pool *pgxpool.Pool,
	queries *sqlcdb.Queries,
) *RegistrationChallengeRepository {
	return &RegistrationChallengeRepository{
		pool:    pool,
		queries: queries,
	}
}

func (r *RegistrationChallengeRepository) Issue(
	ctx context.Context,
	email string,
	otpHash string,
	emailTopic string,
	emailPayload []byte,
) (domain.RegistrationChallenge, error) {
	var row sqlcdb.IAMRegistrationChallenge
	err := pgx.BeginFunc(ctx, r.pool, func(tx pgx.Tx) error {
		queries := r.queries.WithTx(tx)

		outbox, err := queries.InsertIAMEmailOutbox(ctx, sqlcdb.InsertIAMEmailOutboxParams{
			Topic:   emailTopic,
			Payload: emailPayload,
		})
		if err != nil {
			return err
		}

		row, err = queries.UpsertIAMRegistrationChallenge(
			ctx,
			sqlcdb.UpsertIAMRegistrationChallengeParams{
				CurrentOutboxID: uuid.NullUUID{UUID: outbox.ID, Valid: true},
				Email:           email,
				OTPHash:         otpHash,
			},
		)
		return err
	})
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
	id uuid.UUID,
) (int64, error) {
	return r.queries.IncrementIAMRegistrationChallengeAttempts(ctx, id)
}

func (r *RegistrationChallengeRepository) Verify(
	ctx context.Context,
	id uuid.UUID,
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
		DeliveryStatus:        row.DeliveryStatus,
		RegistrationTokenHash: registrationTokenHash,
		LastSentAt:            utils.ToTimePtr(row.LastSentAt),
		ExpiresAt:             utils.ToTimePtr(row.ExpiresAt),
		CreatedAt:             row.CreatedAt.Time,
		UpdatedAt:             row.UpdatedAt.Time,
	}
}
