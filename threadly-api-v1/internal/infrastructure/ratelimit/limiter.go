package ratelimit

import (
	"context"
	"errors"
	"time"

	"github.com/google/wire"
	"github.com/redis/go-redis/v9"
	"go.uber.org/zap"

	"threadly-api-v1/internal/config"
	"threadly-api-v1/pkg/utils"
)

var ProviderSet = wire.NewSet(NewLimiter)

type Limiter struct {
	client       *redis.Client
	keySecret    string
	guardTimeout time.Duration
	logger       *zap.Logger
}

func NewLimiter(client *redis.Client, rateLimitConfig config.RateLimitConfig, logger *zap.Logger) *Limiter {
	return &Limiter{
		client:       client,
		keySecret:    rateLimitConfig.KeySecret,
		guardTimeout: rateLimitConfig.GuardTimeout,
		logger:       logger,
	}
}

func (l *Limiter) Allow(ctx context.Context, prefix string, identifier string, rule config.RateLimitRule) (bool, time.Duration) {
	ctx, cancel := context.WithTimeout(ctx, l.guardTimeout)
	defer cancel()

	key := l.key(prefix, identifier)

	var count *redis.IntCmd
	var ttl *redis.DurationCmd
	_, err := l.client.TxPipelined(ctx, func(pipe redis.Pipeliner) error {
		count = pipe.Incr(ctx, key)
		pipe.ExpireNX(ctx, key, rule.Window)
		ttl = pipe.TTL(ctx, key)
		return nil
	})
	if err != nil {
		l.failOpen("allow", prefix, err)
		return true, 0
	}

	if count.Val() <= int64(rule.Limit) {
		return true, 0
	}

	return false, retryAfter(ttl.Val(), rule.Window)
}

func (l *Limiter) Peek(ctx context.Context, prefix string, identifier string, rule config.RateLimitRule) (bool, time.Duration) {
	ctx, cancel := context.WithTimeout(ctx, l.guardTimeout)
	defer cancel()

	key := l.key(prefix, identifier)

	var count *redis.StringCmd
	var ttl *redis.DurationCmd
	_, err := l.client.Pipelined(ctx, func(pipe redis.Pipeliner) error {
		count = pipe.Get(ctx, key)
		ttl = pipe.TTL(ctx, key)
		return nil
	})
	if errors.Is(err, redis.Nil) {
		return true, 0
	}
	if err != nil {
		l.failOpen("peek", prefix, err)
		return true, 0
	}

	value, err := count.Int64()
	if err != nil {
		l.failOpen("peek", prefix, err)
		return true, 0
	}

	if value < int64(rule.Limit) {
		return true, 0
	}

	return false, retryAfter(ttl.Val(), rule.Window)
}

func (l *Limiter) Hit(ctx context.Context, prefix string, identifier string, rule config.RateLimitRule) {
	ctx, cancel := context.WithTimeout(context.WithoutCancel(ctx), l.guardTimeout)
	defer cancel()

	key := l.key(prefix, identifier)

	_, err := l.client.TxPipelined(ctx, func(pipe redis.Pipeliner) error {
		pipe.Incr(ctx, key)
		pipe.ExpireNX(ctx, key, rule.Window)
		return nil
	})
	if err != nil {
		l.failOpen("hit", prefix, err)
	}
}

func (l *Limiter) key(prefix string, identifier string) string {
	return prefix + ":" + utils.HashSecret(l.keySecret, identifier)
}

func (l *Limiter) failOpen(op string, prefix string, err error) {
	l.logger.Warn("rate limit guard failed open",
		zap.String("component", "ratelimit"),
		zap.String("op", op),
		zap.String("rule", prefix),
		zap.Error(err),
	)
}

func retryAfter(ttl time.Duration, window time.Duration) time.Duration {
	if ttl <= 0 {
		return window
	}

	return ttl
}
