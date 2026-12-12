# Threadly API — chỉ dẫn cho agent

Backend Go (Gin), PostgreSQL qua pgx + sqlc, Redis, DI bằng Wire. Hướng dẫn chạy local và cấu trúc thư mục: [`README.md`](README.md).

## Lệnh

```sh
cp .env.example .env
make db-up && make redis-up && make migrate-up
go run ./cmd/api
go test ./...
go test ./internal/repository -run TestName
make fmt-check
make sqlc-vet
make wire-check
```

Chạy `make fmt-check`, `go test ./...`, `make sqlc-vet`, `make wire-check` trước khi báo xong.

## Rule luôn áp dụng

- Luồng request: `routes → handler → service → repository → sqlc`. Interface khai báo ở phía dùng, bind trong `internal/app/wire.go`.
- Không sửa tay `internal/infrastructure/database/sqlc/` và `internal/app/wire_gen.go`; chạy `make sqlc-generate` / `make wire`.
- Đổi schema: tạo migration trước (`make migrate-create name=...`), `make migrate-up`, sửa `database/queries/*.sql`, rồi `make sqlc-generate`.
- URL: resource là danh từ số nhiều, kebab-case, không chứa động từ (`/api/v1/users/:id`, `/registration-challenges`).
- Repository trả struct trong `internal/domain`, đổi `pgx.ErrNoRows` thành `domain.ErrNotFound`.

## Đọc thêm khi cần (L2)

| File | Đọc khi |
|---|---|
| [`docs/rules/architecture.md`](docs/rules/architecture.md) | Thêm endpoint/feature, sửa layer, Wire, xử lý lỗi, đặt tên URL |
| [`docs/rules/database.md`](docs/rules/database.md) | Viết migration, đặt tên bảng/constraint/index, đặt tên query sqlc |
| [`docs/adr/`](docs/adr/) | Đụng tới phần đã có quyết định kiến trúc (vd. rate limit OTP) |

Quyết định kiến trúc mới, khó đảo ngược → viết ADR mới `docs/adr/NNNN-<tên>.md` theo mẫu ADR sẵn có.
