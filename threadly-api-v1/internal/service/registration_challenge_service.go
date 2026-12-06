package service

import (
	"context"
	"encoding/json"
	"fmt"
	"strings"

	"threadly-api-v1/internal/config"
	"threadly-api-v1/internal/domain"
	"threadly-api-v1/pkg/utils"
)

const registrationOTPEmailTopic = "iam.registration.otp"

type RegistrationChallengeRepository interface {
	Issue(ctx context.Context, email string, otpHash string, emailTopic string, emailPayload []byte) (domain.RegistrationChallenge, error)
}

type RegistrationChallengeService struct {
	registrationChallengeRepository RegistrationChallengeRepository
	otpHMACSecret                   string
}

func NewRegistrationChallengeService(
	registrationChallengeRepository RegistrationChallengeRepository,
	authConfig config.AuthConfig,
) *RegistrationChallengeService {
	return &RegistrationChallengeService{
		registrationChallengeRepository: registrationChallengeRepository,
		otpHMACSecret:                   authConfig.OTPHMACSecret,
	}
}

type registrationOTPEmailPayload struct {
	Email string `json:"email"`
	OTP   string `json:"otp"`
}

func (s *RegistrationChallengeService) RequestOTP(ctx context.Context, email string) error {
	email = strings.ToLower(email)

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
	return err
}
