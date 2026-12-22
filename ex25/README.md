# Bài 25: Trang du lịch với Navbar & Grid (Bootstrap 6)

## Mô tả (Description)

Trang chủ giới thiệu các điểm đến du lịch Việt Nam của **CSE.TLU Travel** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, bao gồm thanh điều hướng co giãn dạng Drawer (`lg:navbar-expand`), khối Hero mở đầu, lưới 12 cột 3 địa danh đồng chiều cao (`row g-7` + `md:col-4`) và chân trang tối.

## Ảnh minh họa (Demo)

![Demo Bài 25 - Trang du lịch CSE.TLU Travel](images/screenshot.png)

## Cấu trúc thư mục

```text
ex25/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── favicon.svg
    └── screenshot.png
```

## Tính năng & đặc tả giao diện

- Nạp **Bootstrap 6 (`6.0.0-alpha.2`)** qua jsDelivr CDN, tệp JS nạp dạng ES module (`type="module"`).
- Navbar `.navbar.lg:navbar-expand.bg-primary` (`data-bs-theme="dark"`) kết hợp `<dialog class="drawer drawer-end" id="menu">` tự chuyển sang nút hamburger + ngăn kéo trượt phải khi `< 1024px`.
- Hero Banner `.p-7.mb-7.bg-white.rounded-5.shadow-sm` với tiêu đề `h1.fs-3xl.fw-bold`.
- Lưới 3 cột `.row.g-7` + `.md:col-4` chứa 3 thẻ `.card.h-100.shadow-sm` đồng chiều cao, ảnh `.card-img-top` cao cố định `180px` (`object-fit: cover`), khai báo đủ `width`/`height` và `decoding="async"`.
- Chân trang `.bg-black.fg-white.text-center.py-5.mt-7` hiển thị `© 2026 CSE.TLU - Bootstrap 6`.

## Minh họa mã nguồn

```html
<nav class="navbar lg:navbar-expand bg-primary" data-bs-theme="dark">
    <div class="container">
        <a class="navbar-brand fw-bold" href="#top">CSE.TLU Travel</a>
        <button type="button" class="btn-icon navbar-toggler" data-bs-toggle="drawer" data-bs-target="#menu">
            <span class="navbar-toggler-icon" aria-hidden="true"></span>
        </button>
    </div>
</nav>
```

## Cài đặt (Installation)

```bash
git clone https://github.com/tdtuan2007/cse122-2551271232.git
cd cse122-2551271232
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex25/index.html` trên trình duyệt web hiện đại (có kết nối Internet để nạp CDN Bootstrap 6), hoặc chạy `npm start` / **Live Server** trong VS Code.
2. Thu hẹp cửa sổ dưới `1024px` và nhấn nút hamburger để kiểm thử Drawer menu trượt từ bên phải.

## Kiểm thử (Test Cases)

- Trên desktop (`>= 1024px`): menu hiển thị nằm ngang bên phải, 3 thẻ địa danh xếp 3 cột cao bằng nhau.
- Trên tablet (`768px–1023px`): nút hamburger hiện ra, bấm vào mở `<dialog class="drawer">`, 3 thẻ vẫn giữ 3 cột.
- Trên mobile (`< 768px`): 3 thẻ tự xếp chồng 1 cột 100%, không tràn ngang.

## Công nghệ sử dụng

- HTML5 (Semantic Tags, `<dialog>`, ARIA)
- Bootstrap 6 (`6.0.0-alpha.2`, ES Module JS)
- CSS3 (CSS Variables, Flexbox, `prefers-reduced-motion`)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
