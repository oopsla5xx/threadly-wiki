//go:build wireinject

package app

import (
	"context"
	"net/http"

	"github.com/google/wire"
	"go.uber.org/zap"

	"threadly-api-v1/internal/config"
	"threadly-api-v1/internal/handler"
	"threadly-api-v1/internal/infrastructure/cache"
	"threadly-api-v1/internal/infrastructure/database"
	"threadly-api-v1/internal/infrastructure/ratelimit"
	"threadly-api-v1/internal/middleware"
	"threadly-api-v1/internal/repository"
	"threadly-api-v1/internal/routes"
	"threadly-api-v1/internal/server"
	"threadly-api-v1/internal/service"
)

// initServer builds the HTTP server and every dependency behind it.
// Regenerate wire_gen.go with `make wire` after changing any ProviderSet.
func initServer(
	ctx context.Context,
	applicationConfig *config.Config,
	appLogger *zap.Logger,
) (*http.Server, func(), error) {
	wire.Build(
		wire.FieldsOf(new(*config.Config), "HTTP", "Databases", "Redis", "Auth", "RateLimit"),
		wire.FieldsOf(new(config.DatabasesConfig), "Primary"),

		database.ProviderSet,
		cache.ProviderSet,
		ratelimit.ProviderSet,
		repository.ProviderSet,
		service.ProviderSet,
		handler.ProviderSet,
		routes.ProviderSet,
		server.ProviderSet,

		// Interfaces are declared next to their consumer; bind each one to its implementation here.
		wire.Bind(new(service.UserRepository), new(*repository.UserRepository)),
		wire.Bind(new(handler.UserService), new(*service.UserService)),
		wire.Bind(new(service.RegistrationChallengeRepository), new(*repository.RegistrationChallengeRepository)),
		wire.Bind(new(handler.RegistrationChallengeService), new(*service.RegistrationChallengeService)),
		wire.Bind(new(service.IssuanceRateLimiter), new(*ratelimit.Limiter)),
		wire.Bind(new(middleware.RateLimiter), new(*ratelimit.Limiter)),
	)

	return nil, nil, nil
}
