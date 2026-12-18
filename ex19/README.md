# Bài 19: Trang địa danh "Mũi Né – Huyền bí và quyến rũ"

## Mô tả (Description)

Trang giới thiệu địa danh **"Mũi Né – Huyền bí và quyến rũ"** với bố cục 2 cột ảnh trái – nội dung phải (`300px 1fr`), tiêu đề màu vàng đồng `#C9A227` đổ bóng kép (`text-shadow`), khung nội dung viền nét đứt cam `2px dashed #E07B00` và tô nổi bật từ khóa địa danh (*Phan Thiết*, *Hòn Rơm*).

## Cấu trúc thư mục

```text
ex19/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── muine.jpg
```

## Tính năng & đặc tả giao diện

- Cột trái rộng `300px` hiển thị `images/muine.jpg` bo góc `8px`, đổ bóng mềm, khai báo đủ `width="500" height="325"` và `decoding="async"`.
- Tiêu đề `28px` màu `#C9A227` có hiệu ứng bóng đổ nổi khối (`text-shadow`).
- Khung nội dung viền nét đứt `2px dashed #E07B00` bo góc `8px`, nhấn mạnh địa danh bằng màu đỏ đậm.
- Responsive chuyển về 1 cột trên màn hình nhỏ (`<= 740px`).

## Minh họa CSS nổi bật

```css
.destination-card {
    display: grid;
    grid-template-columns: 300px 1fr;
    gap: 28px;
}

.content-box {
    border: 2px dashed var(--border-dashed);
    border-radius: 8px;
}
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex19/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).

## Kiểm thử (Test Cases)

- Trên desktop: hiển thị ảnh bên trái (`300px`) và tiêu đề + khung viền nét đứt bên phải.
- Trên mobile (`<= 740px`): ảnh chuyển lên trên, khung nội dung xuống dưới, không tràn ngang.

## Công nghệ sử dụng

- HTML5 (Semantic Tags)
- CSS3 (CSS Variables, CSS Grid, `text-shadow`, Dashed Border, Responsive)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
