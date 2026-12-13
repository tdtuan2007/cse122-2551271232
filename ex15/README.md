# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Mô tả (Description)

Ứng dụng **Máy tính bỏ túi** mô phỏng máy tính cầm tay hoạt động thực tế với thân máy nền `#111827`, màn hình xanh rêu `#022c22` chữ xanh sáng `#4ade80` hiển thị 2 dòng (biểu thức và kết quả) và bàn phím lưới 4 cột × 5 hàng.

## Cấu trúc thư mục

```text
ex15/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Tính năng & đặc tả giao diện

- Lưới phím 4 cột × 5 hàng: phím số (`#25313f`, phím `0` chiếm 2 cột `grid-column: span 2`), phím phép toán (`#0d6efd`), phím `C` đỏ (`#dc2626`), phím `=` xanh lá (`#16a34a`).
- Bộ phân tích biểu thức toán học tự viết trong `js/script.js` (không dùng `eval()`), hỗ trợ cộng/trừ/nhân/chia, phần trăm `%`, ngoặc đơn `( )`, xử lý lỗi chia cho 0 và cú pháp sai an toàn.
- Hỗ trợ nhập bằng cả chuột lẫn bàn phím (`0-9`, `+ - * / % ( )`, `Enter`, `Backspace`, `Escape`).

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex15/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Nhấn các phím trên giao diện hoặc gõ trực tiếp từ bàn phím để tính toán.

## Kiểm thử (Test Cases)

- Phép tính ưu tiên nhân chia: `12 + 8 × 3` → `36`.
- Phép tính có ngoặc và phần trăm: `(10 + 5) ÷ 3` → `5`, `50% × 200` → `100`.
- Chia cho 0 (`10 ÷ 0`) → hiển thị `Lỗi` an toàn, không crash.

## Công nghệ sử dụng

- HTML5
- CSS3 (CSS Variables, CSS Grid, Responsive)
- JavaScript (Safe Recursive-Descent Expression Parser, Event Delegation)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
