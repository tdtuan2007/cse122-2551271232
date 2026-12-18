# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Mô tả (Description)

Trang minh họa kỹ thuật **Dark / Light Theme** bằng biến CSS khai báo trong `:root` (chế độ Sáng) và ghi đè trong `body.toi` (chế độ Tối), kết hợp nút gạt viên thuốc `.cong-gat` (`64px × 32px`) điều khiển bằng JavaScript và hiệu ứng `transition` mượt mà.

## Cấu trúc thư mục

```text
ex22/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── screenshot.png
```

## Ảnh minh họa (Demo)

![Demo Bài 22 - Chuyển đổi giao diện Sáng / Tối](images/screenshot.png)

## Tính năng & đặc tả giao diện

- Khai báo đúng 5 biến màu đặc tả trong `:root` (`--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`) và ghi đè trong `body.toi` (`--nen: #0f172a`, `--chu: #e2e8f0`, `--the: #1e293b`, `--vien: #334155`, `--nhan: #60a5fa`).
- Thanh đầu trang `.thanh-dau` gồm tiêu đề *"Chế độ Tối / Sáng"* và nút gạt `.cong-gat` có `role="switch"` + `aria-checked`.
- Khi nhấn nút gạt, hàm `applyTheme(isDark)` chuyển đổi mượt toàn bộ giao diện qua `transition`, lưu trạng thái vào `localStorage` và cập nhật dòng chú thích bên dưới.

## Minh họa chuyển đổi bằng JavaScript

```js
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('toi');
    syncThemeState();
});
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex22/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Nhấn nút gạt ở góc phải trên cùng (hoặc nhấn `Space` / `Enter` khi focus) để chuyển đổi giữa chế độ Tối và Sáng.

## Kiểm thử (Test Cases)

- Nhấn nút gạt từ chế độ Tối → nền chuyển sang `#ffffff`, chữ `#0f172a`, chấm tròn trượt về trái và dòng trạng thái báo chế độ SÁNG.
- Nhấn lại lần nữa → toàn bộ chuyển mượt về chế độ TỐI (`#0f172a`).

## Công nghệ sử dụng

- HTML5 (Semantic Tags, ARIA `role="switch"`, `defer`)
- CSS3 (CSS Custom Properties `:root` / `body.toi`, `transition`, CSS Grid, Responsive)
- JavaScript (`classList.toggle`, DOM state sync)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
