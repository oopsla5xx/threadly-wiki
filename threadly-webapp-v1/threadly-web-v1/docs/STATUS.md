# Trạng thái

Cập nhật file này khi công việc làm thay đổi trạng thái dự án. Cập nhật lần cuối: 2026-12-02.

## Tóm tắt

Web app mới ở mức starter. Hiện chỉ có trang chủ giữ chỗ và chưa kết nối với `threadly-api-v1`.

## Đã xong

- Dự án Next.js App Router với TypeScript, ESLint và pnpm
- Đã cấu hình Tailwind CSS 4 và shadcn/ui, có component `Button`
- Font Inter, token theme cơ bản và `robots.txt`
- Đã cấu hình Playwright với test cơ bản trong `tests/app.spec.ts`
- Đã cấu hình Storybook và story ma trận cho Button theo thiết kế Figma
- Đã cài Zod, Framer Motion và Lucide React
- Đã hoàn tất tài liệu UX/Figma cho Home feed desktop trong `docs/ux/`
- Đã dựng prototype Home feed desktop với light/dark mode và dữ liệu mẫu

## Đang làm

- Tài liệu dự án (`docs/`) và chỉ dẫn cho agent (`AGENTS.md`)

## Tiếp theo

1. Client API có kiểu dữ liệu trong `src/lib` và cấu hình biến môi trường cho base URL của API
2. Đăng ký bằng OTP qua email và đăng nhập (API đã có repository cho registration challenge; endpoint chưa được mở)
3. App shell với điều hướng: Home, New thread, Message, Activity, Profile
4. Bảng tin Home và trình soạn thread mới
5. Profile, bao gồm tài khoản riêng tư
6. Tin nhắn và hoạt động

## Thiếu sót đã biết

- `package.json` chưa có script `typecheck` hay unit test; kiểm tra kiểu bằng `pnpm exec tsc --noEmit`
- `src/app/robots.txt` đang trỏ tới `https://precedent.dev/sitemap.xml`; cần thay trước khi triển khai
- Các quyết định thương hiệu (màu nhấn, logo) còn chờ; xem [BRAND.md](./BRAND.md)
- Các mục **(cần xác nhận)** trong [intent.md](./intent.md) cần chủ sản phẩm xem lại

## Rủi ro

- Phần lớn endpoint API cho các tính năng chưa tồn tại, nên việc phía web có thể bị chặn bởi tiến độ backend.
- Next.js 16 có breaking change so với các phiên bản cũ; luôn kiểm tra tài liệu đi kèm.
