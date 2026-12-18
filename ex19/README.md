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
