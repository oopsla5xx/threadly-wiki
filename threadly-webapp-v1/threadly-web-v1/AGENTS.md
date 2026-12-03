<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Tài liệu dự án

Đọc các file này trước khi bắt đầu bất kỳ tác vụ nào và tuân theo chúng. Nếu chúng mâu thuẫn với file này, hãy hỏi trước khi tiếp tục.

- [`docs/intent.md`](docs/intent.md): mục đích và mục tiêu sản phẩm
- [`docs/BRAND.md`](docs/BRAND.md): thương hiệu, giọng văn và nhận diện hình ảnh
- [`docs/TECH_STACK.md`](docs/TECH_STACK.md): công nghệ được duyệt và quy ước
- [`docs/STATUS.md`](docs/STATUS.md): tiến độ hiện tại và công việc còn mở; cập nhật khi công việc làm thay đổi trạng thái dự án

## Sản phẩm

Threadly web là một web application Next.js (App Router). Hiện mới ở mức starter và chưa kết nối với `threadly-api-v1`.

## Stack

- Next.js
- TypeScript
- Tailwind CSS với shadcn/ui
- Zod
- Playwright

## Cấu trúc repo

- `src/app/`: route, layout, style toàn cục và `robots.txt`
- `src/components/`: component dùng chung; `ui/` chứa các component shadcn/ui
- `src/lib/`: tiện ích dùng chung
- `tests/`: test end-to-end bằng Playwright
- `docs/`: tài liệu về sản phẩm, thương hiệu, tech stack và trạng thái

Dùng alias `@/*` khi import từ `src/`.

## Lệnh phát triển

- Cài đặt: `pnpm install --frozen-lockfile`
- Development server: `pnpm dev`
- Kiểm tra kiểu: `pnpm exec tsc --noEmit`
- Lint: `pnpm lint`
- Test end-to-end: `pnpm test:e2e`
- Build production: `pnpm build`
- Thêm component shadcn/ui: `pnpm exec shadcn add <component>`

## Kiến trúc

- Giữ route handler và server action mỏng.
- Validate mọi input bên ngoài bằng Zod.
- Thực hiện phân quyền ở phía server.
- Mặc định dùng Server Components; chỉ thêm `"use client"` khi cần.
- Tái sử dụng component có sẵn trước khi thêm một lớp trừu tượng component mới.
- Giữ nguyên cấu trúc response API hiện tại trừ khi thay đổi được duyệt.

## Giao diện

- Có đủ các trạng thái loading, empty, success, disabled và error.
- Giữ khả năng thao tác bằng bàn phím.
- Theo các mẫu bố cục responsive hiện có.
- Không đưa vào thư viện component mới.

## Kiểm thử

- Thêm test cho hành vi công khai bị thay đổi.
- Bao gồm các trường hợp lỗi phân quyền và lỗi validation.
- Dùng lại fixture và test helper có sẵn.
- Không làm yếu assertion để test đang fail trở thành pass.

## Hoàn tất

Báo cáo:

- Hành vi người dùng nhìn thấy
- Các file đã sửa
- Các lệnh đã chạy
- Kết quả test
- Trạng thái tiêu chí nghiệm thu
- Hạn chế đã biết
- Rủi ro còn lại
