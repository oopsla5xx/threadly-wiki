# Mục đích sản phẩm

> Bản nháp suy ra từ repo (tính năng app mobile, schema API) và các tài liệu công khai về mạng xã hội thiên về văn bản như [Threads](https://en.wikipedia.org/wiki/Threads_(social_network)). Các mục đánh dấu **(cần xác nhận)** là giả định mà chủ sản phẩm cần kiểm tra lại.

## Mục đích

Threadly là nền tảng mạng xã hội cho các cuộc trò chuyện ngắn, thiên về văn bản, được tổ chức theo thread. Web app là phiên bản trên trình duyệt đi kèm app mobile Expo (`threadly-app-v1`) và giao tiếp với backend Go (`threadly-api-v1`).

## Đối tượng người dùng

- Người muốn đăng bài, theo dõi và trả lời trong các cuộc trò chuyện công khai hoặc riêng tư.
- Người dùng mobile muốn đọc và tham gia từ trình duyệt trên máy tính. **(cần xác nhận)**

## Tính năng cốt lõi

App mobile đã định nghĩa các nhóm tính năng sau; web app nên phản chiếu chúng:

- Home: bảng tin các thread
- New thread: soạn và đăng bài
- Message: tin nhắn trực tiếp
- Activity: thông báo và tương tác
- Profile: danh tính người dùng và bài đăng

Hiện API chỉ hỗ trợ phần danh tính: người dùng (`iam_users`, với `is_private` và `status`) và thử thách đăng ký bằng OTP qua email (`iam_registration_challenges`). Các tính năng khác chưa có ở backend.

## Nguyên tắc

- Nội dung là trọng tâm: cuộc trò chuyện chính là giao diện; phần khung giao diện giữ tối giản.
- Nhanh và dễ đọc trên mọi kích thước màn hình.
- Ưu tiên quyền riêng tư: tôn trọng tài khoản `is_private` và không hiển thị dữ liệu mà backend không trả về.
- Nhất quán với app mobile: cùng thuật ngữ, luồng và tên tính năng.

## Ngoài phạm vi

- Web app không có backend riêng; mọi dữ liệu đến từ `threadly-api-v1`.
- Không làm các tính năng mà app mobile và API không có kế hoạch hỗ trợ. **(cần xác nhận)**

## Tiêu chí thành công

- Người dùng mới có thể đăng ký bằng OTP qua email và đăng nhập trên web. **(cần xác nhận)**
- Các nhóm tính năng cốt lõi đạt mức tương đương app mobile, theo thứ tự trong [STATUS.md](./STATUS.md).
