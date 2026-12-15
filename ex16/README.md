# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Mô tả (Description)

Ứng dụng **To-do List** cho phép thêm công việc mới (qua nút **Thêm** hoặc phím `Enter`), nhấn vào dòng công việc để đánh dấu hoàn thành / chưa hoàn thành, nhấn **Xoá** để gỡ khỏi danh sách và tự động đếm số việc chưa hoàn thành.

## Cấu trúc thư mục

```text
ex16/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Tính năng & đặc tả giao diện

- Khung ứng dụng `.ung-dung` rộng `600px` bo góc `12px`, header màu tím đậm `#6d28d9` chữ trắng.
- Thanh nhập liệu `<form class="thanh-nhap">` dùng Flexbox, tự động chặn tải lại trang và bỏ qua chuỗi rỗng.
- Mỗi dòng công việc phân tách bằng viền nét đứt `#ede9fe`, trạng thái hoàn thành `li.done` tô nền `.o-kiem` màu `#6d28d9` kèm gạch ngang `.ten-viec` màu `#9ca3af`, nút `.nut-xoa` nền `#fde2e2` chữ `#b91c1c`.
- Tự động cập nhật bộ đếm `.chan-trang` (`"Còn X việc chưa hoàn thành"`) sau mọi thao tác.

## Minh họa xử lý trạng thái

```js
const toggleTodo = (id) => {
    todos = todos.map((item) => (item.id === id ? { ...item, done: !item.done } : item));
    renderTodos();
};
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex16/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Nhập tên công việc mới và nhấn **Thêm** (hoặc `Enter`), nhấn vào từng dòng để đổi trạng thái hoặc nhấn **Xoá**.

## Kiểm thử (Test Cases)

- Mở trang hiển thị 3 việc mẫu (1 việc đã hoàn thành) → chân trang báo `Còn 2 việc chưa hoàn thành`.
- Nhập việc mới rồi bấm `Enter` → tự động thêm vào cuối danh sách và tăng bộ đếm.
- Nhấn nút `Xoá` → xoá đúng mục đó mà không làm đổi trạng thái mục khác.

## Công nghệ sử dụng

- HTML5 (`defer` script loading, ARIA)
- CSS3 (CSS Variables, Flexbox, Responsive)
- JavaScript (State Array Management, Event Delegation, DOM Manipulation)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
