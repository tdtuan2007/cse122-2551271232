# Bài 11: Thư viện ảnh danh thắng Việt Nam (figure / figcaption)

## Mô tả (Description)

Trang **Thư viện ảnh Việt Nam** trưng bày 6 danh thắng tiêu biểu (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) minh họa cách sử dụng chuẩn thẻ ngữ nghĩa HTML5 `<figure>` và `<figcaption>` kết hợp bố cục CSS Grid 3 cột.

## Cấu trúc thư mục

```text
ex11/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Tính năng & đặc tả giao diện

- Sử dụng thẻ HTML5 ngữ nghĩa (`<main>`, `<header>`, `<section>`, `<figure>`, `<figcaption>`) và đặt tên class bằng tiếng Anh (`.gallery`, `.gallery-desc`, `.gallery-grid`).
- Toàn bộ 6 ảnh khai báo đầy đủ thuộc tính `width` và `height` đúng tỉ lệ kết hợp `object-fit: cover` tránh layout shift.
- Quản lý bảng màu bằng biến CSS `:root`, bổ sung hiệu ứng hover (`transform: translateY(-4px)`) mượt mà.
- Responsive linh hoạt: 3 cột trên desktop, 2 cột trên tablet (`<= 820px`) và 1 cột trên mobile (`<= 520px`).

## Cài đặt & Cách chạy (Installation & Usage)

1. Mở trực tiếp tệp `ex11/index.html` trên trình duyệt web.
2. Hoặc chạy bằng tiện ích **Live Server** trong VS Code.

## Công nghệ sử dụng

- HTML5 (Semantic Tags, `figure` / `figcaption`)
- CSS3 (CSS Variables, CSS Grid, Transform/Transition, Media Queries)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
