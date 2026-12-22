# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap 6

## Mô tả (Description)

Trang biểu mẫu **"Đăng ký Câu lạc bộ Lập trình Web"** xây dựng với **Bootstrap 6 (`6.0.0-alpha.2`)**, sử dụng thẻ `.card.club-card` (`max-width: 720px`), lưới biểu mẫu `form.row.g-5` + `.md:col-6`, cấu trúc `.form-field`, điều khiển `.radio`/`.check` không cần wrapper và JavaScript kiểm tra hợp lệ kết hợp hộp thông báo `.alert.theme-success`.

## Ảnh minh họa (Demo)

![Demo Bài 26 - Form đăng ký CLB Lập trình Web](images/screenshot.png)

## Cấu trúc thư mục

```text
ex26/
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

- Khung thẻ `.card.club-card.shadow-sm.mx-auto` (`max-width: 720px`) với đầu thẻ `.card-header.bg-success.fg-contrast-success.fw-bold.fs-lg`.
- Lưới biểu mẫu `<form id="frmClb" class="row g-5" data-bs-validate>`:
  - Hàng 1–2 (`md:col-6`): Họ và tên, Mã sinh viên, Email (`required`) và Lớp (`<select class="form-control">`: `64KTPM1`, `64KTPM2`, `64CNTT1`, `64HTTT1`).
  - Hàng 3: 3 radio `.radio` nằm ngang (`HTML5 / CSS3`, `JavaScript`, `Bootstrap 6`).
  - Hàng 4–6: Mục tiêu tham gia (`textarea`), checkbox `.check` cam kết, nút `Nhập lại` (`.btn-solid.theme-secondary`) và `Đăng ký ngay` (`.btn-solid.theme-success`).
- JavaScript (`js/script.js` nạp bằng `defer`) chặn reload, gọi `checkValidity()`, hiện thông báo thành công vào `#ketQua` và tự ẩn khi bấm `Nhập lại`.

## Minh họa mã nguồn

```js
clubForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!clubForm.checkValidity()) {
        clubForm.reportValidity();
        return;
    }
    showResult(`Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`);
});
```

## Cài đặt (Installation)

```bash
git clone https://github.com/tdtuan2007/cse122-2551271232.git
cd cse122-2551271232
```

## Hướng dẫn chạy (Usage)

1. Mở tệp `ex26/index.html` trên trình duyệt web hoặc chạy qua **Live Server**.
2. Điền đầy đủ thông tin và nhấn **Đăng ký ngay** để xem thông báo xác nhận, hoặc nhấn **Nhập lại** để đặt lại form.

## Kiểm thử (Test Cases)

- Để trống Họ tên hoặc nhập Email sai định dạng rồi bấm **Đăng ký ngay** → trình duyệt báo lỗi validation và không hiện `#ketQua`.
- Nhập đủ thông tin hợp lệ → hiện hộp xanh `.alert.theme-success` đúng định dạng `"Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: ..."`.
- Bấm **Nhập lại** → xóa dữ liệu và ẩn lại hộp `#ketQua`.

## Công nghệ sử dụng

- HTML5 (Form, `fieldset`/`legend`, `autocomplete`, ARIA)
- Bootstrap 6 (`6.0.0-alpha.2`, `data-bs-validate`)
- CSS3 & JavaScript (ES6+, `defer`)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
