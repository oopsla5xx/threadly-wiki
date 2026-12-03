---
description: "Best practice xây dựng ứng dụng Next.js (App Router) với caching hiện đại, công cụ và ranh giới server/client (theo Next.js 16.1.1)."
applyTo: "**/*.tsx, **/*.ts, **/*.jsx, **/*.js, **/*.css"
---

# Best practice Next.js dành cho LLM (2026)

_Cập nhật lần cuối: tháng 1/2026 (theo Next.js 16.1.1)_

Tài liệu này tóm tắt các best practice mới nhất và đáng tin cậy để xây dựng, tổ chức và duy trì ứng dụng Next.js. Tài liệu dành cho LLM và developer nhằm đảm bảo chất lượng code, khả năng bảo trì và khả năng mở rộng.

---

## 1. Cấu trúc và tổ chức dự án

- **Dùng thư mục `app/`** (App Router) cho mọi dự án mới. Ưu tiên nó hơn thư mục `pages/` cũ.
- **Thư mục cấp cao nhất:**
  - `app/` — Routing, layout, page và route handler
  - `public/` — Tài nguyên tĩnh (ảnh, font, v.v.)
  - `lib/` — Tiện ích dùng chung, API client và logic
  - `components/` — Component UI dùng lại được
  - `contexts/` — React context provider
  - `styles/` — Stylesheet toàn cục và theo module
  - `hooks/` — React hook tùy chỉnh
  - `types/` — Định nghĩa kiểu TypeScript
- **Colocation:** Đặt file (component, style, test) gần nơi chúng được dùng, nhưng tránh cấu trúc lồng quá sâu.
- **Route Group:** Dùng dấu ngoặc đơn (ví dụ `(admin)`) để nhóm route mà không ảnh hưởng đường dẫn URL.
- **Private Folder:** Thêm tiền tố `_` (ví dụ `_internal`) để loại khỏi routing và báo hiệu chi tiết triển khai nội bộ.
- **Feature Folder:** Với ứng dụng lớn, nhóm theo tính năng (ví dụ `app/dashboard/`, `app/auth/`).
- **Dùng `src/`** (tùy chọn): Đặt toàn bộ mã nguồn trong `src/` để tách khỏi các file cấu hình.

## 2. Best practice App Router của Next.js 16+

### 2.1. Tích hợp Server Component và Client Component (App Router)

**Không bao giờ dùng `next/dynamic` với `{ ssr: false }` bên trong Server Component.** Cách này không được hỗ trợ và sẽ gây lỗi build/runtime.

**Cách làm đúng:**

- Nếu cần dùng Client Component (ví dụ component dùng hook, browser API hoặc thư viện chỉ chạy ở client) bên trong Server Component, bạn phải:
  1. Chuyển toàn bộ logic/UI chỉ chạy ở client vào một Client Component riêng (có `'use client'` ở đầu file).
  2. Import và dùng Client Component đó trực tiếp trong Server Component (không cần `next/dynamic`).
  3. Nếu cần ghép nhiều phần tử chỉ chạy ở client (ví dụ navbar kèm dropdown hồ sơ), tạo một Client Component duy nhất chứa tất cả.

**Ví dụ:**

```tsx
// Server Component
import DashboardNavbar from "@/components/DashboardNavbar";

export default async function DashboardPage() {
  // ...logic phía server...
  return (
    <>
      <DashboardNavbar /> {/* Đây là một Client Component */}
      {/* ...phần còn lại của trang render ở server... */}
    </>
  );
}
```

**Lý do:**

- Server Component không thể dùng tính năng chỉ có ở client hay dynamic import đã tắt SSR.
- Client Component có thể được render bên trong Server Component, nhưng ngược lại thì không.

**Tóm lại:**
Luôn chuyển UI chỉ chạy ở client vào một Client Component và import trực tiếp vào Server Component. Không bao giờ dùng `next/dynamic` với `{ ssr: false }` trong Server Component.

### 2.2. Request API bất đồng bộ của Next.js 16+ (App Router)

- **Giả định dữ liệu gắn với request là bất đồng bộ trong Server Component và Route Handler.** Trong Next.js 16, các API như `cookies()`, `headers()` và `draftMode()` là async trong App Router.
- **Cẩn thận với props của route:** `params` / `searchParams` có thể là Promise trong Server Component. Ưu tiên `await` chúng thay vì coi như object thông thường.
- **Tránh vô tình chuyển sang dynamic rendering:** Truy cập dữ liệu request (cookies/headers/searchParams) khiến route chuyển sang hành vi dynamic. Hãy đọc chúng có chủ đích và tách phần dynamic sau ranh giới `Suspense` khi phù hợp.

---

## 3. Best practice về component

- **Loại component:**
  - **Server Component** (mặc định): Cho việc lấy dữ liệu, logic nặng và UI không tương tác.
  - **Client Component:** Thêm `'use client'` ở đầu file. Dùng cho tương tác, state hoặc browser API.
- **Khi nào nên tạo component:**
  - Khi một mẫu UI được dùng lại nhiều hơn một lần.
  - Khi một phần của trang phức tạp hoặc độc lập.
  - Khi nó giúp code dễ đọc hoặc dễ test hơn.
- **Quy ước đặt tên:**
  - Dùng `PascalCase` cho file component và export (ví dụ `UserCard.tsx`).
  - Dùng `camelCase` cho hook (ví dụ `useUser.ts`).
  - Dùng `snake_case` hoặc `kebab-case` cho tài nguyên tĩnh (ví dụ `logo_dark.svg`).
  - Đặt tên context provider là `XyzProvider` (ví dụ `ThemeProvider`).
- **Đặt tên file:**
  - Tên component khớp với tên file.
  - Với file chỉ có một export, dùng default export cho component.
  - Với nhiều component liên quan, dùng file barrel `index.ts`.
- **Vị trí component:**
  - Đặt component dùng chung trong `components/`.
  - Đặt component riêng của route bên trong thư mục route tương ứng.
- **Props:**
  - Dùng interface TypeScript cho props.
  - Ưu tiên kiểu prop tường minh và giá trị mặc định.
- **Kiểm thử:**
  - Đặt test cùng chỗ với component (ví dụ `UserCard.test.tsx`).

## 4. Quy ước đặt tên (chung)

- **Thư mục:** `kebab-case` (ví dụ `user-profile/`)
- **File:** `PascalCase` cho component, `camelCase` cho tiện ích/hook, `kebab-case` cho tài nguyên tĩnh
- **Biến/Hàm:** `camelCase`
- **Type/Interface:** `PascalCase`
- **Hằng số:** `UPPER_SNAKE_CASE`

## 5. API Route (Route Handler)

- **Ưu tiên API Route hơn Edge Function** trừ khi cần độ trễ cực thấp hoặc phân tán theo địa lý.
- **Vị trí:** Đặt API route trong `app/api/` (ví dụ `app/api/users/route.ts`).
- **HTTP method:** Export các hàm async đặt tên theo HTTP verb (`GET`, `POST`, v.v.).
- **Request/Response:** Dùng Web API `Request` và `Response`. Dùng `NextRequest`/`NextResponse` cho các tính năng nâng cao.
- **Dynamic segment:** Dùng `[param]` cho API route động (ví dụ `app/api/users/[id]/route.ts`).
- **Validation:** Luôn validate và sanitize input. Dùng các thư viện như `zod` hoặc `yup`.
- **Xử lý lỗi:** Trả về HTTP status code và thông báo lỗi phù hợp.
- **Xác thực:** Bảo vệ các route nhạy cảm bằng middleware hoặc kiểm tra session phía server.

### Lưu ý khi dùng Route Handler (hiệu năng)

- **Không gọi Route Handler của chính mình từ Server Component** (ví dụ `fetch('/api/...')`) chỉ để tái dùng logic. Hãy tách logic dùng chung vào các module (ví dụ `lib/`) và gọi trực tiếp để tránh thêm một lượt đi qua server.

## 6. Best practice chung

- **TypeScript:** Dùng TypeScript cho toàn bộ code. Bật chế độ `strict` trong `tsconfig.json`.
- **ESLint & Prettier:** Thực thi code style và linting. Dùng cấu hình ESLint chính thức của Next.js. Trong Next.js 16, ưu tiên chạy ESLint qua ESLint CLI (không dùng `next lint`).
- **Biến môi trường:** Lưu secret trong `.env.local`. Không bao giờ commit secret lên version control.
  - Trong Next.js 16, `serverRuntimeConfig` / `publicRuntimeConfig` đã bị loại bỏ. Hãy dùng biến môi trường thay thế.
  - Các biến `NEXT_PUBLIC_` được **inline lúc build** (đổi chúng sau khi build sẽ không ảnh hưởng bản đã deploy).
  - Nếu thật sự cần đánh giá env lúc runtime trong ngữ cảnh dynamic, làm theo hướng dẫn của Next.js (ví dụ gọi `connection()` trước khi đọc `process.env`).
- **Kiểm thử:** Dùng Jest, React Testing Library hoặc Playwright. Viết test cho mọi logic và component quan trọng.
- **Accessibility:** Dùng HTML ngữ nghĩa và thuộc tính ARIA. Kiểm tra bằng trình đọc màn hình.
- **Hiệu năng:**
  - Dùng tối ưu hóa Image và Font có sẵn.
  - Ưu tiên **Cache Components** (`cacheComponents` + `use cache`) hơn các mẫu caching cũ.
  - Dùng Suspense và trạng thái loading cho dữ liệu bất đồng bộ.
  - Tránh client bundle lớn; giữ phần lớn logic trong Server Component.
- **Bảo mật:**
  - Sanitize mọi input của người dùng.
  - Dùng HTTPS ở production.
  - Thiết lập HTTP header bảo mật.
  - Ưu tiên phân quyền phía server cho Server Action và Route Handler; không bao giờ tin input từ client.
- **Tài liệu:**
  - Viết README và comment code rõ ràng.
  - Ghi tài liệu cho API và component công khai.

## 7. Caching & Revalidation (Cache Components của Next.js 16)

- **Ưu tiên Cache Components cho memoization/caching** trong App Router.
  - Bật trong `next.config.*` bằng `cacheComponents: true`.
  - Dùng **directive `use cache`** để đưa component/hàm vào cache.
- **Dùng cache tagging và thời gian sống có chủ đích:**
  - Dùng `cacheTag(...)` để gắn kết quả cache với các tag.
  - Dùng `cacheLife(...)` để điều khiển thời gian sống của cache (preset hoặc profile đã cấu hình).
- **Hướng dẫn revalidation:**
  - Ưu tiên `revalidateTag(tag, 'max')` (stale-while-revalidate) cho hầu hết trường hợp.
  - Dạng một đối số `revalidateTag(tag)` là legacy/deprecated.
  - Dùng `updateTag(...)` bên trong **Server Action** khi cần "read-your-writes" / nhất quán tức thì.
- **Tránh `unstable_cache`** cho code mới; coi nó là legacy và chuyển dần sang Cache Components.

## 8. Cập nhật công cụ (Next.js 16)

- **Turbopack là bundler mặc định khi development.** Cấu hình qua trường `turbopack` cấp cao nhất trong `next.config.*` (không dùng `experimental.turbo` đã bị loại bỏ).
- **Typed routes đã ổn định** qua `typedRoutes` (yêu cầu TypeScript).

## 9. Tránh tạo file ví dụ không cần thiết

Không tạo file ví dụ/demo (như ModalExample.tsx) trong codebase chính trừ khi người dùng yêu cầu rõ ràng một ví dụ trực tiếp, một Storybook story hoặc một component tài liệu. Mặc định giữ repo gọn gàng và tập trung vào production.

## 10. Luôn dùng tài liệu và hướng dẫn mới nhất

- Với mọi yêu cầu liên quan đến Next.js, hãy bắt đầu bằng việc tìm tài liệu, hướng dẫn và ví dụ Next.js mới nhất.
- Dùng các công cụ sau để lấy và tìm tài liệu nếu có:
  - `resolve_library_id` để xác định tên package/thư viện trong tài liệu.
  - `get_library_docs` để lấy tài liệu cập nhật.
