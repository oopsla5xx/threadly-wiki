package service

import (
	"context"
	"encoding/json"
	"fmt"
	"strings"
	"time"

	"threadly-api-v1/internal/config"
	"threadly-api-v1/internal/domain"
	"threadly-api-v1/pkg/utils"
)

const (
	registrationOTPEmailTopic          = "iam.registration.otp"
	registrationOTPRequestEmailRateKey = "otp:request:email"
)

type RegistrationChallengeRepository interface {
	Issue(ctx context.Context, email string, otpHash string, emailTopic string, emailPayload []byte) (domain.RegistrationChallenge, error)
}

type IssuanceRateLimiter interface {
	Peek(ctx context.Context, prefix string, identifier string, rule config.RateLimitRule) (bool, time.Duration)
	Hit(ctx context.Context, prefix string, identifier string, rule config.RateLimitRule)
}

type RegistrationChallengeService struct {
	registrationChallengeRepository RegistrationChallengeRepository
	rateLimiter                     IssuanceRateLimiter
	otpHMACSecret                   string
	emailRateLimitRule              config.RateLimitRule
}

func NewRegistrationChallengeService(
	registrationChallengeRepository RegistrationChallengeRepository,
	rateLimiter IssuanceRateLimiter,
	authConfig config.AuthConfig,
	rateLimitConfig config.RateLimitConfig,
) *RegistrationChallengeService {
	return &RegistrationChallengeService{
		registrationChallengeRepository: registrationChallengeRepository,
		rateLimiter:                     rateLimiter,
		otpHMACSecret:                   authConfig.OTPHMACSecret,
		emailRateLimitRule:              rateLimitConfig.OTP.Request.Email,
	}
}

type registrationOTPEmailPayload struct {
	Email string `json:"email"`
	OTP   string `json:"otp"`
}

func (s *RegistrationChallengeService) RequestOTP(ctx context.Context, email string) error {
	email = strings.ToLower(email)

	allowed, retryAfter := s.rateLimiter.Peek(ctx, registrationOTPRequestEmailRateKey, email, s.emailRateLimitRule)
	if !allowed {
		return &domain.RateLimitedError{RetryAfter: retryAfter}
	}

	otp, err := utils.GenerateOTP()
	if err != nil {
		return err
	}

	payload, err := json.Marshal(registrationOTPEmailPayload{Email: email, OTP: otp})
	if err != nil {
		return fmt.Errorf("marshal otp email payload: %w", err)
	}

	_, err = s.registrationChallengeRepository.Issue(
		ctx,
		email,
		utils.HashSecret(s.otpHMACSecret, otp),
		registrationOTPEmailTopic,
		payload,
	)
	if err != nil {
		return err
	}

	s.rateLimiter.Hit(ctx, registrationOTPRequestEmailRateKey, email, s.emailRateLimitRule)

	return nil
}
