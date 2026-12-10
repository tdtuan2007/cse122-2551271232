# Bài 10: Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)

## Mô tả (Description)

Trang **Biểu mẫu liên hệ khách hàng** chuẩn HTML5 với header màu xanh cổ vịt `#0f766e`, bố cục lưới 2 cột cho các trường nhập liệu, nút gửi và nhập lại rõ ràng, hỗ trợ kiểm tra hợp lệ dữ liệu bằng JavaScript phía trình khách.

## Cấu trúc thư mục

```text
ex10/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── main.js
```

## Tính năng & đặc tả giao diện

- Đặt tên class CSS bằng tiếng Anh nhất quán (`.contact-card`, `.contact-form`, `.form-row`, `.form-group`, `.btn-submit`, `.btn-reset`).
- Quản lý toàn bộ bảng màu bằng biến CSS `:root` dễ bảo trì.
- Bổ sung thuộc tính ARIA (`aria-required`, `aria-describedby`, `aria-invalid`, `role="alert"`, `aria-live="polite"`) tăng khả năng truy cập.
- Tích hợp `js/main.js` (tải với thuộc tính `defer`) để kiểm tra họ tên, định dạng email, số điện thoại, nội dung và hiển thị thông báo gửi thành công.
- Responsive chuyển sang bố cục 1 cột trên màn hình nhỏ (`<= 600px`).

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex10/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Điền thông tin vào biểu mẫu và nhấn **Gửi liên hệ** để kiểm thử validation và thông báo trạng thái.

## Công nghệ sử dụng

- HTML5 (Form Controls, Accessibility ARIA)
- CSS3 (CSS Variables, CSS Grid, Flexbox, Media Queries)
- JavaScript (Client-side Form Validation)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
