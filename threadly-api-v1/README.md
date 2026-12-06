# Threadly API

Backend API của Threadly, viết bằng Go (Gin, PostgreSQL qua pgx + sqlc, Redis).

## Yêu cầu

- Go (version trong `.tool-versions`)
- Docker (chạy PostgreSQL và Redis)
- [goose](https://github.com/pressly/goose) — chạy migration
- [sqlc](https://sqlc.dev) — generate code truy vấn DB

## Chạy local

```bash
cp .env.example .env

make db-up
make redis-up
make migrate-up

go run ./cmd/api
```

Kiểm tra:

```bash
curl http://localhost:8080/health
```

## Lệnh thường dùng

Xem toàn bộ bằng `make help`.

| Lệnh                                    | Mô tả                                    |
| --------------------------------------- | ---------------------------------------- |
| `make db-up` / `make db-down`           | Bật / tắt PostgreSQL                     |
| `make redis-up` / `make redis-down`     | Bật / tắt Redis                          |
| `make db-shell` / `make redis-shell`    | Mở shell vào PostgreSQL / Redis          |
| `make migrate-up` / `make migrate-down` | Chạy / rollback migration                |
| `make migrate-status`                   | Xem trạng thái migration                 |
| `make db-reset`                         | Xoá + tạo lại DB rồi chạy toàn bộ migration |
| `make sqlc-generate`                    | Generate code từ SQL                     |
| `make wire`                             | Generate DI (`internal/app/wire_gen.go`) |
| `make fmt` / `make fmt-check`           | Format + gom import / kiểm tra format    |
| `go test ./...`                         | Chạy test (không cần DB/Redis)           |

## Quy trình thay đổi database

`sqlc` đọc schema trực tiếp từ `database/migrations`, nên làm đúng thứ tự:

1. `make migrate-create name=<tên_migration>` — tạo file trong `database/migrations`.
2. Viết SQL up/down trong file vừa tạo.
3. `make migrate-up`.
4. Thêm/sửa query trong `database/queries/*.sql`.
5. `make sqlc-generate`.

Không sửa tay `internal/infrastructure/database/sqlc/` — thư mục này được generate. Quy tắc đặt tên constraint/index: xem [docs/rules/database.md](docs/rules/database.md).

## Dependency injection (Wire)

DI dùng [Wire](https://github.com/google/wire), pin trong `go.mod` qua `tool` directive (chạy bằng `go tool wire`, không cần cài riêng).

**Dev mới đọc [docs/rules/architecture.md](docs/rules/architecture.md)** — luồng request qua các layer và ví dụ từng bước code một tính năng.

- Mỗi package khai báo `ProviderSet` chứa constructor của nó (`repository/provider.go`, `service/provider.go`, `handler/provider.go`...).
- Interface khai báo ở phía dùng: `service.UserRepository` trong `service/user_service.go`, `handler.UserService` trong `handler/user.go`.
- `internal/app/wire.go` gom các `ProviderSet` và `wire.Bind` mỗi interface với implementation. `wire_gen.go` là file generate — không sửa tay.
- Repository trả struct trong `internal/domain` và đổi `pgx.ErrNoRows` thành `domain.ErrNotFound`.

Thêm một tính năng:

1. Struct trong `internal/domain`.
2. Repository + thêm constructor vào `repository/provider.go`.
3. Service (kèm interface repository nó cần) + thêm vào `service/provider.go`.
4. Handler (kèm interface service nó cần) + thêm vào `handler/provider.go`; thêm field vào `routes.Handlers` và mount route.
5. Thêm `wire.Bind` cho interface mới trong `internal/app/wire.go`, rồi `make wire`.

## Cấu trúc thư mục

```
cmd/api/                 Entry point của HTTP server
configs/                 Config YAML (base + theo APP_ENV)
database/migrations/     Migration (goose)
database/queries/        SQL query cho sqlc
internal/
  app/                   Composition root: wire.go (injector) + wire_gen.go (generate)
  config/                Load và validate config
  domain/                Entity và lỗi dùng chung giữa các layer
  routes/                Khai báo route
  handler/               HTTP handler
  service/               Business logic
  repository/            Truy cập dữ liệu
  middleware/            Gin middleware
  server/                HTTP server
  infrastructure/        Kết nối DB, Redis, logger; code sqlc generate
pkg/                     Package dùng chung (response, utils)
docs/rules/              Quy tắc của dự án
```
