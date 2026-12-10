# Bài 09: Trang Hồ sơ cá nhân trực tuyến (CV Online)

## Mô tả (Description)

Trang **CV Online** trình bày hồ sơ cá nhân theo bố cục thẻ 2 cột hiện đại: cột trái nền gradient xanh dương chứa avatar chữ cái, tên, vai trò và danh sách thông tin liên hệ; cột phải hiển thị giới thiệu, thẻ kỹ năng, học vấn và các liên kết cá nhân.

## Cấu trúc thư mục

```text
ex09/
├── README.md
├── index.html
└── css/
    └── style.css
```

## Tính năng & đặc tả giao diện

- Phân cấp heading chuẩn HTML5 (`<h1>` → `<h2>`, không bỏ qua cấp).
- Đặt tên class CSS hoàn toàn bằng tiếng Anh rõ nghĩa (`.cv-card`, `.cv-sidebar`, `.cv-content`, `.skill-list`, `.social-links`).
- Thông tin liên hệ hỗ trợ tương tác trực tiếp (`mailto:`, `tel:`) và biểu tượng có `aria-hidden="true"` thân thiện với trình đọc màn hình.
- Quản lý màu sắc bằng biến CSS `:root` và hỗ trợ responsive (`<= 720px`).

## Cài đặt & Cách chạy (Installation & Usage)

1. Mở trực tiếp tệp `ex09/index.html` trên trình duyệt web.
2. Hoặc chạy bằng tiện ích **Live Server** trong VS Code.

## Công nghệ sử dụng

- HTML5 (Semantic Elements, Accessibility ARIA)
- CSS3 (CSS Variables, CSS Grid, Flexbox, Media Queries)

## Tác giả (Author / Contact)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
