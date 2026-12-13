# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Mô tả (Description)

Ứng dụng web mô phỏng **tờ lịch bloc truyền thống** kết hợp biểu mẫu tra cứu Ngày – Tháng – Năm. Khi người dùng nhập ngày bất kỳ và nhấn **In lịch**, ứng dụng dùng JavaScript tính chính xác thứ trong tuần (`Intl.DateTimeFormat('vi-VN')`), kiểm tra ngày hợp lệ (kể cả năm nhuận) và hiển thị lời chào tự động theo giờ hệ thống.

## Cấu trúc thư mục

```text
ex12/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── Nen.gif
```

## Tính năng & đặc tả giao diện

- Nền lặp ảnh `images/Nen.gif`, khung chính rộng `420px` nền `rgba(255, 255, 255, 0.94)` bo góc có bóng đổ.
- Tờ lịch bloc 4 dòng căn giữa: Năm (`#C62828`), Tháng (`#1565C0`), Ngày cỡ lớn `52px` (`#C62828`), Thứ (`#1565C0`).
- Lời chào tự động theo giờ máy tính (`Chào buổi sáng!`, `Chào buổi chiều!`, `Chào buổi tối!`).
- Biểu mẫu nhập Ngày – Tháng – Năm viền xanh `#1565C0`, chặn tải lại trang bằng `event.preventDefault()` và kiểm tra ngày không tồn tại (ví dụ 30/02).

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex12/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Nhập Ngày, Tháng, Năm bất kỳ rồi nhấn **In lịch** để xem kết quả cập nhật ngay lập tức.

## Kiểm thử (Test Cases)

- Nhập `24/12/2026` → hiển thị **Thứ Năm**, không tải lại trang.
- Nhập ngày năm nhuận `29/02/2024` → hiển thị hợp lệ (**Thứ Năm**).
- Nhập ngày không tồn tại `30/02/2026` → hiển thị thông báo lỗi rõ ràng.

## Công nghệ sử dụng

- HTML5
- CSS3 (CSS Variables, Flexbox, Responsive)
- JavaScript (`Date`, `Intl.DateTimeFormat`, Form Event Handling)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
