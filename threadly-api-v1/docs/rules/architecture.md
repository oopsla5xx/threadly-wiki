# Architecture: flow code một tính năng

Tài liệu cho dev mới: request đi qua những layer nào, mỗi layer làm gì, và các bước code một tính năng kèm ví dụ.

## Luồng một request

```
HTTP request
  → routes/routes.go            mount URL → method của handler
  → handler/<feature>.go        bind + validate input, gọi service, map lỗi → AppError, trả JSON
  → service/<feature>_service.go  business logic
  → repository/<feature>_repository.go  gọi sqlc, map sqlc model → domain, pgx.ErrNoRows → domain.ErrNotFound
  → infrastructure/database/sqlc  code generate từ database/queries/*.sql
```

Lỗi đi ngược lại: handler gọi `_ = context.Error(appErr)` rồi `return`; `middleware.ErrorHandler` render JSON. Lỗi không phải `*response.AppError` → 500.

## Mỗi layer

| Layer        | Thư mục                | Được import                         | Không được làm                         |
| ------------ | ---------------------- | ----------------------------------- | -------------------------------------- |
| domain       | `internal/domain`      | stdlib, `github.com/google/uuid`   | import pgx, sqlc, gin                  |
| repository   | `internal/repository`  | `domain`, `sqlcdb`, pgx             | chứa business logic                    |
| service      | `internal/service`     | `domain`, `config`, `pkg/utils`     | import `repository`, gin, pgx, `pkg/response` |
| handler      | `internal/handler`     | `domain`, `pkg/response`, gin       | import `repository`, gọi DB trực tiếp  |
| routes       | `internal/routes`      | `handler`, `middleware`             | chứa logic                             |

Transaction mở trong repository bằng `pgx.BeginFunc` + `queries.WithTx(tx)`; không truyền `pgx.Tx` lên service/handler. Ví dụ: `RegistrationChallengeRepository.Issue` insert outbox rồi upsert challenge trong cùng một transaction.

## Interface & Wire

- Interface khai báo **ở phía dùng**, cùng file, chỉ chứa method được gọi:
  - `service/user_service.go` khai báo `UserRepository` (service cần gì từ repository).
  - `handler/user.go` khai báo `UserService` (handler cần gì từ service).
- Mỗi package có `provider.go` chứa `ProviderSet` gồm các constructor của package.
- `internal/app/wire.go` gom các `ProviderSet` và `wire.Bind` từng interface với implementation.
- `internal/app/wire_gen.go` là file generate bởi `make wire` — không đọc, không sửa tay, giống `sqlc/`.

## Lỗi

- Lỗi chung (dùng ở mọi feature) nằm trong `pkg/response`: `InternalServerError()`, `ServiceUnavailable()`, `InvalidRequest()`, `RateLimited(retryAfter)` (header `Retry-After` đi qua `AppError.Headers`, được `middleware.ErrorHandler` ghi ra response).
- Lỗi riêng của feature khai báo trong file handler của feature đó:

  ```go
  var errUserNotFound = response.NewAppError(http.StatusNotFound, "USER_NOT_FOUND", "User not found")
  ```

- Repository trả `domain.ErrNotFound` khi không có record; handler `errors.Is` để đổi sang lỗi của feature.

## Đặt tên URL

Theo [Zalando RESTful API Guidelines](https://opensource.zalando.com/restful-api-guidelines/) và [Azure API design](https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design):

- Resource là danh từ **số nhiều**, **kebab-case**: `/users/:id`, `/registration-challenges`.
- URL không chứa động từ — hành động thể hiện qua HTTP method. Thao tác kiểu "verify", "resend" thì mô hình hoá thành resource được tạo ra: verify OTP = `POST /registration-tokens`.
- URL mô tả resource nghiệp vụ, không phản chiếu DB: không đưa prefix bảng (`iam_`) hay ID nội bộ dạng tuần tự lên URL.

| Thao tác                       | Endpoint                             |
| ------------------------------ | ------------------------------------ |
| Lấy user theo id               | `GET /api/v1/users/:id`              |
| Gửi / gửi lại OTP đăng ký      | `POST /api/v1/registration-challenges` |
| Xác thực OTP → registration token | `POST /api/v1/registration-tokens`   |

## Ví dụ 1: thêm endpoint vào feature có sẵn

`GET /api/v1/users?email=a@b.com` — lấy user theo email. Chỉ thêm method, không tạo struct mới nên **không cần `make wire`**.

**1. Query** — `database/queries/iam_users.sql` (đặt tên theo [database.md](database.md)), rồi `make sqlc-generate`:

```sql
-- name: GetIAMUserByEmail :one
SELECT *
FROM iam_users
WHERE LOWER(email) = LOWER(sqlc.arg(email))
  AND deleted_at IS NULL;
```

**2. Repository** — `internal/repository/user_repository.go`:

```go
func (r *UserRepository) GetByEmail(ctx context.Context, email string) (domain.User, error) {
	row, err := r.queries.GetIAMUserByEmail(ctx, email)
	if err != nil {
		return domain.User{}, mapError(err)
	}

	return toDomainUser(row), nil
}
```

**3. Service** — `internal/service/user_service.go`: thêm method vào interface, rồi thêm method service:

```go
type UserRepository interface {
	GetByID(ctx context.Context, id uuid.UUID) (domain.User, error)
	GetByEmail(ctx context.Context, email string) (domain.User, error)
}

func (s *UserService) GetUserByEmail(ctx context.Context, email string) (domain.User, error) {
	return s.userRepository.GetByEmail(ctx, email)
}
```

**4. Handler** — `internal/handler/user.go`: thêm vào interface, request struct với tag `binding` ([gin binding](https://gin-gonic.com/en/docs/binding/binding-and-validation/)), method handler:

```go
type UserService interface {
	GetUserByID(ctx context.Context, id uuid.UUID) (domain.User, error)
	GetUserByEmail(ctx context.Context, email string) (domain.User, error)
}

type getUserByEmailRequest struct {
	Email string `form:"email" binding:"required,email"`
}

func (h *UserHandler) GetUserByEmail(context *gin.Context) {
	var request getUserByEmailRequest
	if err := context.ShouldBindQuery(&request); err != nil {
		_ = context.Error(response.InvalidRequest())
		return
	}

	user, err := h.userService.GetUserByEmail(context.Request.Context(), request.Email)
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
```

Bind theo nguồn input: `ShouldBindUri` (`uri:"..."`), `ShouldBindQuery` (`form:"..."`), `ShouldBindJSON` (`json:"..."`).

**5. Route** — `internal/routes/routes.go`:

```go
apiV1.GET("/users", handlers.User.GetUserByEmail)
```

## Ví dụ 2: thêm feature mới (struct mới → cần Wire)

`GET /api/v1/registration-challenges?email=a@b.com` — xem trạng thái OTP. Ví dụ chỉ để minh hoạ cách nối dependency, không phải thiết kế flow đăng ký.

**1. Domain + repository** — `domain.RegistrationChallenge` và `repository.RegistrationChallengeRepository` đã có; constructor đã nằm trong `repository/provider.go`.

**2. Service** — tạo `internal/service/registration_service.go`:

```go
package service

import (
	"context"

	"threadly-api-v1/internal/domain"
)

// RegistrationChallengeRepository is what RegistrationService needs from storage; bound in internal/app/wire.go.
type RegistrationChallengeRepository interface {
	GetByEmail(ctx context.Context, email string) (domain.RegistrationChallenge, error)
}

type RegistrationService struct {
	challengeRepository RegistrationChallengeRepository
}

func NewRegistrationService(challengeRepository RegistrationChallengeRepository) *RegistrationService {
	return &RegistrationService{
		challengeRepository: challengeRepository,
	}
}

func (s *RegistrationService) GetChallenge(ctx context.Context, email string) (domain.RegistrationChallenge, error) {
	return s.challengeRepository.GetByEmail(ctx, email)
}
```

Thêm constructor vào `internal/service/provider.go`:

```go
var ProviderSet = wire.NewSet(
	NewUserService,
	NewRegistrationService,
)
```

**3. Handler** — tạo `internal/handler/registration.go`:

```go
package handler

import (
	"context"
	"errors"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"

	"threadly-api-v1/internal/domain"
	"threadly-api-v1/pkg/response"
)

// RegistrationService is what RegistrationHandler needs from the service layer; bound in internal/app/wire.go.
type RegistrationService interface {
	GetChallenge(ctx context.Context, email string) (domain.RegistrationChallenge, error)
}

var errChallengeNotFound = response.NewAppError(
	http.StatusNotFound,
	"REGISTRATION_CHALLENGE_NOT_FOUND",
	"Registration challenge not found",
)

type RegistrationHandler struct {
	registrationService RegistrationService
}

func NewRegistrationHandler(registrationService RegistrationService) *RegistrationHandler {
	return &RegistrationHandler{
		registrationService: registrationService,
	}
}

type getChallengeRequest struct {
	Email string `form:"email" binding:"required,email"`
}

type challengeResponse struct {
	Attempts  int16     `json:"attempts"`
	ExpiresAt time.Time `json:"expires_at"`
}

func (h *RegistrationHandler) GetChallenge(context *gin.Context) {
	var request getChallengeRequest
	if err := context.ShouldBindQuery(&request); err != nil {
		_ = context.Error(response.InvalidRequest())
		return
	}

	challenge, err := h.registrationService.GetChallenge(context.Request.Context(), request.Email)
	if err != nil {
		if errors.Is(err, domain.ErrNotFound) {
			_ = context.Error(errChallengeNotFound)
			return
		}

		_ = context.Error(err)
		return
	}

	context.JSON(http.StatusOK, response.Response{
		Success: true,
		Data: challengeResponse{
			Attempts:  challenge.Attempts,
			ExpiresAt: challenge.ExpiresAt,
		},
	})
}
```

Thêm constructor vào `internal/handler/provider.go`:

```go
var ProviderSet = wire.NewSet(
	NewHealthHandler,
	NewUserHandler,
	NewRegistrationHandler,
)
```

**4. Route** — `internal/routes/routes.go`: thêm field vào `Handlers` (Wire tự điền) và mount route:

```go
type Handlers struct {
	Health       *handler.HealthHandler
	User         *handler.UserHandler
	Registration *handler.RegistrationHandler
}

apiV1.GET("/registration-challenges", handlers.Registration.GetChallenge)
```

**5. Wire** — `internal/app/wire.go`: bind 2 interface mới, rồi chạy `make wire`:

```go
wire.Bind(new(service.RegistrationChallengeRepository), new(*repository.RegistrationChallengeRepository)),
wire.Bind(new(handler.RegistrationService), new(*service.RegistrationService)),
```

Quên `wire.Bind` hoặc quên thêm constructor vào `ProviderSet` → `make wire` báo `no provider found for ...`, chỉ rõ type bị thiếu.

## Checklist trước khi push

```bash
make sqlc-generate   # nếu đổi SQL
make wire            # nếu thêm/đổi constructor hoặc interface
make fmt
go vet ./...
go test ./...
```
