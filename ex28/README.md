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

- Khung `.container` giới hạn `max-width: 900px` trong `css/style.css`, tiêu đề xanh `.text-center.fg-primary.fw-bold`.
- Carousel `div#trinh.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow` (`data-bs-autoplay="true"`) gồm 3 ảnh cao `360px` (`object-fit: cover`): **Vịnh Hạ Long**, **Hang Sơn Đoòng**, **Thác Bản Giốc**.
- Hộp chú thích tự dựng bằng tiện ích Bootstrap 6 (`position-absolute bottom-0 start-50 translate-middle-x mb-12 bg-black bg-opacity-50 fg-white`) kết hợp hàng điều khiển `.carousel-overlay-controls` (nút Trước, 3 chỉ mục, nút Tiếp).
- Cụm `ul.nav.nav-pills` căn giữa bằng `.d-flex.justify-content-center.mt-9` chuyển đổi 3 vùng `.tab-pane` (`#t1`, `#t2`, `#t3`) trong `.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm`.
- Khối `<script type="module">` ở cuối `index.html` (tuân thủ cấu trúc nộp bài chuẩn của đề) bổ sung điều hướng bàn phím (`ArrowLeft`/`ArrowRight`) cho các tab WAI-ARIA, Carousel, đồng bộ `aria-current="true"`, cùng hỗ trợ chế độ nền tối `prefers-color-scheme: dark`.

## Minh họa mã nguồn

```js
tabBtn.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
        event.preventDefault();
        activateAdjacentTab(index, 1);
    } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        activateAdjacentTab(index, -1);
    }
});
```

## Cài đặt (Installation)

```bash
git clone https://github.com/tdtuan2007/cse122-2551271232.git
cd cse122-2551271232
```

## Hướng dẫn chạy (Usage)

1. Mở tệp `ex28/index.html` trên trình duyệt web hoặc chạy qua **Live Server**.
2. Dùng nút lùi/tiến hoặc 3 chấm chỉ mục để chuyển ảnh, và bấm lần lượt 3 tab **Giới thiệu**, **Lịch trình**, **Chi phí**.

## Kiểm thử (Test Cases)

- Carousel tự chạy hoặc chuyển mượt khi bấm nút `<`, `>` hay chấm chỉ mục `0`/`1`/`2`.
- Bấm tab **Lịch trình** và **Chi phí** → nội dung khung `.tab-content` chuyển đổi đúng văn bản tương ứng.
- Trên mobile (`< 576px`): chiều cao ảnh co gọn về `240px`, chú thích hiển thị gọn không che nút điều khiển.

## Công nghệ sử dụng

- HTML5 (Semantic Tags, ARIA `tablist`/`tab`/`tabpanel`)
- Bootstrap 6 (`6.0.0-alpha.2`, Carousel `scroll-snap`, Nav Pills & Tabs)
- CSS3 (CSS Variables, Responsive, `prefers-color-scheme: dark`) & JavaScript ES Module

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
- **Ghi chú & Giấy phép**: Bài tập sử dụng Bootstrap `6.0.0-alpha.2` (phiên bản alpha theo đề cập nhật 10/12/2026); mã nguồn phát hành theo giấy phép **MIT** phục vụ học tập.
