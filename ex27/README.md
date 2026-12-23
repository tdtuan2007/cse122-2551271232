# Bài 27: Trang sản phẩm du lịch với Card, Dialog & Accordion (Bootstrap 6)

## Mô tả (Description)

Trang **"Danh lam thắng cảnh"** kết hợp 3 thành phần tương tác chuẩn **Bootstrap 6 (`6.0.0-alpha.2`)**: lưới 3 thẻ địa danh (`sm:col-6 lg:col-4`), hộp thoại `<dialog class="dialog" id="md">` cập nhật nội dung động theo từng địa danh qua sự kiện `show.bs.dialog` và Accordion dựng trên thẻ `<details name="ac">` tự đóng mở không cần JavaScript.

## Ảnh minh họa (Demo)

![Demo Bài 27 - Danh lam thắng cảnh với Card, Dialog & Accordion](images/screenshot.png)

## Cấu trúc thư mục

```text
ex27/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    ├── favicon.svg
    └── screenshot.png
```

## Tính năng & đặc tả giao diện

- Lưới 3 thẻ địa danh `.row.g-7` (`sm:col-6 lg:col-4`): **Hang Sơn Đoòng**, **Đồng bằng sông Cửu Long**, **Động Phong Nha** với ảnh `.card-img-top` cao `175px` (`object-fit: cover` viết trực tiếp trong `css/style.css`) và nút đỏ `.btn-solid.theme-danger.mt-auto.w-100` *"Chi tiết"*.
- Hộp thoại `<dialog class="dialog" id="md">` lắng nghe sự kiện `show.bs.dialog` trong `js/script.js` (`type="module"`), đọc an toàn `data-title` và `data-info` từ `event.relatedTarget` để hiển thị lịch trình & chi phí tương ứng.
- Accordion `.accordion.theme-primary#ac` gồm 2 mục `<details class="accordion-item" name="ac">` (mục 1 *Kinh nghiệm du lịch* mặc định `open`, mục 2 *Chi phí dự kiến* mặc định đóng), hỗ trợ chế độ nền tối `prefers-color-scheme: dark`.

## Minh họa mã nguồn

```js
const getPlaceDetails = (triggerBtn) => ({
    title: triggerBtn?.dataset?.title?.trim() || DEFAULT_TITLE,
    info: triggerBtn?.dataset?.info?.trim() || DEFAULT_INFO
});

detailDialog.addEventListener('show.bs.dialog', (event) => {
    updateDialogContent(event?.relatedTarget ?? null);
});
```

## Cài đặt (Installation)

```bash
git clone https://github.com/tdtuan2007/cse122-2551271232.git
cd cse122-2551271232
```

## Hướng dẫn chạy (Usage)

1. Mở tệp `ex27/index.html` qua **Live Server** (khuyến nghị dùng HTTP server vì ES Module `type="module"`).
2. Nhấn nút **Chi tiết** trên từng thẻ để mở hộp thoại động và nhấn các mục Accordion bên dưới để kiểm tra chế độ đóng mở độc quyền.

## Kiểm thử (Test Cases)

- Nhấn **Chi tiết** trên cả 3 địa danh → hộp thoại `#md` hiển thị đúng tên và lịch trình/giá vé riêng của từng nơi, bấm **Đóng** hoặc phím `Esc` đóng hộp thoại mượt mà.
- Nhấn mục **Chi phí dự kiến** → tự mở ra đồng thời tự đóng mục **Kinh nghiệm du lịch**.
- Thu nhỏ màn hình: 3 cột (`>= 1024px`), 2 cột (`576px–1023px`), 1 cột (`< 576px`).

## Công nghệ sử dụng

- HTML5 (`<dialog>`, `<details>`/`<summary>`, Inline SVG)
- Bootstrap 6 (`6.0.0-alpha.2`, Dialog & Accordion)
- CSS3 & JavaScript ES Module (`show.bs.dialog`)

## Tác giả (Author)

- **Sinh viên**: Trịnh Đình Tuấn
- **Mã sinh viên**: 2551271232
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: https://github.com/tdtuan2007/cse122-2551271232
