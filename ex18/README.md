# Bài 18: Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột

## Mô tả (Description)

Trang bài viết ẩm thực **"Bông điên điển – Món ngon mùa nước nổi"** kết hợp bố cục 2 cột bằng CSS Grid (`2fr 1fr`), chữ cái đầu rơi (Drop Cap) chỉ áp dụng cho đoạn văn đầu tiên và hộp `<aside>` **"Hương vị miền Nam"** chia danh sách 7 đặc sản thành 2 cột bằng CSS `columns: 2`.

## Cấu trúc thư mục

```text
ex18/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── Diendien.jpg
    └── icon_list_c.gif
```

## Tính năng & đặc tả giao diện

- Tiêu đề 2 dòng `<h1>...<span>...</span></h1>` màu cam đậm `#E65100` (`30px`, dòng phụ `0.6em` nét thường).
- Khung bài báo `.cot-bai` dùng `grid-template-columns: 2fr 1fr; gap: 24px;` kèm Drop Cap `.cot-bai p:first-of-type::first-letter` (`3rem`, `#E65100`).
- Hộp `<aside>` viền xanh lá `2px solid #2E7D32`, nền `#f4fbf4`, danh sách 7 món chia 2 cột (`columns: 2`) với biểu tượng `icon_list_c.gif`.
- Ảnh `Diendien.jpg` khai báo đầy đủ `width="180" height="133"` và `decoding="async"`.

## Minh họa CSS nổi bật

```css
.cot-bai {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 24px;
}

.cot-bai p:first-of-type::first-letter {
    color: var(--accent-orange);
    font-size: 3rem;
    float: left;
}
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex18/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).

## Kiểm thử (Test Cases)

- Trên desktop: bài viết hiển thị 2 cột (`2fr 1fr`), chỉ chữ cái **M** ở đoạn 1 phóng to, danh sách đặc sản chia 2 cột cân đối.
- Trên mobile (`<= 680px`): bài viết và danh sách tự động chuyển về 1 cột gọn gàng.

## Công nghệ sử dụng

- HTML5 (Semantic Tags: `main`, `article`, `header`, `aside`)
- CSS3 (CSS Variables, CSS Grid, Multi-column Layout `columns`, `:first-of-type::first-letter`, Responsive)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
