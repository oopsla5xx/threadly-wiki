.DEFAULT_GOAL := help

-include .env
export

GOOSE_DRIVER := postgres
GOOSE_DBSTRING := $(DATABASE_URL)
GOOSE_MIGRATION_DIR := database/migrations

export GOOSE_DRIVER GOOSE_DBSTRING GOOSE_MIGRATION_DIR

.PHONY: help db-up db-down db-status db-logs db-shell db-reset \
        redis-up redis-down redis-logs redis-shell \
        migrate-create migrate-up migrate-down migrate-down-to migrate-status \
        sqlc-generate sqlc-vet wire wire-check fmt fmt-check

help:
	@echo "Database:"
	@echo "  make db-up           Start PostgreSQL"
	@echo "  make db-down         Stop PostgreSQL"
	@echo "  make db-status       Show container status"
	@echo "  make db-logs         Show PostgreSQL logs"
	@echo "  make db-shell         Connect to PostgreSQL"
	@echo "  make db-reset        Drop + recreate the database, then run migrations"
	@echo ""
	@echo "Redis:"
	@echo "  make redis-up        Start Redis"
	@echo "  make redis-down      Stop Redis"
	@echo "  make redis-logs      Show Redis logs"
	@echo "  make redis-shell     Connect to Redis"
	@echo ""
	@echo "Migrations:"
	@echo "  make migrate-create name=<name>"
	@echo "  make migrate-up"
	@echo "  make migrate-down"
	@echo "  make migrate-down-to version=<version>"
	@echo "  make migrate-status"
	@echo ""
	@echo "SQLC:"
	@echo "  make sqlc-generate"
	@echo "  make sqlc-vet"
	@echo ""
	@echo "Wire:"
	@echo "  make wire            Generate internal/app/wire_gen.go"
	@echo "  make wire-check      Report Wire errors without generating"
	@echo ""
	@echo "Format:"
	@echo "  make fmt             Format and group imports (gofmt + goimports)"
	@echo "  make fmt-check       Fail if any file is not formatted"

# Database
db-up:
	docker compose up -d --wait postgres

db-down:
	docker compose stop postgres

db-status:
	docker compose ps

db-logs:
	docker compose logs -f postgres

db-shell:
	docker compose exec postgres psql -U threadly -d threadly

db-reset:
	docker compose exec postgres sh -c 'dropdb --if-exists --force -U "$$POSTGRES_USER" "$$POSTGRES_DB" && createdb -U "$$POSTGRES_USER" "$$POSTGRES_DB"'
	$(MAKE) migrate-up

# Redis
redis-up:
	docker compose up -d --wait redis

redis-down:
	docker compose stop redis

redis-logs:
	docker compose logs -f redis

redis-shell:
	docker compose exec redis redis-cli

# Goose migrations
migrate-create:
	goose create $(name) sql

migrate-up:
	goose up

migrate-down:
	goose down

migrate-down-to:
	goose down-to $(version)

migrate-status:
	goose status

# SQLC
sqlc-generate:
	sqlc generate

sqlc-vet:
	sqlc vet

# Wire (pinned via the tool directive in go.mod)
wire:
	go tool wire gen ./internal/app

wire-check:
	go tool wire check ./internal/app

# Format (generated code is excluded: sqlc and wire own those files)
GO_SOURCES = $(shell find . -name '*.go' -not -path './internal/infrastructure/database/sqlc/*' -not -name 'wire_gen.go')
FORMATTER = go tool goimports -local threadly-api-v1

fmt:
	$(FORMATTER) -w $(GO_SOURCES)

fmt-check:
	@unformatted="$$($(FORMATTER) -l $(GO_SOURCES))" || exit 1; \
	if [ -n "$$unformatted" ]; then echo "Run make fmt. Unformatted files:"; echo "$$unformatted"; exit 1; fi
