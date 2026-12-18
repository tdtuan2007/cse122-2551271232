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
