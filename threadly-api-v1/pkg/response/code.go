package response

const (
	// ErrCodeInternalServerError is the error code for internal server errors.
	ErrCodeInternalServerError = "INTERNAL_SERVER_ERROR"

	// ErrCodeServiceUnavailable is the error code for a dependency (e.g. the database) being unreachable.
	ErrCodeServiceUnavailable = "SERVICE_UNAVAILABLE"

	// ErrCodeInvalidRequest is the error code for request input that fails binding or validation.
	ErrCodeInvalidRequest = "INVALID_REQUEST"

	ErrCodeRateLimited = "RATE_LIMITED"
)

var messages = map[string]string{
	ErrCodeInternalServerError: "Internal server error",
	ErrCodeServiceUnavailable:  "Service unavailable",
	ErrCodeInvalidRequest:      "Invalid request",
	ErrCodeRateLimited:         "Too many requests, please try again later",
}
