package middleware

import (
	"errors"

	"github.com/gin-gonic/gin"
	"go.uber.org/zap"

	"threadly-api-v1/pkg/response"
)

func ErrorHandler(appLogger *zap.Logger) gin.HandlerFunc {
	return func(c *gin.Context) {
		c.Next()

		if len(c.Errors) == 0 {
			return
		}

		err := c.Errors.Last().Err

		var appErr *response.AppError
		if !errors.As(err, &appErr) {
			appLogger.Error("request failed",
				zap.String("method", c.Request.Method),
				zap.String("path", c.Request.URL.Path),
				zap.Error(err),
			)

			appErr = response.InternalServerError()
		}

		if c.Writer.Written() {
			return
		}

		for name, value := range appErr.Headers {
			c.Header(name, value)
		}

		c.JSON(appErr.StatusCode, response.Response{
			Success: false,
			Error: &response.ErrorInfo{
				Code:    appErr.Code,
				Message: appErr.Message,
			},
		})
	}
}
