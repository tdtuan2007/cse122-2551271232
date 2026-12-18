# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Mô tả (Description)

Trang **Bảng giá khoá học** bằng CSS3 thuần (không dùng Bootstrap) gồm 3 gói dịch vụ (**Starter**, **Pro — Phổ biến nhất** và **Team**) xếp trên lưới 3 cột bằng nhau, làm nổi bật gói giữa `.plan.hot` bằng viền tím chàm `#4f46e5`, nâng cao `translateY(-10px)` và đổ bóng màu `rgba(79, 70, 229, 0.22)`.

## Cấu trúc thư mục

```text
ex24/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── screenshot.png
```

## Ảnh minh họa (Demo)

![Demo Bài 24 - Bảng giá dịch vụ 3 gói chuyên nghiệp](images/screenshot.png)

## Tính năng & đặc tả giao diện

- Lưới 3 cột `grid-template-columns: repeat(3, 1fr)`, cả 3 thẻ cao bằng nhau và 3 nút hành động nằm thẳng hàng ở đáy nhờ Flexbox dọc (`flex: 1` cho danh sách quyền lợi).
- Gói nổi bật `.plan.hot` (Pro): viền `2px solid #4f46e5`, `transform: translateY(-10px)`, bóng đổ `rgba(79, 70, 229, 0.22)`, nội dung cập nhật đúng đề mới gồm `Bootstrap 6` và nút *"Đăng ký ngay"* nền `#4f46e5` chữ trắng.
- Responsive (`<= 768px`): lưới chuyển thành 1 cột và bỏ `translateY` của gói Pro; hỗ trợ chế độ tối (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.

## Minh họa CSS nổi bật

```css
.plan.hot {
    border: 2px solid var(--primary-indigo);
    transform: translateY(-10px);
    box-shadow: 0 18px 36px rgba(79, 70, 229, 0.22);
}
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex24/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).

## Kiểm thử (Test Cases)

- Trên desktop: 3 thẻ cao bằng nhau, gói Pro nổi lên `10px` với viền `#4f46e5` và ghi đúng `Bootstrap 6`, 3 nút thẳng hàng ở đáy.
- Trên mobile (`<= 768px`): chuyển về 1 cột, gói Pro không bị lệch vị trí (`transform: none`).

## Công nghệ sử dụng

- HTML5 (Semantic Tags)
- CSS3 thuần (CSS Variables, CSS Grid, Flexbox, `transform: translateY`, Responsive)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
