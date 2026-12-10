# Bài 04: Trang giới thiệu thành phố Đà Nẵng

## Mô tả (Description)

Trang giới thiệu **Đà Nẵng – Thành phố đáng sống** với tiêu đề 2 dòng in hoa màu xanh dương, ảnh banner giới hạn chiều cao `280px` bo góc kèm hiệu ứng `transform: scale(1.02)` khi di chuột, dải băng tiêu đề phụ nền xanh chữ trắng căn phải và chữ cái đầu drop-cap màu đỏ.

## Cấu trúc thư mục

```text
ex04/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── da-nang.jpg
```

## Tính năng & đặc tả giao diện

- Khai báo `font-family` đồng nhất và biến CSS trong `:root`.
- Sử dụng thuộc tính CSS `transform` kết hợp `transition` trên ảnh banner.
- Nhóm nội dung Cầu Rồng trong thẻ ngữ nghĩa `<section aria-labelledby="cau-rong">`.
- Ảnh banner khai báo đầy đủ `width="1280" height="853"` chống layout shift.
- Responsive trên màn hình nhỏ (`@media (max-width: 640px)`).

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex04/index.html` trên trình duyệt web.
2. Di chuột vào ảnh banner để xem hiệu ứng phóng to nhẹ (`transform`).

## Công nghệ sử dụng

- HTML5
- CSS3 (CSS Variables, Transform/Transition, Drop-cap, Media Queries)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
