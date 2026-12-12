package service

import (
	"context"
	"errors"
	"testing"
	"time"

	"threadly-api-v1/internal/config"
	"threadly-api-v1/internal/domain"
)

type fakeRegistrationChallengeRepository struct {
	issueCalls int
	issueErr   error
}

func (r *fakeRegistrationChallengeRepository) Issue(
	_ context.Context,
	_ string,
	_ string,
	_ string,
	_ []byte,
) (domain.RegistrationChallenge, error) {
	r.issueCalls++
	return domain.RegistrationChallenge{}, r.issueErr
}

type fakeIssuanceRateLimiter struct {
	allowed     bool
	retryAfter  time.Duration
	peekedEmail string
	hitCalls    int
}

func (l *fakeIssuanceRateLimiter) Peek(_ context.Context, _ string, identifier string, _ config.RateLimitRule) (bool, time.Duration) {
	l.peekedEmail = identifier
	return l.allowed, l.retryAfter
}

func (l *fakeIssuanceRateLimiter) Hit(_ context.Context, _ string, _ string, _ config.RateLimitRule) {
	l.hitCalls++
}

func newTestRegistrationChallengeService(
	repository *fakeRegistrationChallengeRepository,
	limiter *fakeIssuanceRateLimiter,
) *RegistrationChallengeService {
	return NewRegistrationChallengeService(
		repository,
		limiter,
		config.AuthConfig{OTPHMACSecret: "0123456789abcdef0123456789abcdef"},
		config.RateLimitConfig{},
	)
}

func TestRequestOTPRateLimitedSkipsIssue(t *testing.T) {
	repository := &fakeRegistrationChallengeRepository{}
	limiter := &fakeIssuanceRateLimiter{allowed: false, retryAfter: 42 * time.Second}

	err := newTestRegistrationChallengeService(repository, limiter).RequestOTP(context.Background(), "User@Example.com")

	var rateLimitedErr *domain.RateLimitedError
	if !errors.As(err, &rateLimitedErr) || rateLimitedErr.RetryAfter != 42*time.Second {
		t.Fatalf("expected RateLimitedError with RetryAfter 42s, got %v", err)
	}
	if repository.issueCalls != 0 || limiter.hitCalls != 0 {
		t.Errorf("issue=%d hit=%d, want 0 and 0", repository.issueCalls, limiter.hitCalls)
	}
	if limiter.peekedEmail != "user@example.com" {
		t.Errorf("peeked email = %q, want lowercased", limiter.peekedEmail)
	}
}

func TestRequestOTPIssueFailureDoesNotHit(t *testing.T) {
	repository := &fakeRegistrationChallengeRepository{issueErr: domain.ErrRegistrationResendCooldown}
	limiter := &fakeIssuanceRateLimiter{allowed: true}

	err := newTestRegistrationChallengeService(repository, limiter).RequestOTP(context.Background(), "user@example.com")

	if !errors.Is(err, domain.ErrRegistrationResendCooldown) {
		t.Fatalf("expected cooldown error, got %v", err)
	}
	if limiter.hitCalls != 0 {
		t.Errorf("hit=%d, want 0", limiter.hitCalls)
	}
}

func TestRequestOTPSuccessHitsOnce(t *testing.T) {
	repository := &fakeRegistrationChallengeRepository{}
	limiter := &fakeIssuanceRateLimiter{allowed: true}

	if err := newTestRegistrationChallengeService(repository, limiter).RequestOTP(context.Background(), "user@example.com"); err != nil {
		t.Fatal(err)
	}
	if repository.issueCalls != 1 || limiter.hitCalls != 1 {
		t.Errorf("issue=%d hit=%d, want 1 and 1", repository.issueCalls, limiter.hitCalls)
	}
}
