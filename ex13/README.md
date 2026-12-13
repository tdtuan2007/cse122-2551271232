# Bài 13: Đồng hồ số điện tử thời gian thực (`setInterval`)

## Mô tả (Description)

Ứng dụng **Đồng hồ số điện tử** hiển thị thời gian thực theo định dạng `hh:mm:ss` bằng bộ ảnh chữ số `00.gif` → `09.gif` và dấu hai chấm nhấp nháy `haicham.gif` trên nền đen, kết hợp khung lời chào thay đổi tự động theo buổi trong ngày.

## Cấu trúc thư mục

```text
ex13/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif ... 09.gif
    └── haicham.gif
```

## Tính năng & đặc tả giao diện

- Khung đồng hồ nền đen `#000000` bo góc chứa 8 thẻ `<img>` (6 chữ số giờ/phút/giây và 2 dấu hai chấm) khai báo đủ `width="16" height="21"`.
- Tách chữ số hàng chục bằng `Math.floor(n / 10)` và hàng đơn vị bằng `n % 10`.
- Cập nhật ngay khi tải trang và lặp mỗi giây với `setInterval(updateClock, 1000)`.
- Khung lời chào nền trắng bo góc, chữ đỏ `#C62828` hiển thị `Chào buổi sáng` / `Chào buổi chiều` / `Chào buổi tối`.

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex13/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Đồng hồ và lời chào sẽ tự động chạy theo giờ hệ thống.

## Kiểm thử (Test Cases)

- Vừa mở trang hiển thị đúng giờ/phút/giây ngay lập tức, không bị trễ 1 giây.
- Chữ số tự cập nhật liên tục mỗi 1000ms và lời chào khớp khung giờ sáng (`< 12h`), chiều (`12h–17h`), tối (`>= 18h`).

## Công nghệ sử dụng

- HTML5
- CSS3 (CSS Variables, Flexbox, Responsive)
- JavaScript (`Date`, `setInterval`, DOM Image src update)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
