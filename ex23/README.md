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
    └── 6-phong-nha.jpg
```

## Tính năng & đặc tả giao diện

- Lưới 3 cột × 2 hàng, mỗi ô ảnh `.o-anh` bo góc `12px`, đổ bóng mềm và cắt tràn `overflow: hidden`.
- Ảnh cao `180px` (`object-fit: cover`), khai báo đầy đủ `width`/`height` và `decoding="async"`; khi rê chuột kích hoạt `.o-anh:hover img { transform: scale(1.12); }`.
- Lớp phủ `.lop-phu` dùng `position: absolute` + `linear-gradient` từ trong suốt sang tối giúp tên địa danh nổi bật, dễ đọc.
- Responsive 2 cột (`<= 820px`) và 1 cột (`<= 540px`).
