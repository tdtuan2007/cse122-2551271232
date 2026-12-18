# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Mô tả (Description)

Trang **Bảng giá khoá học** bằng CSS3 thuần (không dùng Bootstrap) gồm 3 gói dịch vụ (**Starter**, **Pro — Phổ biến nhất** và **Team**) xếp trên lưới 3 cột bằng nhau, làm nổi bật gói giữa `.plan.hot` bằng viền tím chàm `#4f46e5`, nâng cao `translateY(-10px)` và đổ bóng màu `rgba(79, 70, 229, 0.22)`.

## Cấu trúc thư mục

```text
ex24/
├── README.md
├── index.html
└── css/
    └── style.css
```

## Tính năng & đặc tả giao diện

- Lưới 3 cột `grid-template-columns: repeat(3, 1fr)`, cả 3 thẻ cao bằng nhau và 3 nút hành động nằm thẳng hàng ở đáy nhờ Flexbox dọc (`flex: 1` cho danh sách quyền lợi).
- Gói nổi bật `.plan.hot` (Pro): viền `2px solid #4f46e5`, `transform: translateY(-10px)`, bóng đổ `rgba(79, 70, 229, 0.22)`, nội dung cập nhật đúng đề mới gồm `Bootstrap 6` và nút *"Đăng ký ngay"* nền `#4f46e5` chữ trắng.
- Responsive (`<= 768px`): lưới chuyển thành 1 cột và bỏ `translateY` của gói Pro.
