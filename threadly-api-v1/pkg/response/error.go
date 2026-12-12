package response

import (
	"math"
	"net/http"
	"strconv"
	"time"
)

// AppError represents an application error with an HTTP status code,
// a machine-readable error code, and a client-facing message.
type AppError struct {
	StatusCode int
	Code       string
	Message    string
	Headers    map[string]string
}

func (applicationError *AppError) Error() string {
	return applicationError.Message
}

// NewAppError creates an application error with the provided status,
// error code, and message.
func NewAppError(
	statusCode int,
	code string,
	message string,
) *AppError {
	return &AppError{
		StatusCode: statusCode,
		Code:       code,
		Message:    message,
	}
}

// InternalServerError creates a standardized HTTP 500 application error.
func InternalServerError() *AppError {
	return NewAppError(
		http.StatusInternalServerError,
		ErrCodeInternalServerError,
		messages[ErrCodeInternalServerError],
	)
}

// ServiceUnavailable creates a standardized HTTP 503 application error.
func ServiceUnavailable() *AppError {
	return NewAppError(
		http.StatusServiceUnavailable,
		ErrCodeServiceUnavailable,
		messages[ErrCodeServiceUnavailable],
	)
}

// InvalidRequest creates a standardized HTTP 400 application error.
func InvalidRequest() *AppError {
	return NewAppError(
		http.StatusBadRequest,
		ErrCodeInvalidRequest,
		messages[ErrCodeInvalidRequest],
	)
}

func RateLimited(retryAfter time.Duration) *AppError {
	appErr := NewAppError(
		http.StatusTooManyRequests,
		ErrCodeRateLimited,
		messages[ErrCodeRateLimited],
	)
	appErr.Headers = map[string]string{
		"Retry-After": strconv.Itoa(max(1, int(math.Ceil(retryAfter.Seconds())))),
	}

	return appErr
}
