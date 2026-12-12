<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Đọc thêm khi cần (L2)

| File | Đọc khi |
|---|---|
| [`docs/rules/tech-stack.md`](docs/rules/tech-stack.md) | Thêm/đổi dependency, cần biết công cụ và phiên bản |
| [`docs/rules/brand.md`](docs/rules/brand.md) | Viết copy hiển thị, chọn màu, font, icon, motion |
| [`docs/rules/nextjs.md`](docs/rules/nextjs.md) | Viết route, Server/Client Component, route handler, caching |
| [`docs/rules/nextjs-tailwind.md`](docs/rules/nextjs-tailwind.md) | Styling, state, lấy dữ liệu, bảo mật phía web |

Ngữ cảnh sản phẩm và trạng thái: [`memory/project-context.md`](../../memory/project-context.md), [`memory/status.md`](../../memory/status.md).

## Cấu trúc

- `src/app/`: route, layout, style toàn cục, `robots.txt`
- `src/components/`: component dùng chung; `ui/` chứa primitive shadcn/Base UI
- `src/lib/`: tiện ích dùng chung, client API có kiểu và schema khi tích hợp
- `tests/`: test E2E Playwright

Import từ `src/` bằng alias `@/*`.

## Lệnh

Node.js 22+, pnpm 11. Chạy trong thư mục này.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm exec tsc --noEmit
pnpm test:e2e
pnpm build
pnpm storybook
pnpm exec shadcn add <component>
```

Không có script `typecheck` hay unit test; kiểm tra kiểu bằng `pnpm exec tsc --noEmit`. Playwright tự chạy dev server ở `127.0.0.1:3100`. Chạy lint, tsc và test E2E trước khi báo xong.

## Rule luôn áp dụng

- Mặc định Server Components; chỉ thêm `"use client"` khi cần tương tác, state phía client hoặc API trình duyệt.
- Route handler và server action mỏng; logic dùng lại đặt trong `src/lib/`.
- Không gọi API trực tiếp từ component trình bày; đi qua client có kiểu trong `src/lib/`. Validate input bên ngoài và response API bằng Zod. Phân quyền ở server.
- Giữ nguyên shape response API trừ khi thay đổi đã được thống nhất với `threadly-api-v1`.
- Dùng token ngữ nghĩa (`bg-background`, `text-muted-foreground`), không hard-code màu. Không thêm thư viện UI, state hay styling mới khi chưa được duyệt.
- UI có đủ trạng thái loading, empty, success, disabled, error; giữ thao tác bàn phím và tương phản WCAG AA.
- Tên điều hướng giống app mobile: Home, New thread, Message, Activity, Profile.
- Không tạo file demo/example trong source production trừ khi được yêu cầu.
- Test: thêm test cho hành vi công khai bị đổi, gồm cả lỗi phân quyền và validation; không làm yếu assertion để test pass.
- Secret web đặt trong `.env.local`; biến `NEXT_PUBLIC_*` bị nhúng lúc build.
