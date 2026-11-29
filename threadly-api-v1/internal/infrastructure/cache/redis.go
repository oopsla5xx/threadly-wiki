package cache

import (
	"context"
	"fmt"

	"github.com/google/wire"
	"github.com/redis/go-redis/v9"

	"threadly-api-v1/internal/config"
)

var ProviderSet = wire.NewSet(NewRedisClient)

// NewRedisClient creates a Redis client and pings it so a bad REDIS_ADDR
// or an unreachable server fails at startup. The returned cleanup closes the client.
func NewRedisClient(ctx context.Context, redisConfig config.RedisConfig) (*redis.Client, func(), error) {
	client := redis.NewClient(&redis.Options{
		Addr:                  redisConfig.Addr,
		Password:              redisConfig.Password,
		DB:                    redisConfig.DB,
		PoolSize:              redisConfig.PoolSize,
		DialTimeout:           redisConfig.DialTimeout,
		ReadTimeout:           redisConfig.ReadTimeout,
		WriteTimeout:          redisConfig.WriteTimeout,
		ContextTimeoutEnabled: true,
	})

	if err := client.Ping(ctx).Err(); err != nil {
		_ = client.Close()
		return nil, nil, fmt.Errorf("ping redis: %w", err)
	}

	return client, func() { _ = client.Close() }, nil
}
