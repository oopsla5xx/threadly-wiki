package handler

import (
	"context"
	"errors"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"

	"threadly-api-v1/internal/domain"
	"threadly-api-v1/pkg/response"
)

// UserService is what UserHandler needs from the service layer; bound in internal/app/wire.go.
type UserService interface {
	GetUserByID(ctx context.Context, id uuid.UUID) (domain.User, error)
}

// errUserNotFound is specific to the user feature, so it lives here rather than in pkg/response.
var errUserNotFound = response.NewAppError(http.StatusNotFound, "USER_NOT_FOUND", "User not found")

type UserHandler struct {
	userService UserService
}

func NewUserHandler(userService UserService) *UserHandler {
	return &UserHandler{
		userService: userService,
	}
}

type getUserRequest struct {
	ID string `uri:"id" binding:"required,uuid"`
}

type userResponse struct {
	ID        uuid.UUID `json:"id"`
	Username  string    `json:"username"`
	IsPrivate bool      `json:"is_private"`
}

func (h *UserHandler) GetUserByID(context *gin.Context) {
	var request getUserRequest
	if err := context.ShouldBindUri(&request); err != nil {
		_ = context.Error(response.InvalidRequest())
		return
	}

	id, err := uuid.Parse(request.ID)
	if err != nil {
		_ = context.Error(response.InvalidRequest())
		return
	}

	user, err := h.userService.GetUserByID(context.Request.Context(), id)
	if err != nil {
		if errors.Is(err, domain.ErrNotFound) {
			_ = context.Error(errUserNotFound)
			return
		}

		_ = context.Error(err)
		return
	}

	context.JSON(http.StatusOK, response.Response{
		Success: true,
		Data: userResponse{
			ID:        user.ID,
			Username:  user.Username,
			IsPrivate: user.IsPrivate,
		},
	})
}
