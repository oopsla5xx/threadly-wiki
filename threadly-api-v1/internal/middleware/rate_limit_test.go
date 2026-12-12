package middleware

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"

	"github.com/gin-gonic/gin"
	"go.uber.org/zap"

	"threadly-api-v1/internal/config"
	"threadly-api-v1/pkg/response"
)

type fakeRateLimiter struct {
	allowed    bool
	retryAfter time.Duration
	identifier string
}

func (l *fakeRateLimiter) Allow(_ context.Context, _ string, identifier string, _ config.RateLimitRule) (bool, time.Duration) {
	l.identifier = identifier
	return l.allowed, l.retryAfter
}

func newRateLimitTestRouter(limiter RateLimiter) *gin.Engine {
	gin.SetMode(gin.TestMode)
	router := gin.New()
	router.Use(ErrorHandler(zap.NewNop()))
	router.POST("/", RateLimitByIP(limiter, "test", config.RateLimitRule{Limit: 1, Window: time.Minute}), func(c *gin.Context) {
		c.Status(http.StatusAccepted)
	})

	return router
}

func TestRateLimitByIPBlocked(t *testing.T) {
	limiter := &fakeRateLimiter{allowed: false, retryAfter: 1500 * time.Millisecond}
	recorder := httptest.NewRecorder()
	request := httptest.NewRequest(http.MethodPost, "/", nil)
	request.RemoteAddr = "[2001:db8:1:2:aaaa::1]:1234"

	newRateLimitTestRouter(limiter).ServeHTTP(recorder, request)

	if recorder.Code != http.StatusTooManyRequests {
		t.Fatalf("status = %d, want 429", recorder.Code)
	}
	if got := recorder.Header().Get("Retry-After"); got != "2" {
		t.Errorf("Retry-After = %q, want 2", got)
	}

	var body response.Response
	if err := json.Unmarshal(recorder.Body.Bytes(), &body); err != nil {
		t.Fatal(err)
	}
	if body.Error == nil || body.Error.Code != response.ErrCodeRateLimited {
		t.Errorf("error = %+v, want code %s", body.Error, response.ErrCodeRateLimited)
	}
	if limiter.identifier != "2001:db8:1:2::/64" {
		t.Errorf("identifier = %q, want IPv6 /64 prefix", limiter.identifier)
	}
}

func TestRateLimitByIPAllowed(t *testing.T) {
	recorder := httptest.NewRecorder()

	newRateLimitTestRouter(&fakeRateLimiter{allowed: true}).ServeHTTP(recorder, httptest.NewRequest(http.MethodPost, "/", nil))

	if recorder.Code != http.StatusAccepted {
		t.Fatalf("status = %d, want 202", recorder.Code)
	}
}

func TestRateLimitIdentifier(t *testing.T) {
	cases := map[string]string{
		"1.2.3.4":              "1.2.3.4",
		"::ffff:1.2.3.4":       "1.2.3.4",
		"2001:db8:1:2:aaaa::1": "2001:db8:1:2::/64",
		"2001:db8:1:2:bbbb::9": "2001:db8:1:2::/64",
		"":                     "",
	}

	for ip, want := range cases {
		if got := rateLimitIdentifier(ip); got != want {
			t.Errorf("rateLimitIdentifier(%q) = %q, want %q", ip, got, want)
		}
	}
}
