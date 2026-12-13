# Bài 14: Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam"

## Mô tả (Description)

Trang chuyên đề giới thiệu **6 kỳ quan thiên nhiên Việt Nam** với banner tiêu đề xanh lá đậm `#2E7D32` chữ vàng `#FFEB3B`, đoạn dẫn nhập màu xanh `#1b5e20` và lưới thẻ 3 cột × 2 hàng được kết xuất động từ mảng đối tượng JavaScript.

## Cấu trúc thư mục

```text
ex14/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Tính năng & đặc tả giao diện

- Dữ liệu 6 kỳ quan được quản lý bằng mảng đối tượng trong `js/script.js` và kết xuất qua `DocumentFragment`.
- Bố cục CSS Grid 3 cột (`repeat(3, 1fr)`), ảnh cao `150px` có `object-fit: cover`, viền dưới `3px solid #2E7D32` và khai báo đủ `width`/`height`.
- Quản lý màu sắc bằng biến CSS `:root`, hỗ trợ responsive 2 cột (`<= 820px`) và 1 cột (`<= 540px`).

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex14/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).

## Kiểm thử (Test Cases)

- Hiển thị đủ 6 thẻ kỳ quan đánh số `1.` đến `6.` trên lưới 3 cột × 2 hàng ở màn hình máy tính.
- Thu nhỏ trình duyệt xuống `<= 820px` (2 cột) và `<= 540px` (1 cột) không vỡ bố cục hay méo ảnh.

## Công nghệ sử dụng

- HTML5
- CSS3 (CSS Variables, CSS Grid, Responsive)
- JavaScript (Array of Objects, DOM Manipulation)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
