# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Mô tả (Description)

Trang **Phòng thí nghiệm hiệu ứng ảnh** trình diễn 13 bộ lọc hiện đại bằng **CSS3 `filter`**, **`transform`** và bộ lọc **`<svg><filter id="song">`** trên ảnh `images/hoahong.gif`, kết hợp chữ nghệ thuật *"Special For You"* vàng ánh kim bằng `background-clip: text`.

## Cấu trúc thư mục

```text
ex20/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── hoahong.gif
```

## Tính năng & đặc tả giao diện

- Khung trưng bày `.khung-anh` nền tối `#1c2226` bo góc `12px`, chữ *"Special For You"* in nghiêng chuyển sắc vàng ánh kim (`background-clip: text`).
- Thanh điều khiển `.thanh-nut` gồm đủ **13 nút**: `Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`.
- Mặc định chọn `Gray` (`grayscale(1)`); nhấn nút bất kỳ sẽ sáng màu xanh `#0d6efd`, cập nhật `aria-pressed` và áp dụng hiệu ứng mượt qua `transition`.
- Hiệu ứng `Wave` sử dụng `<svg><filter id="song">` (`feTurbulence` + `feDisplacementMap`).
