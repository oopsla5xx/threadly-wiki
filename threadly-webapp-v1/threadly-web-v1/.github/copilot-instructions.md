<!-- This file is scoped to threadly-web-v1. Read the neighboring project docs when changing mobile or API code. -->

# Threadly web instructions

## Read first

Before changing product behavior or UI, read the relevant files in `docs/`:

- `docs/intent.md` for product scope and feature vocabulary
- `docs/BRAND.md` for copy, typography, color, accessibility, and motion rules
- `docs/TECH_STACK.md` for approved dependencies and project conventions
- `docs/STATUS.md` for current implementation status and known blockers
- `docs/ux/` for the Home feed interaction and layout specifications

`AGENTS.md` is also authoritative. In particular, this project uses Next.js 16; read the matching guides under `node_modules/next/dist/docs/` before changing Next.js APIs. Do not remove the generated Next.js agent-rules block from `AGENTS.md`.

## Repository map and architecture

This workspace contains three separately managed projects:

- `threadly-web-v1/`: Next.js 16 App Router web client
- `threadly-app-v1/`: Expo SDK 57 / React Native mobile client
- `../threadly-api-v1/`: Go/Gin API with PostgreSQL, Redis, sqlc, and Wire

The web app is currently a starter: it has a home placeholder, shared UI foundations, Storybook stories, and Playwright coverage, but it is not connected to the API yet. The intended product areas are Home, New thread, Message, Activity, and Profile; keep their names and flows aligned with the mobile app.

For web changes, keep the boundaries clear:

- `src/app/` owns routes, layouts, metadata, global styles, and route handlers.
- `src/components/` contains reusable UI; `src/components/ui/` contains shadcn/Base UI primitives.
- `src/lib/` contains shared utilities and, when integration begins, typed API clients and schemas.
- `tests/` contains Playwright end-to-end tests.
- Use the `@/*` alias for imports from `src/`.

Prefer Server Components. Add `"use client"` only for interaction, client state, browser APIs, or client-only libraries. Keep route handlers and server actions thin; put reusable logic in `src/lib/` or feature modules. Do not call the API directly from presentational components. Validate external input and API responses with Zod, and perform authorization checks on the server.

The API request path is `routes -> handler -> service -> repository -> sqlc-generated database code`. API interfaces are declared next to the consumer and bound in `internal/app/wire.go`. Never hand-edit `../threadly-api-v1/internal/infrastructure/database/sqlc/` or `wire_gen.go`; regenerate them with the documented commands. The web client should preserve the API response shape unless an API change is intentional and coordinated.

## Web commands

Run these from `threadly-web-v1/` with Node.js 22+ and pnpm 11.21:

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm exec tsc --noEmit
pnpm test:e2e
pnpm exec playwright test tests/app.spec.ts
pnpm exec playwright test tests/app.spec.ts -g "renders the home page"
pnpm build
pnpm start
pnpm storybook
pnpm build-storybook
pnpm exec shadcn add <component>
pnpm exec playwright install chromium
```

Playwright starts the development server on `127.0.0.1:3100`, not the default port. Tests use Chromium and live in `tests/`. There is no `typecheck` or unit-test script; use `pnpm exec tsc --noEmit` and invoke Vitest directly (`pnpm exec vitest run [path-or-pattern]`) if adding or running the configured Vitest tests.

## Mobile and API commands

When working in a neighboring project, run commands from that project directory:

```sh
# threadly-app-v1 (Yarn 1)
yarn install --frozen-lockfile
yarn start
yarn lint
yarn typecheck
yarn format:check
yarn test
yarn test path/to/file.test.ts
yarn storybook
```

```sh
# ../threadly-api-v1 (Go 1.27.4)
cp .env.example .env
make db-up
make redis-up
make migrate-up
go run ./cmd/api
go test ./...
go test ./internal/repository -run TestName
make fmt-check
make sqlc-vet
make wire-check
```

For API schema changes, create and run a migration first, update `database/queries/*.sql`, then run `make sqlc-generate`. For a new dependency-injected feature, update the relevant provider sets and `internal/app/wire.go`, then run `make wire`.

## UI and code conventions

- Use Tailwind CSS 4 through the existing CSS-first setup in `src/app/globals.css`; use semantic tokens such as `bg-background`, `text-muted-foreground`, and `border-border` rather than hard-coded colors.
- Build new primitives on the existing shadcn/Base UI setup and use `cn` plus `class-variance-authority` for variants. Do not add another UI, state, or styling library without approval.
- Use Inter from `next/font` and Lucide React for icons. Keep motion subtle, under 300 ms, and honor `prefers-reduced-motion`.
- Preserve responsive layouts, keyboard operation, semantic HTML, and WCAG AA contrast. Account for loading, empty, success, disabled, and error states in user-facing flows.
- Use sentence case and the product name `Threadly`. Keep navigation terminology consistent with the mobile app.
- Keep components and utilities typed under strict TypeScript. Prefer explicit props and narrow type guards over casts.
- Do not create demo/example files in production source unless they are requested or are an intentional Storybook story.
- Do not update dependencies as a side effect of feature work; use the existing lockfile and package-manager version.

## Generated and environment-sensitive files

Do not commit secrets. Use `.env.local` for web secrets and configure Expo environment values through EAS; `NEXT_PUBLIC_*` values are embedded at build time. The current `src/app/robots.txt` still contains a placeholder sitemap URL and must be replaced before deployment.

The mobile app uses `APP_VARIANT` (`development`, `staging`, or `production`) and Expo Router routes under `threadly-app-v1/src/app/`; feature-specific screens belong under `src/features/`. Do not hand-edit generated native folders when Continuous Native Generation applies.