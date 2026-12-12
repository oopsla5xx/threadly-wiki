package middleware

import (
	"context"
	"time"

	"github.com/gin-gonic/gin"

	"threadly-api-v1/internal/config"
	"threadly-api-v1/pkg/response"
)

type RateLimiter interface {
	Allow(ctx context.Context, prefix string, identifier string, rule config.RateLimitRule) (bool, time.Duration)
}

func RateLimitByIP(limiter RateLimiter, prefix string, rule config.RateLimitRule) gin.HandlerFunc {
	return func(c *gin.Context) {
		allowed, retryAfter := limiter.Allow(c.Request.Context(), prefix, c.ClientIP(), rule)
		if !allowed {
			_ = c.Error(response.RateLimited(retryAfter))
			c.Abort()
			return
		}

		c.Next()
	}
}
