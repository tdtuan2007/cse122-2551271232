# Bài 08: Cổng thông tin chuyên mục "Ai? Cái gì? Ở đâu?"

## Mô tả (Description)

Trang cổng thông tin tổng hợp các chuyên mục **Tình yêu và gia đình**, **Sức khỏe**, **Du lịch**, **Ẩm thực** và **Âm nhạc** với bố cục 2 cột (menu điều hướng bên trái và nội dung bài viết bên phải), liên kết neo cuộn mượt (`scroll-behavior: smooth`) và nút "Về đầu trang".

## Cấu trúc thư mục

```text
ex08/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── Am_thuc.jpg
    ├── Nhac_dan_ca.jpg
    ├── Suc_khoe_03.jpg
    ├── comtrua.jpg
    ├── da-nang.jpg
    ├── nhac_thieu_nhi.jpg
    ├── nosmoke.jpg
    ├── traucau.jpg
    └── vinh-ha-long.jpg
```

## Tính năng & đặc tả giao diện

- Đầy đủ 5 chuyên mục đồng nhất có bài viết và ảnh minh họa (bao gồm 2 bài viết Du lịch mới bổ sung).
- Toàn bộ thẻ `<img>` khai báo thuộc tính `width` và `height` đúng tỉ lệ ảnh tránh layout shift.
- Sử dụng biến CSS trong `:root` và hỗ trợ responsive cho tablet/mobile.
- Bổ sung `<meta name="description">` và vùng `<footer>` hoàn chỉnh.

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex08/index.html` trên trình duyệt web.
2. Nhấn các mục trong thanh điều hướng bên trái để cuộn nhanh tới từng chuyên mục tương ứng.

## Công nghệ sử dụng

- HTML5 (Semantic Tags, Anchor Navigation)
- CSS3 (CSS Variables, CSS Grid, Responsive Design)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
