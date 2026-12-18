# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Mô tả (Description)

Trang **Thư viện ảnh — Hiệu ứng Hover** hiển thị 6 bức ảnh danh thắng Việt Nam trên lưới 3 cột, mỗi ô ảnh bo góc `12px` có hiệu ứng phóng to mượt (`transform: scale(1.12)`) trong khung cắt tràn `overflow: hidden` và lớp phủ chú thích chuyển sắc ở đáy ảnh.

## Cấu trúc thư mục

```text
ex23/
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
    ├── 6-phong-nha.jpg
    └── screenshot.png
```

## Ảnh minh họa (Demo)

![Demo Bài 23 - Thư viện ảnh nghệ thuật Hover Zoom](images/screenshot.png)

## Tính năng & đặc tả giao diện

- Lưới 3 cột × 2 hàng, mỗi ô ảnh `.o-anh` bo góc `12px`, đổ bóng mềm và cắt tràn `overflow: hidden`.
- Ảnh cao `180px` (`object-fit: cover`), khai báo đầy đủ `width`/`height` và `decoding="async"`; khi rê chuột kích hoạt `.o-anh:hover img { transform: scale(1.12); }`.
- Lớp phủ `.lop-phu` dùng `position: absolute` + `linear-gradient` từ trong suốt sang tối giúp tên địa danh nổi bật, dễ đọc.
- Responsive 2 cột (`<= 820px`) và 1 cột (`<= 540px`), hỗ trợ chế độ tối (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.

## Minh họa CSS Hover Zoom

```css
.o-anh {
    position: relative;
    border-radius: 12px;
    overflow: hidden;
}

.o-anh:hover img {
    transform: scale(1.12);
}
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex23/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Rê chuột lên từng ô ảnh để quan sát hiệu ứng phóng to mượt mà.

## Kiểm thử (Test Cases)

- Rê chuột vào từng ảnh → ảnh phóng to `1.12x` mượt mà, không tràn ra ngoài khung bo góc `12px`.
- Thu nhỏ trình duyệt xuống tablet/mobile → lưới tự động chuyển 2 cột và 1 cột.

## Công nghệ sử dụng

- HTML5 (Semantic Tags: `main`, `header`, `section`, `figure`, `figcaption`)
- CSS3 (CSS Variables, CSS Grid, `transform: scale`, `overflow: hidden`, `linear-gradient`, Responsive)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
