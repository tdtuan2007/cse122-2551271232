# Bài 05: Trang giới thiệu Công ty Hoa tươi Nhân Ái

## Mô tả (Description)

Trang giới thiệu **Công ty Hoa tươi Nhân Ái** sử dụng bố cục 2 cột (ảnh hoa hồng bên trái, nội dung giới thiệu và liên hệ bên phải), tiêu đề màu hồng đậm `#C2185B`, các nhãn mục nền hồng `#FFC0CB` trải rộng toàn khối, danh sách đầu dòng hình vuông/tròn và dòng bản quyền ở cuối.

## Cấu trúc thư mục

```text
ex05/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── Rose.gif
```

## Tính năng & đặc tả giao diện

- Sử dụng đầy đủ thẻ ngữ nghĩa HTML5 (`<main>`, `<header>`, `<section>`, `<footer>`).
- Nền hồng tiêu đề mục (`.nhan-muc`) hiển thị `display: block` phủ toàn bộ chiều rộng cột nội dung.
- Quản lý màu sắc bằng biến CSS trong `:root` và khai báo `font-family` thống nhất.
- Ảnh `Rose.gif` có thuộc tính `width="170" height="219"` giúp tránh layout shift.
- Responsive chuyển sang bố cục 1 cột trên màn hình nhỏ (`<= 600px`).

## Hướng dẫn chạy (Usage)

1. Mở tệp `ex05/index.html` trực tiếp trên trình duyệt web.
2. Hoặc chạy bằng **Live Server** trên VS Code.

## Công nghệ sử dụng

- HTML5
- CSS3 (CSS Variables, CSS Grid, Media Queries)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
