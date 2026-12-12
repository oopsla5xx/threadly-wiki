package middleware

import (
	"context"
	"net/netip"
	"time"

	"github.com/gin-gonic/gin"

	"threadly-api-v1/internal/config"
	"threadly-api-v1/pkg/response"
)

const ipv6RateLimitPrefixBits = 64

type RateLimiter interface {
	Allow(ctx context.Context, prefix string, identifier string, rule config.RateLimitRule) (bool, time.Duration)
}

func RateLimitByIP(limiter RateLimiter, prefix string, rule config.RateLimitRule) gin.HandlerFunc {
	return func(c *gin.Context) {
		allowed, retryAfter := limiter.Allow(c.Request.Context(), prefix, rateLimitIdentifier(c.ClientIP()), rule)
		if !allowed {
			_ = c.Error(response.RateLimited(retryAfter))
			c.Abort()
			return
		}

		c.Next()
	}
}

func rateLimitIdentifier(ip string) string {
	addr, err := netip.ParseAddr(ip)
	if err != nil {
		return ip
	}

	addr = addr.Unmap()
	if addr.Is4() {
		return addr.String()
	}

	prefix, err := addr.Prefix(ipv6RateLimitPrefixBits)
	if err != nil {
		return ip
	}

	return prefix.String()
}
