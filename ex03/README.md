# Bài 03: Trang giới thiệu Di sản Vịnh Hạ Long

## Mô tả (Description)

Trang bài viết giới thiệu **Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới** với nền gradient xanh biển (`#7ec8e3` → `#0a5c8a`), thẻ nội dung nền trắng đặc bo góc, đoạn sapo nổi bật, chữ cái đầu kiểu drop-cap báo chí và ảnh minh họa float phải.

## Cấu trúc thư mục

```text
ex03/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── vinh-ha-long.jpg
```

## Tính năng & đặc tả giao diện

- Dải màu gradient nền chuẩn đặc tả (`linear-gradient(180deg, #7ec8e3, #0a5c8a)`).
- Thẻ bài viết nền trắng đặc `#FFFFFF`, sử dụng biến CSS trong `:root`.
- Cấu trúc HTML5 ngữ nghĩa (`<main>`, `<article>`, `<header>`), có `<meta name="description">` hỗ trợ SEO.
- Ảnh `vinh-ha-long.jpg` khai báo đầy đủ `width="1280" height="855"` tránh nhảy bố cục.
- Điều chỉnh kích thước drop-cap (`::first-letter`) phù hợp trên màn hình nhỏ (`<= 640px`).

## Hướng dẫn chạy (Usage)

1. Mở tệp `ex03/index.html` trên trình duyệt web bất kỳ.
2. Hoặc sử dụng **Live Server** trong VS Code để xem và kiểm thử responsive.

## Công nghệ sử dụng

- HTML5
- CSS3 (CSS Variables, Linear Gradient, Drop-cap `::first-letter`, Responsive Design)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
