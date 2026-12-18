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
└── js/
    └── script.js
```

## Tính năng & đặc tả giao diện

- Khai báo đúng 5 biến màu đặc tả trong `:root` (`--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`) và ghi đè trong `body.toi` (`--nen: #0f172a`, `--chu: #e2e8f0`, `--the: #1e293b`, `--vien: #334155`, `--nhan: #60a5fa`).
- Thanh đầu trang `.thanh-dau` gồm tiêu đề *"Chế độ Tối / Sáng"* và nút gạt `.cong-gat` có `role="switch"` + `aria-checked`.
- Khi nhấn nút gạt, `document.body.classList.toggle('toi')` chuyển đổi mượt toàn bộ giao diện và cập nhật dòng trạng thái bên dưới.
