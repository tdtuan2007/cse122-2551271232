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
├── js/
│   └── script.js
└── images/
    └── hoahong.gif
```

## Tính năng & đặc tả giao diện

- Khung trưng bày `.khung-anh` nền tối `#1c2226` bo góc `12px`, chữ *"Special For You"* in nghiêng chuyển sắc vàng ánh kim (`background-clip: text`).
- Nhóm điều khiển `.thanh-nut` (`role="group"`) gồm đủ **13 nút**: `Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`; hỗ trợ điều hướng bằng phím mũi tên trái/phải.
- Tách riêng logic JavaScript sang `js/script.js` (`defer`) với hàm `applyEffect(effectClass, activeBtn)` và thông báo `aria-live="polite"`.
- Hiệu ứng `Wave` sử dụng `<svg><filter id="song">` (`feTurbulence` + `feDisplacementMap`), hỗ trợ `prefers-reduced-motion`.

## Minh họa bộ lọc SVG & chữ ánh kim

```css
.fx-wave {
    filter: url(#song);
}

.metallic-caption {
    background: linear-gradient(180deg, #fff6b7 0%, #f5c542 45%, #b8860b 75%, #ffe680 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex20/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Bấm lần lượt 13 nút hiệu ứng để xem ảnh chuyển đổi mượt mà.

## Kiểm thử (Test Cases)

- Mở trang mặc định nút `Gray` sáng xanh `#0d6efd` và ảnh hiển thị đen trắng.
- Bấm `FlipH` / `FlipV` → ảnh lật ngang / lật dọc mượt mà.
- Bấm `Wave` → ảnh uốn gợn sóng qua SVG `#song`.

## Công nghệ sử dụng

- HTML5 (Inline SVG Filter, ARIA `aria-pressed`)
- CSS3 (`filter`, `transform`, `background-clip: text`, `transition`, CSS Variables)
- JavaScript (Event Delegation)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
