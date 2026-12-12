# Trạng thái

Cập nhật khi công việc làm thay đổi trạng thái dự án. Cập nhật lần cuối: 2026-12-12.

## Đang làm

<!-- Task dài cần tách phiên: ghi tiến độ và bước tiếp theo ở đây, xoá khi xong. -->

- Không có.

## API (`threadly-api-v1`)

### Đã xong

- Middleware CORS, recovery, error handler; config theo môi trường; logger có xoay file; Redis client
- Wire DI và repository cho registration challenge
- `GET /api/v1/users/:id`
- `POST /api/v1/registration-challenges`: gửi/gửi lại OTP đăng ký qua email outbox, rate limit theo IP và email ([ADR 0001](../threadly-api-v1/docs/adr/0001-otp-rate-limit.md))

### Tiếp theo

1. Xác thực OTP → `POST /api/v1/registration-tokens`
2. Đăng ký và đăng nhập

## Web (`threadly-webapp-v1/threadly-web-v1`)

Mới ở mức starter: trang chủ giữ chỗ, chưa kết nối với API.

### Đã xong

- Next.js App Router với TypeScript, ESLint, pnpm
- Tailwind CSS 4 và shadcn/ui, có component `Button`; font Inter, token theme cơ bản, `robots.txt`
- Playwright với test cơ bản trong `tests/app.spec.ts`
- Storybook
- Đã cài Zod, Framer Motion, Lucide React

### Tiếp theo

1. Client API có kiểu trong `src/lib` và biến môi trường cho base URL của API
2. Đăng ký bằng OTP qua email và đăng nhập (API đã có endpoint gửi OTP; chưa có endpoint xác thực OTP)
3. App shell với điều hướng: Home, New thread, Message, Activity, Profile
4. Bảng tin Home và trình soạn thread mới
5. Profile, bao gồm tài khoản riêng tư
6. Tin nhắn và hoạt động

### Thiếu sót đã biết

- `package.json` chưa có script `typecheck` hay unit test; kiểm tra kiểu bằng `pnpm exec tsc --noEmit`
- `src/app/robots.txt` đang trỏ tới `https://precedent.dev/sitemap.xml`; cần thay trước khi triển khai
- Quyết định thương hiệu (màu nhấn, logo) còn chờ; xem [brand.md](../threadly-webapp-v1/threadly-web-v1/docs/rules/brand.md)
- Các mục **(cần xác nhận)** trong [project-context.md](./project-context.md) cần chủ sản phẩm xem lại

## App (`threadly-webapp-v1/threadly-app-v1`)

### Đã xong

- Splash screen; bottom tab navigation với các màn Home, New thread, Message, Activity, Profile
- Storybook on-device; component UI: ActivityCell, LikeButton, ProfilePicture, SearchCell, Thread

### Tiếp theo

- Chưa ghi nhận. Cập nhật khi có kế hoạch.

## Rủi ro

- Phần lớn endpoint API cho các tính năng chưa có, nên web và app có thể bị chặn bởi tiến độ backend.
- Next.js 16 và Expo có breaking change so với dữ liệu huấn luyện của AI; luôn đọc tài liệu theo phiên bản.
