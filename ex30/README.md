# Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

## Mô tả (Description)

Giao diện **"Bảng điều khiển quản trị – CSE.TLU Admin"** toàn màn hình bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, tổng hợp bố cục Sidebar cố định `230px`, 4 thẻ chỉ số thống kê KPI kèm thanh tiến độ `6px`, và danh sách **Tiến độ theo chương** dạng `list-group-flush` kèm huy hiệu màu tương phản.

## Ảnh minh họa (Demo)

![Demo Bài 30 - Bảng điều khiển quản trị CSE.TLU Admin](images/screenshot.png)

## Cấu trúc thư mục

```text
ex30/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── favicon.svg
    └── screenshot.png
```

## Tính năng & đặc tả giao diện

- Khung toàn màn hình `.container-fluid.px-0 > .row.g-0.min-vh-100`.
- Sidebar `aside.sidebar.bg-inverse.fg-white.p-5` (`width: 230px`) gồm tiêu đề `CSE.TLU Admin` và menu dọc 4 mục (`Tổng quan`, `Sinh viên`, `Bài tập`, `Báo cáo`).
- Nội dung chính `main.col.p-7`: tiêu đề `Bảng điều khiển học phần Web`, nút `.btn-solid.theme-primary.btn-sm` *"+ Thêm bài tập"*, 4 thẻ KPI (`128`, `96`, `32`, `7.8`) với `.progress` cao `6px` (`--bs-progress-height: 6px`) và khối `Tiến độ theo chương` gồm 4 dòng với 4 huy hiệu màu (`Hoàn thành 100%`, `Đang học 85%`, `Đang học 70%`, `Mới mở 50%`).
- Tích hợp `<script type="module">` ở cuối `index.html` (đúng cấu trúc chuẩn không tách thư mục `js/`) với các hàm helper an toàn chuyển trạng thái active trên menu Sidebar, hiển thị phản hồi khi bấm nút `+ Thêm bài tập` và hỗ trợ chế độ nền tối `prefers-color-scheme: dark`.

## Minh họa mã nguồn

```css
.sidebar {
    width: 230px;
    flex-shrink: 0;
}

.progress {
    --bs-progress-height: 6px;
}
```

## Cài đặt (Installation)

```bash
git clone https://github.com/tdtuan2007/cse122-2551271232.git
cd cse122-2551271232
```

## Hướng dẫn chạy (Usage)

1. Mở tệp `ex30/index.html` trên trình duyệt web hoặc chạy qua **Live Server**.
2. Thử chuyển mục trong Sidebar, bấm nút **+ Thêm bài tập** và thu hẹp cửa sổ dưới `768px` để kiểm tra chế độ responsive.

## Kiểm thử (Test Cases)

- Trên desktop (`>= 768px`): Sidebar đen rộng `230px` bên trái, 4 thẻ KPI xếp thành 1 hàng 4 cột, 4 thanh tiến độ hiển thị đúng 80% / 75% / 25% / 78%.
- Bấm các mục trong Sidebar → trạng thái nền xanh `.bg-primary` và `aria-current="page"` chuyển sang mục vừa chọn.
- Trên mobile (`< 768px`): Sidebar tự chuyển lên trên rộng 100%, 4 thẻ KPI xếp chồng 1 cột dễ đọc.

## Công nghệ sử dụng

- HTML5 (Semantic Tags, ARIA `role="progressbar"`, `aria-live`)
- Bootstrap 6 (`6.0.0-alpha.2`, Grid, Cards, Progress, List Group, Badges)
- CSS3 & JavaScript ES Module

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
- **Ghi chú & Giấy phép**: Bài tập sử dụng Bootstrap `6.0.0-alpha.2` (phiên bản alpha theo đề cập nhật 10/12/2026); mã nguồn phát hành theo giấy phép **MIT** phục vụ học tập.
