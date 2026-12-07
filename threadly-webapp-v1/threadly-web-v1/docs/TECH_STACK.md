# Tech Stack

Phiên bản lấy từ `package.json`. Cập nhật file này khi thay đổi dependency.

## Runtime và công cụ

| Hạng mục        | Lựa chọn                        | Ghi chú                                                |
| --------------- | ------------------------------- | ------------------------------------------------------ |
| Framework       | Next.js 16 (App Router)         | Đọc `node_modules/next/dist/docs/` trước khi viết code |
| Thư viện UI     | React 19                        |                                                        |
| Ngôn ngữ        | TypeScript 5                    | Path alias `@/*` → `src/*`                             |
| Package manager | pnpm 11                         | Node.js 22 trở lên                                     |
| Lint            | ESLint 9 + `eslint-config-next` | `pnpm lint`                                            |
| Test E2E        | Playwright (Chromium)           | `pnpm test:e2e`; dev server ở `127.0.0.1:3100`         |

## UI

- Tailwind CSS 4 với `tw-animate-css`; cấu hình trong `src/app/globals.css`.
- shadcn/ui trên Base UI (`@base-ui/react`), `class-variance-authority` và hàm `cn` trong `src/lib/utils.ts`.
- Lucide React cho icon; Framer Motion cho animation.
- Font qua `next/font` (Inter).

## Dữ liệu và validation

- Zod 4 để validate input bên ngoài và response từ API.
- Mọi dữ liệu đến từ `threadly-api-v1` (Go, Gin, PostgreSQL, Redis). Web app không có database riêng và hiện chưa kết nối với API.

## Quy ước

- Ưu tiên Server Components; chỉ thêm `"use client"` khi cần tương tác.
- Giữ route handler và server action mỏng; chia sẻ logic qua các module dùng lại được.
- Không gọi API trực tiếp từ component; đi qua một client có kiểu dữ liệu trong `src/lib`.
- Không thêm thư viện UI, state hay styling khác nếu chưa được duyệt.

## Lệnh

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm exec tsc --noEmit
pnpm test:e2e
pnpm build
pnpm exec shadcn add <component>
```

## Dự án liên quan

- `threadly-app-v1`: app mobile Expo / React Native (Yarn 1).
- `threadly-api-v1`: backend Go; xem `README.md` và `docs/rules/` của dự án này.
