# CSE122 — Phát triển ứng dụng Web cơ bản

Kho lưu trữ bài tập thực hành môn **CSE122 — Phát triển ứng dụng Web cơ bản** tại Trường Đại học Thủy lợi (TLU).

## Giới thiệu

Repository tổng hợp các bài tập thực hành thiết kế và xây dựng giao diện web bằng HTML5 ngữ nghĩa, CSS3 hiện đại và JavaScript (ES6+). Mỗi bài tập nằm trong một thư mục độc lập (`exNN/`) kèm tài liệu `README.md` chi tiết và ảnh minh họa riêng.

## Cấu trúc chuẩn mỗi bài tập

```text
cse122-2551271232/
├── .editorconfig
├── .gitignore
├── package.json
├── README.md
└── exNN/
    ├── README.md       # Tài liệu mô tả, hướng dẫn chạy & kiểm thử từng bài
    ├── index.html      # Tài liệu HTML5 ngữ nghĩa
    ├── css/style.css   # Bảng màu :root, Flexbox/Grid, Responsive
    ├── js/script.js    # Tệp JS tương tác (chỉ có ở các bài cần xử lý JS riêng)
    └── images/         # Tài nguyên hình ảnh & ảnh chụp minh họa (nếu có)
```

## Nội dung các chương

- **Chương 1 (`ex01/` – `ex11/`)**: HTML5 cơ bản, bảng, biểu mẫu, thẻ ngữ nghĩa `figure`/`figcaption`.
- **Chương 2 (`ex12/` – `ex17/`)**: Lập trình tương tác với JavaScript (Lịch bloc, Đồng hồ `setInterval`, Kỳ quan, Calculator, To-do List, Form Validation).
- **Chương 3 (`ex18/` – `ex24/`)**: CSS3 hiện đại (Multi-column, `filter`/SVG Filter, CSS Grid Areas, Dark/Light Theme với CSS Variables, Hover Zoom, Pricing Table).
- **Chương 4 (`ex25/` – `ex30/`)**: Thiết kế giao diện Responsive với **Bootstrap 6 (`6.0.0-alpha.2`)** (Navbar Drawer & Grid, Form CLB, Card/Dialog/Accordion, Carousel & Nav Pills, Tables & Pagination, Admin Dashboard).

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa (`main`, `header`, `nav`, `section`, `article`, `aside`, `figure`), SEO `<meta>` và thuộc tính trợ năng ARIA.
- **CSS3**: Biến CSS (`:root`), Flexbox, CSS Grid, Transitions/Transforms, SVG Filter, Responsive `@media` và `prefers-reduced-motion`.
- **JavaScript (ES6+)**: Xử lý sự kiện, DOM, `Date`/`setInterval`, `localStorage` và kiểm tra hợp lệ dữ liệu.

## Hướng dẫn chạy

```bash
git clone https://github.com/tdtuan2007/cse122-2551271232.git
cd cse122-2551271232
npm start
```

Hoặc mở trực tiếp tệp `exNN/index.html` bằng trình duyệt web / tiện ích **Live Server** trong VS Code.

## Tác giả

- **Sinh viên**: Trịnh Đình Tuấn — **MSV**: `2551271232`
- **GitHub**: [tdtuan2007/cse122-2551271232](https://github.com/tdtuan2007/cse122-2551271232)
