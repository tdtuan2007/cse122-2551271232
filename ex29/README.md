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
└── images/
    ├── favicon.svg
    └── screenshot.png
```

## Tính năng & đặc tả giao diện

- Khung thẻ `.card.shadow-sm > .card-body.p-7`, tiêu đề `Bảng kết quả học tập` bên trái và huy hiệu `.badge.badge-lg.theme-primary` *"Học kỳ 2 - 2026"* bên phải.
- Bảng `.table.table-striped.table-hover.align-middle` bọc trong `.table-responsive` (đặt `min-width: 640px` trong `css/style.css` để cuộn ngang ở `375px`), đầu bảng `<thead data-bs-theme="dark">` gồm 6 cột (`#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái`) và 5 sinh viên đầy đủ theo đặc tả.
- Thanh phân trang `.pagination.justify-content-center.mb-0` (`Trước`, `1`, `2`, `3`, `Sau`) dùng `<script type="module">` ở cuối `index.html` (đúng cấu trúc chuẩn không tách thư mục `js/`) với kiểm tra hợp lệ `Number.isInteger` và null-guard đầy đủ để cập nhật `.active`, `aria-current="page"` và bật/tắt `.disabled`.

## Minh họa mã nguồn

```html
<div class="table-responsive">
    <table class="table table-striped table-hover align-middle">
        <thead data-bs-theme="dark">
            <tr>
                <th scope="col">#</th>
                <th scope="col">Mã SV</th>
                <th scope="col">Họ và tên</th>
            </tr>
        </thead>
    </table>
</div>
```

## Cài đặt (Installation)

```bash
git clone https://github.com/tdtuan2007/cse122-2551271232.git
cd cse122-2551271232
```

## Hướng dẫn chạy (Usage)

1. Mở tệp `ex29/index.html` trên trình duyệt web hoặc chạy qua **Live Server**.
2. Bấm vào các số trang `1`, `2`, `3` hoặc nút `Trước`/`Sau` để kiểm thử chuyển trang; thu hẹp cửa sổ về `375px` để thấy thanh cuộn ngang của `.table-responsive`.

## Kiểm thử (Test Cases)

- Mở trang mặc định: hiển thị đủ 5 sinh viên (4 `Đạt` màu xanh lá, 1 `Thi lại` màu vàng), trang `1` đang active và nút `Trước` bị `disabled`.
- Bấm trang `2` → nút `Trước` được kích hoạt; bấm trang `3` → nút `Sau` tự động chuyển sang `disabled`.
- Thu nhỏ màn hình `375px` → bảng cuộn ngang gọn trong `.table-responsive`, không vỡ bố cục trang.

## Công nghệ sử dụng

- HTML5 (Semantic Table `scope="col"/"row"`, ARIA `aria-current`)
- Bootstrap 6 (`6.0.0-alpha.2`, Table, Badges `theme-*`, Pagination)
- CSS3 & JavaScript ES Module

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
- **Ghi chú & Giấy phép**: Bài tập sử dụng Bootstrap `6.0.0-alpha.2` (phiên bản alpha theo đề cập nhật 10/12/2026); mã nguồn phát hành theo giấy phép **MIT** phục vụ học tập.
