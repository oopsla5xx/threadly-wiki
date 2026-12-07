---
description: 'Tiêu chuẩn và hướng dẫn phát triển Next.js + Tailwind'
applyTo: 'threadly-webapp-v1/threadly-web-v1/**/*.tsx, threadly-webapp-v1/threadly-web-v1/**/*.ts, threadly-webapp-v1/threadly-web-v1/**/*.jsx, threadly-webapp-v1/threadly-web-v1/**/*.js, threadly-webapp-v1/threadly-web-v1/**/*.css'
---

# Hướng dẫn phát triển Next.js + Tailwind

Hướng dẫn xây dựng ứng dụng Next.js chất lượng cao với Tailwind CSS và TypeScript.

## Bối cảnh dự án

- Theo đúng phiên bản Next.js, React và Tailwind đã cài trong `package.json` và lockfile; không nâng cấp dependency như một tác dụng phụ của tính năng hay bản sửa lỗi.
- Dùng cấu hình router và build hiện có của dự án. Hướng dẫn bên dưới nhắm tới App Router.
- TypeScript để đảm bảo an toàn kiểu
- Tailwind CSS cho styling

### Hành vi theo phiên bản
- Với Next.js 15+, xử lý các request API như `cookies`, `headers`, `draftMode`, `params` của route và `searchParams` của page theo kiểu bất đồng bộ. Next.js 16 loại bỏ lớp tương thích đồng bộ tạm thời của chúng.
- Với Next.js 15+, không giả định `fetch` hay Route Handler `GET` được cache mặc định. Chọn chiến lược caching và revalidation có chủ đích cho phiên bản đã cài, và kiểm tra độ mới của dữ liệu sau khi mutation.
- Next.js 16 mặc định dùng Turbopack cho development và build. Kiểm tra cấu hình Webpack tùy chỉnh trước khi đổi script build; giữ lại bản build Webpack tường minh nếu dự án cần.
- Với Tailwind v4, dùng cách thiết lập CSS-first (`@import "tailwindcss"` và các biến theme) cùng tích hợp Vite hoặc PostCSS phù hợp. Giữ nguyên cấu hình và yêu cầu hỗ trợ trình duyệt của dự án v3 trừ khi được yêu cầu migrate.

Tham khảo: [Hướng dẫn nâng cấp Next.js 15](https://nextjs.org/docs/15/app/guides/upgrading/version-15), [Hướng dẫn nâng cấp Next.js 16](https://nextjs.org/docs/app/guides/upgrading/version-16), [Hướng dẫn nâng cấp Tailwind v4](https://tailwindcss.com/docs/upgrade-guide).

## Tiêu chuẩn phát triển

### Kiến trúc
- App Router với server component và client component
- Nhóm route theo tính năng/domain
- Triển khai error boundary đúng cách
- Mặc định dùng React Server Components
- Tận dụng static optimization khi có thể

### TypeScript
- Bật strict mode
- Định nghĩa kiểu rõ ràng
- Xử lý lỗi đúng cách với type guard
- Dùng Zod để validate kiểu lúc runtime

### Styling
- Tailwind CSS với bảng màu nhất quán
- Các mẫu thiết kế responsive
- Hỗ trợ dark mode
- Tuân theo best practice về container query
- Giữ cấu trúc HTML ngữ nghĩa

### Quản lý state
- React Server Components cho state phía server
- React hook cho state phía client
- Có trạng thái loading và error đầy đủ
- Optimistic update khi phù hợp

### Lấy dữ liệu
- Server Components lấy dữ liệu qua typed API client trong `src/lib` (web app không có database riêng)
- React Suspense cho trạng thái loading
- Xử lý lỗi và logic retry đúng cách
- Chiến lược vô hiệu hóa cache

### Bảo mật
- Validate và sanitize input
- Kiểm tra xác thực đúng cách
- Bảo vệ CSRF
- Triển khai rate limiting
- Xử lý API route an toàn

### Hiệu năng
- Tối ưu ảnh bằng next/image
- Tối ưu font bằng next/font
- Prefetch route
- Code splitting đúng cách
- Tối ưu kích thước bundle

## Quy trình triển khai
1. Lên kế hoạch cây component
2. Định nghĩa kiểu và interface
3. Triển khai logic phía server
4. Xây dựng client component
5. Thêm xử lý lỗi đúng cách
6. Triển khai styling responsive
7. Thêm trạng thái loading
8. Viết test
