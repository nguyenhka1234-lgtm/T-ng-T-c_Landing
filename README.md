# Trang giới thiệu sản phẩm Tông Tốc: hướng dẫn dùng

Trang cuộn dọc kể câu chuyện Tông Tốc ONE từ ý tưởng tới ra mắt, dùng để thuyết trình 20 phút cho báo cáo Product Management của nhóm. Theo brand kit v3.0.

## Mở trang
- Double-click `index.html` (Chrome hoặc Edge). Không cần mạng, không cần cài gì thêm.
- Mang theo cả thư mục `TongToc-Slide-Landing`, vì trang cần thư mục `assets`.
- Trên máy chiếu, nhấn **F** để vào toàn màn hình.
- Bản dự phòng:
  - PDF của trang: `shots/landing/TongToc-Landing.pdf`, 23 trang, mỗi đoạn bắt đầu một trang, khổ 1440 x 1000 px.
  - Bộ slide 20 trang bản cũ: `slides.html` (mở bằng double-click như trên), PDF ở `shots/TongToc-Slides.pdf`.

## Phím khi thuyết trình

| Phím | Tác dụng |
|---|---|
| → · Space · PageDown | Tới điểm dừng kế tiếp: đầu đoạn sau, hoặc cuộn thêm một màn hình nếu đoạn đang xem còn nội dung bên dưới |
| ← · Shift + Space · PageUp | Lùi về điểm dừng trước |
| 1 đến 6 | Nhảy tới đầu chương 1 đến 6 |
| Home · End | Đầu trang, cuối trang |
| F | Toàn màn hình |
| N | Bật/tắt ghi chú người nói (góc trên bên phải) |
| T | Bật/tắt đồng hồ (góc dưới bên trái) |
| Shift + T | Đặt lại đồng hồ |
| Esc | Đóng ghi chú |

- Bút trình chiếu (clicker) thường gửi PageUp/PageDown nên dùng được ngay.
- Vẫn cuộn tự do bằng chuột, touchpad hoặc vuốt. Thanh trên cùng gạch chân chương đang xem và có vạch tiến độ mảnh.
- Đoạn "Four fears, four promises" được ghim: ảnh dép đứng yên bên trái và đổi góc chụp theo nỗi sợ đang ở giữa màn hình. Mỗi lần nhấn → là sang một nỗi sợ.
- Ghi chú người nói hiện tên đoạn đang xem, lời nói của đoạn đó và tên đoạn kế tiếp.
- Nếu máy chiếu để chế độ **nhân bản màn hình** (duplicate), khán giả cũng thấy ghi chú và đồng hồ. Chỉ bật N và T khi tập, hoặc khi để chế độ **mở rộng** (extend).

### Mốc thời gian của đồng hồ
Đồng hồ tự chạy khi rời phần mở đầu. Nó so với mốc của chương đang trình bày. Khi quá mốc, đồng hồ đổi màu và hiện số thời gian vượt.

| Phần | Xong trước |
|---|---|
| Mở đầu | 01:00 |
| 01 Idea | 03:00 |
| 02 Market | 05:30 |
| 03 Proof | 08:30 |
| 04 Product | 12:00 |
| 05 Launch | 16:00 |
| 06 Control | 19:00 |
| Kết, hỏi đáp | 20:00 |

## Điện thoại và tablet
- Dưới 960 px: các khối xếp một cột, đoạn ghim bỏ ghim và mỗi nỗi sợ có ảnh riêng.
- Dưới 720 px: thanh chương thành dải cuộn ngang, chương đang xem tự căn giữa. Gantt xếp dọc, mỗi việc một hàng.
- Tắt JavaScript trang vẫn đọc đủ từ trên xuống (chỉ mất các hiệu ứng, phím tắt, ghi chú và đồng hồ).

## Sửa nội dung
- Mỗi đoạn là một khối `<section class="beat" id="...">` trong `index.html`. Thứ tự: `top` (mở đầu), `ideas`, `charter`, `runners`, `fears`, `concepts`, `tested`, `price`, `promises`, `design`, `anatomy`, `road-test`, `strategy`, `fear-promise`, `mix`, `big-idea`, `roadmap`, `market-test`, `watch`, `budget`, `close`.
- Ghi chú người nói của đoạn nằm trong `<aside class="notes">` ngay trong đoạn đó.
- Số của biểu đồ ghi trong thuộc tính `style`, ví dụ `style="--v:4.20"`, ngay cạnh con số in ra. Sửa số thì sửa cả hai chỗ, rồi chạy kiểm tra số liệu (bên dưới).
- Màu và font nằm ở `assets/css/tokens.css`, chỉ gồm 10 màu của brand kit. Không thêm màu mới.
- Thông điệp IMC và slogan "NHẸ ĐỂ BỨT TỐC" giữ tiếng Việt. Các chữ khác là tiếng Anh.
- Trang không dùng dấu gạch ngang trong chữ: khoảng số viết "1 to 3", thông điệp IMC viết "Ôm chắc. Thoáng chân. Chạy tới!" (báo cáo ghi "Ôm chắc – Thoáng chân – Chạy tới!"). Muốn giữ đúng dấu như báo cáo thì sửa 2 chỗ trong đoạn `big-idea`.

## Kiểm tra sau khi sửa

| Lệnh (chạy trong thư mục này) | Kiểm tra gì |
|---|---|
| `py tools/check_numbers.py` | Mọi con số trên trang, trong ghi chú và trong mô tả ảnh có trong báo cáo EN hoặc model Python. Biểu đồ khớp con số in cạnh. Hai thước mốc (tháng, tuần) khớp các khoảng trong báo cáo |
| `node tools/cdp.mjs audit` | Tràn ngang, chữ đè nhau, tương phản ở 390, 820, 1024, 1440, 1920 px. Phím đi hết các đoạn. Đoạn ghim đổi đủ 4 ảnh. Số chữ mỗi màn hình |
| `node tools/cdp.mjs nojs shots/landing/nojs-1440.png 1440` | Tắt JavaScript: chữ, biểu đồ và ảnh vẫn hiện đủ |
| `node tools/cdp.mjs page shots/landing/page-390.png 390 mobile` | Chụp nguyên trang (thêm `mobile` để giả lập điện thoại) |
| `node tools/cdp.mjs beats shots/landing/b1440 1440 900` | Chụp từng đoạn đúng vị trí dừng khi thuyết trình (thêm id để chụp vài đoạn) |
| `node tools/cdp.mjs pdf shots/landing/TongToc-Landing.pdf` | Xuất lại PDF dự phòng |

- `tools/cdp.mjs` điều khiển Chrome qua DevTools nên giả lập đúng kích thước điện thoại. Chrome headless trên Windows không cho cửa sổ hẹp hơn 500 px nên các công cụ chụp thông thường cho ảnh "390 px" bị cắt mép.
- Bản slide cũ dùng `tools/cdp-slides.mjs` (cùng cách dùng như trước). `check_numbers.py` giờ chỉ quét `index.html`.

## Cấu trúc

```
index.html                 trang cuộn dọc, 21 đoạn và ghi chú người nói
slides.html                bộ slide 20 trang bản cũ (dự phòng)
assets/css/tokens.css      màu, font, khoảng cách (brand kit v3.0), dùng chung cho hai bản
assets/css/fonts.css       font nhúng sẵn (Archivo, Be Vietnam Pro, giấy phép OFL)
assets/css/site.css        bố cục, thành phần, responsive, bản in của trang
assets/js/site.js          điều hướng, nhảy đoạn, đoạn ghim, hiện dần, ghi chú, đồng hồ
assets/css/flow.css, deck.css, assets/js/deck.js    chỉ dùng cho slides.html
assets/img/                logo nền trong suốt, ảnh dép, hình báo cáo
tools/                     script tạo ảnh, font, kiểm tra, chụp, xuất PDF
shots/landing/             ảnh chụp kiểm tra và PDF dự phòng của trang
```

## Lưu ý về số liệu
Trang chỉ dùng số của báo cáo. Các số trên poster mẫu của brand kit và trên mockup (599.000đ giảm 33%, 890.000đ, nặng 118 g hoặc 215 g, size 36 đến 45, độ bám 0,82, đổi size 30 ngày) **không dùng** vì khác báo cáo.

Trang có tên và MSSV của 6 thành viên, nên chỉ đưa lên mạng khi cả nhóm đồng ý.
