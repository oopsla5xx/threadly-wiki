package repository

import (
	"context"

	"github.com/google/uuid"

	"threadly-api-v1/internal/domain"
	sqlcdb "threadly-api-v1/internal/infrastructure/database/sqlc"
)

type UserRepository struct {
	queries *sqlcdb.Queries
}

func NewUserRepository(queries *sqlcdb.Queries) *UserRepository {
	return &UserRepository{queries: queries}
}

func (r *UserRepository) GetByID(ctx context.Context, id uuid.UUID) (domain.User, error) {
	row, err := r.queries.GetIAMUserByID(ctx, id)
	if err != nil {
		return domain.User{}, mapError(err)
	}

	return toDomainUser(row), nil
}

func toDomainUser(row sqlcdb.IAMUser) domain.User {
	return domain.User{
		ID:           row.ID,
		Email:        row.Email,
		Username:     row.Username,
		PasswordHash: row.PasswordHash,
		IsPrivate:    row.IsPrivate,
		Status:       row.Status,
		CreatedAt:    row.CreatedAt.Time,
		UpdatedAt:    row.UpdatedAt.Time,
	}
}
