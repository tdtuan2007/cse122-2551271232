# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Mô tả (Description)

Trang cổng thông tin **"Hệ thống bài tập Lập trình Web"** chia bố cục 4 vùng rõ rệt (`banner`, `menu`, `main`, `qc`) bằng **`grid-template-areas`** thay thế hoàn toàn `<frameset>`, kèm quy tắc `@media` tự động gộp về 1 cột trên thiết bị di động.

## Cấu trúc thư mục

```text
ex21/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen6.GIF
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    ├── Qcao02.gif
    └── screenshot.png
```

## Ảnh minh họa (Demo)

![Demo Bài 21 - Cổng thông tin 4 vùng với CSS Grid Areas](images/screenshot.png)

## Tính năng & đặc tả giao diện

- Khai báo `grid-template-areas: "banner banner banner" "menu main qc"` với kích thước `200px 1fr 180px`.
- Vùng `banner`: nền đỏ `#C62828` kết hợp `Nen_banner.jpg`, logo `LogoTT.gif` và tiêu đề chính.
- Vùng `menu`: nền gradient đỏ `#C62828 → #8E0000` gồm 4 liên kết chuyên mục.
- Vùng `main`: tiêu đề đỏ, thanh nổi bật nền vàng nhạt và khung nội dung mẫu căn giữa.
- Vùng `qc`: xếp dọc `Qcao01.gif` và `Qcao02.gif` có đủ `width`/`height` và `decoding="async"`.

## Minh họa CSS Grid Areas

```css
.portal-layout {
    display: grid;
    grid-template-columns: 200px 1fr 180px;
    grid-template-areas:
        "banner banner banner"
        "menu main qc";
}
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex21/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).

## Kiểm thử (Test Cases)

- Trên desktop: hiển thị đủ 4 vùng đúng vị trí Banner (trên), Menu (trái `200px`), Main (giữa), Quảng cáo (phải).
- Trên mobile (`<= 768px`): tự động gộp thành 1 cột theo thứ tự `banner` → `menu` → `main` → `qc`.

## Công nghệ sử dụng

- HTML5 (Semantic Tags: `header`, `nav`, `main`, `section`, `aside`)
- CSS3 (CSS Variables, CSS Grid Areas, Linear Gradient, Responsive)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
