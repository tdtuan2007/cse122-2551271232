# Bài 06: Bảng danh sách "Các món ngon Hà Nội"

## Mô tả (Description)

Trang giới thiệu bảng danh sách **Các món ngon Hà Nội** với nền kem ấm `#FAF3E0`, tiêu đề và thanh tiêu đề bảng màu cam đất `#E65100`, bố cục 2 cột gồm ảnh minh họa bên trái và bảng 8 món ăn đặc sản có tô màu xen kẽ từng dòng cùng hiệu ứng hover.

## Cấu trúc thư mục

```text
ex06/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── Bat.gif
```

## Tính năng & đặc tả giao diện

- Quản lý toàn bộ bảng màu thông qua biến CSS trong `:root`.
- Bảng chuẩn HTML5 (`<table>`, `<thead>`, `<tbody>`), phân biệt màu hàng chẵn/lẻ và hiệu ứng `tbody tr:hover`.
- Ảnh `Bat.gif` khai báo đầy đủ `width="168" height="163"` tránh nhảy bố cục khi tải trang.
- Responsive chuyển về 1 cột trên màn hình nhỏ (`<= 640px`).

## Cài đặt & Cách chạy (Installation & Usage)

1. Mở trực tiếp tệp `ex06/index.html` bằng trình duyệt web.
2. Hoặc chạy bằng tiện ích **Live Server** trong VS Code.

## Công nghệ sử dụng

- HTML5
- CSS3 (CSS Variables, CSS Grid, HTML Table Styling, Media Queries)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
