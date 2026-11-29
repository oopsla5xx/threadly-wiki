package database

import (
	"context"
	"fmt"

	"github.com/google/wire"
	"github.com/jackc/pgx/v5/pgxpool"

	"threadly-api-v1/internal/config"
	sqlcdb "threadly-api-v1/internal/infrastructure/database/sqlc"
)

var ProviderSet = wire.NewSet(
	NewPool,
	sqlcdb.New,
	wire.Bind(new(sqlcdb.DBTX), new(*pgxpool.Pool)),
)

// NewPool creates a pgx connection pool and pings it so a bad DATABASE_URL
// or an unreachable database fails at startup. The returned cleanup closes the pool.
func NewPool(ctx context.Context, databaseConfig config.DatabaseConfig) (*pgxpool.Pool, func(), error) {
	poolConfig, err := pgxpool.ParseConfig(databaseConfig.URL)
	if err != nil {
		return nil, nil, fmt.Errorf("parse database url: %w", err)
	}

	poolConfig.MaxConns = databaseConfig.MaxConns
	poolConfig.MinConns = databaseConfig.MinConns
	poolConfig.MaxConnLifetime = databaseConfig.MaxConnLifetime
	poolConfig.MaxConnIdleTime = databaseConfig.MaxConnIdleTime

	pool, err := pgxpool.NewWithConfig(ctx, poolConfig)
	if err != nil {
		return nil, nil, fmt.Errorf("create pool: %w", err)
	}

	if err := pool.Ping(ctx); err != nil {
		pool.Close()
		return nil, nil, fmt.Errorf("ping database: %w", err)
	}

	return pool, pool.Close, nil
}
