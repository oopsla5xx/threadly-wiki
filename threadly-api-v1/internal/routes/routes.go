package routes

import (
	"fmt"
	"net/http"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/google/wire"
	"go.uber.org/zap"

	"threadly-api-v1/internal/config"
	"threadly-api-v1/internal/handler"
	"threadly-api-v1/internal/infrastructure/logger"
	"threadly-api-v1/internal/middleware"
)

const registrationOTPRequestIPRateKey = "otp:request:ip"

var ProviderSet = wire.NewSet(
	NewRouter,
	wire.Struct(new(Handlers), "*"),
	wire.Bind(new(http.Handler), new(*gin.Engine)),
)

// Handlers holds the HTTP handlers the router mounts; Wire fills every field.
type Handlers struct {
	Health                *handler.HealthHandler
	User                  *handler.UserHandler
	RegistrationChallenge *handler.RegistrationChallengeHandler
}

func NewRouter(
	httpConfig config.HTTPConfig,
	rateLimitConfig config.RateLimitConfig,
	rateLimiter middleware.RateLimiter,
	appLogger *zap.Logger,
	handlers Handlers,
) (*gin.Engine, error) {
	r := gin.New()

	if err := r.SetTrustedProxies(httpConfig.TrustedProxies); err != nil {
		return nil, fmt.Errorf("configure trusted proxies: %w", err)
	}

	r.Use(
		logger.RequestLogger(appLogger),
		middleware.Recovery(),
		middleware.ErrorHandler(appLogger),
		cors.New(cors.Config{
			AllowOrigins:     httpConfig.CORS.AllowOrigins,
			AllowMethods:     []string{"GET", "POST", "PUT", "DELETE"},
			AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
			ExposeHeaders:    []string{"Content-Length", "Retry-After"},
			AllowCredentials: true,
			MaxAge:           12 * time.Hour,
		}),
	)

	r.GET("/health", handlers.Health.Check)

	apiV1 := r.Group("/api/v1")
	{
		apiV1.GET("/users/:id", handlers.User.GetUserByID)
		apiV1.POST(
			"/registration-challenges",
			middleware.RateLimitByIP(rateLimiter, registrationOTPRequestIPRateKey, rateLimitConfig.OTP.Request.IP),
			handlers.RegistrationChallenge.CreateRegistrationChallenge,
		)
	}

	return r, nil
}
