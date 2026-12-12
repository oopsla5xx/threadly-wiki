package handler

import (
	"context"
	"errors"
	"net/http"

	"github.com/gin-gonic/gin"

	"threadly-api-v1/internal/domain"
	"threadly-api-v1/pkg/response"
)

type RegistrationChallengeService interface {
	RequestOTP(ctx context.Context, email string) error
}

var errRegistrationResendCooldown = response.NewAppError(
	http.StatusTooManyRequests,
	"REGISTRATION_RESEND_COOLDOWN",
	"Please wait before requesting a new code",
)

type RegistrationChallengeHandler struct {
	registrationChallengeService RegistrationChallengeService
}

func NewRegistrationChallengeHandler(registrationChallengeService RegistrationChallengeService) *RegistrationChallengeHandler {
	return &RegistrationChallengeHandler{
		registrationChallengeService: registrationChallengeService,
	}
}

type createRegistrationChallengeRequest struct {
	Email string `json:"email" binding:"required,email,max=254"`
}

func (h *RegistrationChallengeHandler) CreateRegistrationChallenge(context *gin.Context) {
	var request createRegistrationChallengeRequest
	if err := context.ShouldBindJSON(&request); err != nil {
		_ = context.Error(response.InvalidRequest())
		return
	}

	if err := h.registrationChallengeService.RequestOTP(
		context.Request.Context(),
		request.Email,
	); err != nil {
		if errors.Is(err, domain.ErrRegistrationResendCooldown) {
			_ = context.Error(errRegistrationResendCooldown)
			return
		}

		var rateLimitedErr *domain.RateLimitedError
		if errors.As(err, &rateLimitedErr) {
			_ = context.Error(response.RateLimited(rateLimitedErr.RetryAfter))
			return
		}

		_ = context.Error(err)
		return
	}

	context.JSON(http.StatusAccepted, response.Response{Success: true})
}
