# Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

## Mô tả (Description)

Trang **"Khám phá điểm đến"** kết hợp bộ trình chiếu ảnh **Bootstrap 6 Carousel** (dựng trên CSS `scroll-snap` kèm hộp chú thích nền đen mờ 50% và hàng nút điều khiển phủ ảnh) cùng thanh chuyển đổi 3 tab **Nav Pills** (*Giới thiệu*, *Lịch trình*, *Chi phí*).

## Ảnh minh họa (Demo)

![Demo Bài 28 - Trình chiếu ảnh Carousel & Tabs](images/screenshot.png)

## Cấu trúc thư mục

```text
ex28/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 6-phong-nha.jpg
    ├── favicon.svg
    └── screenshot.png
```

## Tính năng & đặc tả giao diện

- Khung `.container` giới hạn `max-width: 900px`, tiêu đề xanh `.text-center.fg-primary.fw-bold`.
- Carousel `div#trinh.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow` (`data-bs-autoplay="true"`) gồm 3 ảnh cao `360px` (`object-fit: cover`): **Vịnh Hạ Long**, **Hang Sơn Đoòng**, **Thác Bản Giốc**.
- Hộp chú thích tự dựng bằng tiện ích Bootstrap 6 (`position-absolute bottom-0 start-50 translate-middle-x mb-12 bg-black bg-opacity-50 fg-white`) kết hợp hàng điều khiển `.carousel-overlay-controls` (nút Trước, 3 chỉ mục, nút Tiếp).
- Cụm `ul.nav.nav-pills` căn giữa bằng `.d-flex.justify-content-center.mt-9` chuyển đổi 3 vùng `.tab-pane` (`#t1`, `#t2`, `#t3`) trong `.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm`.

## Cài đặt (Installation)

```bash
git clone https://github.com/tdtuan2007/cse122-2551271232.git
cd cse122-2551271232
```

## Hướng dẫn chạy (Usage)

1. Mở tệp `ex28/index.html` trên trình duyệt web hoặc chạy qua **Live Server**.
2. Dùng nút lùi/tiến hoặc 3 chấm chỉ mục để chuyển ảnh, và bấm lần lượt 3 tab **Giới thiệu**, **Lịch trình**, **Chi phí**.
