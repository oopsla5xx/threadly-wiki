# Thương hiệu

> Bản nháp dựa trên hiện trạng triển khai. Chưa có bộ nhận diện thương hiệu chính thức; các mục đánh dấu **(cần xác nhận)** cần chủ sản phẩm quyết định.

## Tên gọi

- Tên sản phẩm: **Threadly** (viết hoa chữ T, một từ). Không viết "ThreadLy" hay "threadly" trong nội dung hiển thị cho người dùng.
- Mẫu tiêu đề trang: `<Trang> · Threadly`. **(cần xác nhận)**

## Giọng văn

- Thân thiện, ngắn gọn và dễ hiểu. Ưu tiên câu ngắn và động từ chủ động.
- Khi báo lỗi, nói rõ chuyện gì đã xảy ra và cần làm gì tiếp; không đổ lỗi cho người dùng.
- Tránh thuật ngữ chuyên môn, dấu chấm than và emoji trong thông báo hệ thống.
- Viết hoa chữ cái đầu câu (sentence case) cho tiêu đề, nút và nhãn.

## Kiểu chữ

- Font: **Inter**, nạp bằng `next/font` trong `src/app/layout.tsx` và khai báo là `--font-sans`.
- Không thêm font khác nếu chưa được duyệt.

## Màu sắc

- Màu là các token ngữ nghĩa của shadcn/ui, định nghĩa trong `src/app/globals.css` (`--background`, `--foreground`, `--primary`, `--muted`, `--destructive`, v.v.) theo `oklch`.
- Bảng màu hiện tại trung tính (đen, trắng, xám). Màu nhấn chưa được quyết định. **(cần xác nhận)**
- Dùng token qua class Tailwind (`bg-background`, `text-muted-foreground`, `border-border`). Không hard-code mã hex trong component.
- Hỗ trợ chế độ sáng và tối qua biến thể `dark` hiện có.
- Đạt độ tương phản WCAG AA (4.5:1 cho văn bản thường).

## Hình dạng và khoảng cách

- Bo góc lấy từ `--radius` và thang giá trị suy ra từ đó. Không đặt bán kính tùy ý.
- Dùng thang khoảng cách của Tailwind; giữ bố cục thoáng, một cột nội dung ở giữa trên màn hình lớn.

## Icon và chuyển động

- Icon: Lucide React, độ dày nét nhất quán, kích thước phù hợp với văn bản đi kèm.
- Chuyển động: Framer Motion, tinh tế và ngắn (dưới 300 ms). Tôn trọng `prefers-reduced-motion`.

## Component

- Xây dựng trên shadcn/ui (`src/components/ui`). Thêm component bằng `pnpm exec shadcn add <component>`.
- Dùng đúng tên điều hướng của app mobile: Home, New thread, Message, Activity, Profile.

## Logo và tài nguyên

- Chưa có logo. Tài nguyên splash và icon của mobile nằm ở `threadly-app-v1/assets`; dùng lại sau khi được duyệt. **(cần xác nhận)**
