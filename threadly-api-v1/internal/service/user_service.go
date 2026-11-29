package service

import (
	"context"

	"threadly-api-v1/internal/domain"
)

// UserRepository is what UserService needs from storage; bound in internal/app/wire.go.
type UserRepository interface {
	GetByID(ctx context.Context, id int64) (domain.User, error)
}

type UserService struct {
	userRepository UserRepository
}

func NewUserService(userRepository UserRepository) *UserService {
	return &UserService{
		userRepository: userRepository,
	}
}

func (s *UserService) GetUserByID(ctx context.Context, id int64) (domain.User, error) {
	return s.userRepository.GetByID(ctx, id)
}
