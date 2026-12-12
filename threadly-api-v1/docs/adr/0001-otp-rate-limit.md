# ADR 0001: Rate limit cho OTP đăng ký bằng Redis

- Trạng thái: Accepted
- Ngày: 2026-12-06

## Bối cảnh

`POST /registration-challenges` gửi OTP qua email. Cooldown 60s và timeout pending 10m đã được Postgres enforce atomic trong `UpsertIAMRegistrationChallenge` (cùng transaction với outbox). Endpoint chưa có bảo vệ chống abuse theo IP hoặc theo email. Redis client đã được wire nhưng chưa dùng.

## Quyết định

### Phân vai

| Nơi      | Trách nhiệm                                                                 |
|----------|-----------------------------------------------------------------------------|
| Postgres | Source of truth: cooldown resend, pending timeout, attempts, trạng thái OTP, outbox |
| Redis    | Chỉ chống abuse: rate limit theo IP và theo email                           |

Cooldown là business rule thuộc lifecycle của challenge nên ở lại DB. Redis không giữ cooldown hay failed attempts, tránh hai nơi cùng quản lý một rule.

### PR 1: Rate limit

**Khung generic** (`internal/infrastructure/ratelimit`, không biết gì về OTP):

- Thuật toán fixed window.
- `Allow(key, rule)`: `INCR` + `EXPIRE <window> NX` trong một `MULTI`, so với limit.
- `Peek(key, rule)`: `GET` + `TTL`, không tăng bộ đếm.
- `Hit(key, rule)`: `INCR` + `EXPIRE <window> NX`.
- `retry_after` lấy từ `TTL`.
- Tạo key ở một hàm duy nhất: `<prefix>:<HMAC-SHA256(identifier)>` qua `utils.HashSecret`.
- Method nhận `prefix`, `identifier` thô và `config.RateLimitRule{Limit, Window}`, trả `(allowed bool, retryAfter time.Duration)`. Timeout guard và fail-open (log + cho qua) nằm trong `Limiter`, không trả error ra ngoài, nên format log chỉ ở một chỗ.

**Layering** (theo [architecture.md](../rules/architecture.md)):

- Service không import `infrastructure`. `service/registration_challenge_service.go` khai báo interface nhỏ chỉ gồm `Peek` + `Hit`, chỉ dùng stdlib + `config`. `internal/app/wire.go` `wire.Bind` interface đó với `*ratelimit.Limiter`.
- `domain` không import `ratelimit`.
- Middleware `internal/middleware/rate_limit.go` dùng `*ratelimit.Limiter` trực tiếp (middleware là tầng HTTP), được mount trong `routes`.

**Rule áp cho request OTP:**

| Guard | Key prefix          | Mặc định    | Thao tác      | Đặt ở đâu                                         |
|-------|---------------------|-------------|---------------|---------------------------------------------------|
| IP    | `otp:request:ip`    | 20 req / 1m | `Allow()`     | gin middleware `RateLimitByIP` trên route         |
| Email | `otp:request:email` | 5 req / 10m | `Peek()` + `Hit()` | `RegistrationChallengeService.RequestOTP`    |

- IP guard đếm mọi request đi qua middleware, kể cả request bị từ chối. Cửa sổ không bị kéo dài vì `EXPIRE NX` chỉ đặt TTL lần đầu.
- Email guard là **issuance-based**: `Peek` trước `Issue` để chặn sớm, `Hit` chỉ khi `Issue` thành công. Request bị cooldown DB hoặc lỗi DB không tính. Mục đích: người dùng thật không tự đốt quota, attacker muốn khoá email nạn nhân phải chờ cooldown 60s giữa mỗi lần.
- Thứ tự: IP (middleware) → email `Peek` → transaction DB → email `Hit`.

**Response:** `429` code `RATE_LIMITED` kèm header `Retry-After: <giây>`, chung cho cả IP và email, không tiết lộ chiều bị chặn. Cooldown DB giữ `REGISTRATION_RESEND_COOLDOWN`, không có `Retry-After`.

- `RATE_LIMITED` là lỗi chung: `ErrCodeRateLimited` + message trong `pkg/response/code.go`, constructor `response.RateLimited(retryAfter)` trong `pkg/response/error.go`.
- `response.AppError` có thêm field `Headers map[string]string`; `middleware.ErrorHandler` ghi các header này trước khi render JSON. Middleware IP và handler dùng chung đường này.
- Đường đi của email limit: service trả `*domain.RateLimitedError{RetryAfter time.Duration}` (stdlib only) → handler `errors.As` → `response.RateLimited(err.RetryAfter)`.

**Redis lỗi: fail-open cho mọi guard.** Mỗi lệnh guard chạy trong `context.WithTimeout(rate_limit.guard_timeout)`, mặc định 100ms (client đã bật `ContextTimeoutEnabled`). Lỗi hoặc timeout → log warn rồi cho request đi tiếp. Lỗi `Hit` sau transaction chỉ log, không đổi response 202. `Hit` chạy trên `context.WithoutCancel(ctx)` (vẫn áp guard timeout) để client ngắt kết nối ngay sau commit không làm mất lượt đếm. Lý do: protection layer chết không được kéo hệ thống chính chết theo; cooldown DB vẫn giữ invariant.

**Format log fail-open** (zap JSON, cố định để alert dựa trên log):

```json
{"level":"warn","msg":"rate limit guard failed open","component":"ratelimit","op":"allow|peek|hit","rule":"<key prefix>","error":"<err>"}
```

Không log identifier (IP/email) thô hay key đã băm.

**Config:**

```yaml
http:
  trusted_proxies: []

rate_limit:
  guard_timeout: 100ms
  otp:
    request:
      email: { limit: 5,  window: 10m }
      ip:    { limit: 20, window: 1m }
```

- `RATE_LIMIT_KEY_SECRET` (env): bắt buộc, ≥ 32 ký tự, validate lúc startup. **Tách biệt với `OTP_HMAC_SECRET`**: startup fail nếu hai giá trị trùng nhau. Xoay secret reset toàn bộ bộ đếm, chấp nhận được vì cửa sổ dài nhất 10m.
- `http.trusted_proxies` (env `HTTP_TRUSTED_PROXIES`, CIDR phân tách bằng dấu phẩy) truyền vào `gin.Engine.SetTrustedProxies`. Mặc định rỗng: không trust header nào, `ClientIP()` = TCP peer.

### PR 2: Config hoá cooldown DB

```yaml
auth:
  registration_otp:
    resend_cooldown: 60s
    pending_timeout: 10m
```

Thay `INTERVAL '60 seconds'` / `INTERVAL '10 minutes'` trong `UpsertIAMRegistrationChallenge` bằng `make_interval(secs => sqlc.arg(...))`. Validate: cả hai > 0 và `pending_timeout > resend_cooldown`. Tách PR vì độc lập với Redis.

## Yêu cầu vận hành

- **`http.trusted_proxies` bắt buộc phải cấu hình trước khi bật IP limit trên môi trường có proxy.** Sau AWS ALB: điền CIDR của VPC. Nếu bỏ trống, mọi user chung IP của ALB và IP limit sẽ chặn toàn bộ việc đăng ký.
- Đặt alert trên log `component=ratelimit` để phát hiện Redis lỗi kéo dài (khi đó IP/email limit không có hiệu lực).

## Hệ quả và giới hạn đã chấp nhận

- Fixed window cho phép tới 2× limit ở ranh giới cửa sổ. Không gây hại vì cooldown DB vẫn chặn theo email.
- Email limit có thể **overshoot 1 đơn vị** khi hai request thành công chạy đồng thời (`Peek` trước, `Hit` sau không atomic).
- Email limit vẫn cho phép khoá nạn nhân tối đa 10m nếu attacker kiên nhẫn qua cooldown; chấp nhận ở giai đoạn này.
- Khi Redis lỗi, chỉ còn cooldown DB bảo vệ.

## Chưa làm

- Rule cho endpoint verify OTP (thêm một rule + một config entry khi endpoint tồn tại).
- Global limit toàn hệ thống (nên đặt ở gateway/WAF khi có dữ liệu tải).
- Metric Prometheus cho lỗi guard; hiện dựa vào log.
- `trusted_platform` / CloudFront.
- `Retry-After` cho cooldown DB.
- Test tự động cho `Limiter`, fail-open, middleware. Hiện verify thủ công bằng Redis thật.
