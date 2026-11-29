package app

import (
	"context"
	"fmt"

	"github.com/gin-gonic/gin"
	"go.uber.org/zap"

	"threadly-api-v1/internal/config"
	"threadly-api-v1/internal/infrastructure/logger"
	"threadly-api-v1/internal/server"
)

// Run loads config and the logger, builds the dependency graph via Wire
// (see wire.go) and serves HTTP until ctx is cancelled.
func Run(ctx context.Context) error {
	applicationConfig, err := config.Load()
	if err != nil {
		return fmt.Errorf("load config: %w", err)
	}

	appLogger, closeLogger, err := logger.New(applicationConfig.App.Environment, applicationConfig.Log)
	if err != nil {
		return fmt.Errorf("create logger: %w", err)
	}
	defer closeLogger()

	if err := serve(ctx, applicationConfig, appLogger); err != nil {
		appLogger.Error("server exited with error", zap.Error(err))
		return err
	}

	return nil
}

func serve(ctx context.Context, applicationConfig *config.Config, appLogger *zap.Logger) error {
	if applicationConfig.App.Environment == config.EnvironmentProduction {
		gin.SetMode(gin.ReleaseMode)
	} else {
		gin.SetMode(gin.DebugMode)
	}

	httpServer, cleanup, err := initServer(ctx, applicationConfig, appLogger)
	if err != nil {
		return fmt.Errorf("init server: %w", err)
	}
	defer cleanup()

	appLogger.Info("starting server",
		zap.String("app", applicationConfig.App.Name),
		zap.String("environment", applicationConfig.App.Environment),
	)

	return server.Run(ctx, httpServer, appLogger, applicationConfig.HTTP.ShutdownTimeout)
}
