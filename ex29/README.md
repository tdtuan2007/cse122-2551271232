# Bài 29: Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

## Mô tả (Description)

Giao diện **"Bảng kết quả học tập"** chuẩn quản trị bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, bao gồm huy hiệu học kỳ, bảng dữ liệu đáp ứng `.table-responsive` với đầu bảng tối (`<thead data-bs-theme="dark">`), huy hiệu trạng thái `.badge.theme-success` / `.badge.theme-warning` và thanh phân trang tương tác bằng JavaScript.

## Ảnh minh họa (Demo)

![Demo Bài 29 - Bảng kết quả học tập & Phân trang](images/screenshot.png)

## Cấu trúc thư mục

```text
ex29/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── favicon.svg
    └── screenshot.png
```

## Tính năng & đặc tả giao diện

- Khung thẻ `.card.shadow-sm > .card-body.p-7`, tiêu đề `Bảng kết quả học tập` bên trái và huy hiệu `.badge.badge-lg.theme-primary` *"Học kỳ 2 - 2026"* bên phải.
- Bảng `.table.table-striped.table-hover.align-middle` bọc trong `.table-responsive`, đầu bảng `<thead data-bs-theme="dark">` gồm 6 cột (`#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái`) và 5 sinh viên đầy đủ theo đặc tả.
- Thanh phân trang `.pagination.justify-content-center.mb-0` (`Trước`, `1`, `2`, `3`, `Sau`) tích hợp `js/script.js` (`type="module"`) chuyển đổi trạng thái `.active`, `aria-current="page"` và tự động bật/tắt `.disabled` ở 2 nút `Trước`/`Sau`.

## Cài đặt (Installation)

```bash
git clone https://github.com/tdtuan2007/cse122-2551271232.git
cd cse122-2551271232
```

## Hướng dẫn chạy (Usage)

1. Mở tệp `ex29/index.html` trên trình duyệt web hoặc chạy qua **Live Server**.
2. Bấm vào các số trang `1`, `2`, `3` hoặc nút `Trước`/`Sau` để kiểm thử chuyển trang; thu hẹp cửa sổ về `375px` để thấy thanh cuộn ngang của `.table-responsive`.
