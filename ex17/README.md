# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Mô tả (Description)

Trang **Đăng ký tài khoản** kiểm tra dữ liệu thời gian thực (real-time) bằng JavaScript cho 4 trường: **Họ và tên**, **Email**, **Mật khẩu** và **Xác nhận mật khẩu**, kèm phản hồi trực quan theo đúng trạng thái `.loi` / `.ok`.

## Cấu trúc thư mục

```text
ex17/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Tính năng & đặc tả giao diện

- Nền trang cam kem `#fff7ed`, khung biểu mẫu `.the-dk` rộng `560px` viền `#fed7aa` bo góc `12px`, tiêu đề và nút **Đăng ký** màu cam nâu `#c2410c`.
- Trạng thái lỗi (`input.loi` + `.tb.loi`): viền `2px solid #dc2626`, nền `#fef2f2`, thông báo `✗ [Lý do lỗi cụ thể]`.
- Trạng thái hợp lệ (`input.ok` + `.tb.ok`): viền `2px solid #16a34a`, nền `#ffffff`, thông báo `✓ Hợp lệ`.
- Kiểm tra ngay khi gõ (`input`) và khi gửi biểu mẫu (`submit` kết hợp `novalidate` và `event.preventDefault()`), tự động kiểm tra lại **Xác nhận mật khẩu** khi thay đổi **Mật khẩu**.

## Minh họa kiểm tra Email bằng RegExp

```js
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex17/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Nhập thử dữ liệu sai và đúng vào 4 ô để xem phản hồi real-time và nhấn **Đăng ký**.

## Kiểm thử (Test Cases)

- Nhập Email `an.nv@` → hiện `✗ Email không hợp lệ (thiếu tên miền)` kèm viền đỏ `#dc2626`.
- Nhập Mật khẩu dưới 6 ký tự → hiện `✗ Mật khẩu phải có ít nhất 6 ký tự`.
- Nhập đủ 4 trường hợp lệ và nhấn **Đăng ký** → tất cả chuyển `✓ Hợp lệ` và hiện thông báo đăng ký thành công.

## Công nghệ sử dụng

- HTML5 (Form, `defer` script loading, ARIA Attributes)
- CSS3 (CSS Variables, Responsive)
- JavaScript (RegExp Validation, Live Input Events)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
