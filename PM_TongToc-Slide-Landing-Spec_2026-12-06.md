# Spec landing page dạng slide: Tông Tốc (thuyết trình 20 phút)

- **Ngày:** 06/12/2026
- **Trạng thái:** Bản slide đã dựng theo Phần 1–4 (ghi chú ở mục 5). Ngày 07/12/2026 thiết kế lại thành trang giới thiệu sản phẩm cuộn dọc theo kế hoạch đã duyệt (Phần 6). Bản slide giữ tại `slides.html`.
- **Nguồn nội dung:** báo cáo bản tiếng Anh `_Bài làm\TongToc-Report\PM_TongToc-Part1-3-Report_2026-11-08.docx`
- **Brand:** `Product Management\brand-kit new.png` (v3.0)
- **Thư mục dựng trang:** `_Design\TongToc-Slide-Landing\`

## 0. Quyết định đã chốt

| Hạng mục | Quyết định |
|---|---|
| Mục đích | Thuyết trình 20 phút trước lớp hoặc giảng viên. Ít chữ, chữ lớn, điều khiển bằng bàn phím |
| Ngôn ngữ | Chữ trên slide bằng tiếng Anh. Giữ tiếng Việt cho thông điệp IMC (key message, big idea, câu mẫu từng giai đoạn, tên chiến dịch, hashtag) và slogan "NHẸ ĐỂ BỨT TỐC". Các đoạn tiếng Việt gắn `lang="vi"` |
| CTA | Không có CTA ra ngoài, không mã QR, không link báo cáo |
| Nền tảng | HTML tĩnh + CSS + JavaScript thuần. Mở bằng double-click, chạy offline |
| Số liệu | Chỉ lấy từ báo cáo. Mỗi số lớn hoặc biểu đồ có dòng nguồn nhỏ, ví dụ "Source: Table 30" |

---

## Phần 1. Plan landing page dạng slide (bản cập nhật)

### 1.1. Thay đổi so với bản đã duyệt
Sau khi đối chiếu mục lục và các bảng của báo cáo, một số slide được sắp lại cho đúng chỗ nội dung nằm trong báo cáo. Vẫn là 20 slide, thời gian từng phần giữ nguyên.

| # | Bản đã duyệt | Bản cập nhật | Lý do |
|---|---|---|---|
| 1 | Part 1 có 3 slide | 2 slide: S3 khởi nghiệp và chọn ý tưởng, S4 PIC | Part 1 chỉ có 2 phút |
| 2 | Part 2 có 2 slide, Hình 1 làm bản đồ thị trường | 3 slide: S5 cơ hội, S6 bốn nỗi sợ, S7 concept | Hình 1 là "Type of new product" (mục 1.4). Bốn nỗi sợ (Bảng 14–15) thuộc giai đoạn 2 chứ không thuộc giai đoạn 3 |
| 3 | Hình 4 nằm ở slide concept | Hình 4 nằm ở S9 (giá và NPV) | Hình 4 là định vị giá, thuộc mục 3.3.6 |
| 4 | Product protocol nằm ở Part 4 | S10 protocol và House of Quality nằm ở Part 3 | Bảng 39–41 thuộc mục 3.3.7–3.3.8 |
| 5 | Bìa ghi "a running sandal built in one piece" | "a running sandal for 5–10 km runs" | Mẫu cuối có 7 bộ phận (Bảng 47) |
| 6 | Ảnh sản phẩm "cắt nền" | Giữ nguyên nền trắng của ảnh, đặt trong thẻ trắng | Brand kit ghi rõ "không cắt nền" |

### 1.2. Nguyên tắc trình bày
- 20 slide, trung bình 1 phút mỗi slide. Mỗi slide có đúng 1 ý và 1 con số hoặc 1 hình lớn.
- Tiêu đề tối đa 8 từ, tối đa 4 dòng nội dung, mỗi dòng tối đa 12 từ. Phần còn lại đưa vào ghi chú người nói.
- Tiêu đề hai tông: vế đầu màu Navy, vế sau màu Azur Deep (dấu "/" trong danh sách dưới đây là chỗ đổi màu).
- Desktop: khung 16:9 cố định, mỗi lần 1 slide, chuyển ngang. Điện thoại và tablet dọc: cuộn dọc, mỗi slide là 1 khối.
- Chuyển slide 360 ms, nội dung hiện lần lượt cách nhau 60 ms. Tắt hiệu ứng khi hệ điều hành bật chế độ giảm chuyển động.

### 1.3. Phân bổ thời gian

| Phần | Slide | Phút | Mốc cộng dồn |
|---|---|---|---|
| Mở đầu | S1–S2 | 1 | 01:00 |
| 1. Idea and PIC | S3–S4 | 2 | 03:00 |
| 2. Opportunity and concepts (giai đoạn 1–2) | S5–S7 | 2,5 | 05:30 |
| 3. Concept evaluation (giai đoạn 3) | S8–S10 | 3 | 08:30 |
| 4. Product development (giai đoạn 4) | S11–S13 | 3,5 | 12:00 |
| 5a. Launch strategy | S14–S16 | 4 | 16:00 |
| 5b. Launch control and quality | S17–S19 | 3 | 19:00 |
| Kết | S20 | 1 | 20:00 |

### 1.4. Chi tiết 20 slide
Chữ trong ngoặc kép là chữ hiện trên slide. Tiêu đề là đề xuất, nhóm sửa được.

**S1. Cover** (nền sky ramp phía trên, chuyển dần sang trắng phía dưới, như trang bìa brand kit)
- Eyebrow: "PRODUCT MANAGEMENT · GROUP REPORT" (tên môn cần nhóm xác nhận)
- Title: "NHẸ ĐỂ / BỨT TỐC" (slogan, giữ tiếng Việt)
- Sub: "Tông Tốc ONE: from idea to launch plan". Dòng phụ: tên nhóm, thành viên, ngày (nhóm cung cấp)
- Visual: lockup chính góc trên trái. Ảnh dép góc 3/4 trong vùng trắng bên phải. Dải 8 màu mảnh phía dưới
- CTA: nút "Start →". Chưa hiện chấm tiến độ

**S2. Agenda** (nền Chalk)
- Title: "SIX PARTS, / 20 MINUTES"
- Nội dung: 6 thẻ: 01 Idea and PIC · 02 Opportunity and concepts · 03 Concept evaluation · 04 Product development · 05 Launch strategy · 06 Launch control and quality, mỗi thẻ ghi số phút. Bấm thẻ để nhảy tới phần đó
- Visual: thanh thời gian 20 phút chia theo phút từng phần

**Part 1. Idea and PIC**

**S3. "FIVE IDEAS, / ONE SANDAL"**
- Six Marketing students, design and brand ownership, outsourced production (Bảng 1)
- VRIN screening of five ideas, three shortlisted (Bảng 2)
- Weighted score: Thong Sandal 3.85, Scent of You 3.40, AI Glasses 2.95 (Bảng 4)
- New product type: existing technology, new demand (Hình 1)
- Visual: 3 thanh điểm ngang trên thang 0–5, ma trận 2×2 nhỏ vẽ lại từ Hình 1

**S4. "ONE CHARTER, / FOUR GOALS"**
- Fit: springy step, heel hold, no toe chafing, fast drying, cool feet at a fair price (Bảng 5)
- Goals for year 1: about 510 pairs, 30% awareness in running clubs, 3 online channels and expos of 3 major races, positive cash flow from year 2 (Bảng 6)
- Roadmap: months 1–3, 4–6, 7–9, 10–12 (Bảng 7)
- Visual: 4 thẻ mục tiêu và dải lộ trình 4 chặng

**Part 2. Opportunity and concepts**

**S5. "MORE RUNNERS, / A MISSING MIDDLE"**
- 38.2% of Vietnamese exercise regularly in 2025, up from 34.4% in 2020 (Bảng 8)
- About 18% of VnExpress Marathon runners are under 30 (Bảng 8)
- Running sandals: Goya 249,000–1,099,000 VND, Ving NIRUN 2.0 about 3.5 million VND (Bảng 12)
- Visual: 2 thẻ số lớn và thang giá theo thang log, khoảng giữa để trống làm điểm nhấn
- Ghi chú người nói: cơ hội kép (Bảng 9), hồ sơ đối thủ (Bảng 13). Số Strava 3,5 lần là số toàn cầu, phải nói rõ nếu dùng

**S6. "FOUR FEARS / BEFORE THE FIRST STEP"**
- Sliding when wet 4.20 · toe chafing 4.15 · tired legs 4.11 · slipping off 4.08 (Bảng 15)
- Top needs: no chafing 4.41, durability 4.39, wet grip 4.36, fair price 4.35 (Bảng 19)
- Visual: biểu đồ chấm trên thang 1–5 cho 4 nỗi sợ, kèm nhãn % chọn 4–5 (72–78%)

**S7. "FIVE CONCEPTS, / ONE GAP"**
- Five concepts: molded thong, heel cup, modular, slide, smart (Bảng 16)
- Scored on security, comfort, cushioning, traction and feasibility (Bảng 20–21)
- Visual: thẻ ảnh concept (Hình 2) và 1 bản đồ khoảng trống vẽ lại từ Bảng 21, tô nổi Concept 2
- Lưu ý khi dựng: đọc lại điểm trung bình Bảng 20 trực tiếp từ báo cáo

**Part 3. Concept evaluation**

**S8. "TESTED WITH / 95 RUNNERS"**
- Sample: 78% aged 18–24, 81% in Ho Chi Minh City, 68% run under 5 km (Bảng 23)
- Concept 2 preferred by 45 respondents, Concept 1 by 29 (Bảng 24)
- At 590,000 VND: trial 14.3%, repeat 19.9% (Bảng 25)
- A-T-A-R: 16,447 → 30% aware → 14.3% trial → 60% available → ×1.20 → 508 pairs in year 1 (Bảng 30)
- Visual: phễu 5 bậc. Số trung gian (4,934 aware, 707 trial, 424 buyers) tính từ Bảng 30, ghi "calculated from Table 30"

**S9. "THE PRICE / THAT PAYS BACK"**
- NPV by price: 490,000 → 144.5 · 590,000 → 91.8 · 690,000 → −46.8 · 790,000 → −145.2 million VND (Bảng 32)
- Chosen: 590,000 VND, contribution 311,091 VND per pair (Bảng 33)
- Concept 2 NPV 91.8 million VND, payback in year 4. Concept 1 NPV −194.7 million VND (Bảng 34–35)
- Visual: cột phân kỳ âm dương theo 6 mức giá, tô nổi 590,000. Bản đồ định vị giá nhỏ vẽ lại từ Hình 4
- Ghi chú người nói: lý do chọn 590,000 thay vì 490,000 lấy đúng từ mục 3.3.5, không tự suy luận. Concept 1 thắng ở full screen (Bảng 26–27) nhưng NPV âm

**S10. "PROMISES / WE CAN MEASURE"**
- 200–230 g per sandal · layer bond ≥ 3.5 N/mm · wet friction ≥ 0.45 (Bảng 39, 45)
- Stability and comfort ≥ 4.2/5 · variable cost ≤ 120,000 VND · gross margin ≥ 55% (Bảng 39)
- House of Quality links runner needs to these targets (Bảng 40–41)
- Visual: lưới 3×2 thẻ số lớn

**Part 4. Product development**

**S11. "FROM CONCEPT / TO FINAL DESIGN"**
- Strap → molded EVA upper · heel cup → rotating TPR strap · open toe → toe guard (Bảng 42)
- Plate sole → soft EVA footbed, high-density EVA midsole, deep-lug outsole (Bảng 42)
- Three benefits: secure hold, cushioning, durable wet grip (Bảng 43)
- Visual: ảnh dép lớn trong thẻ trắng và danh sách "before → after"

**S12. "SEVEN PARTS, / FIVE CHUNKS"**
- 7 components: upper, footbed, heel strap, pivot, midsole, outsole, toe guard (Bảng 47)
- 5 chunks and 4 interactions, each with a test (Bảng 44–45)
- Visual: sơ đồ lớp vẽ lại bằng SVG nhãn tiếng Anh (thay cho Hình 5 đang có nhãn tiếng Việt) và ảnh đế ngoài

**S13. "READY / FOR THE ROAD TEST"**
- CAD drawing and renders (Hình 6)
- Use test plan: at least 15 runners, 2 weeks, pass at 4.2/5 (Bảng 48)
- Packaging and logo (Hình 9, Hình 11)
- Visual: 3 thẻ ảnh (bản vẽ, ảnh minh họa chạy, hộp) và logo

**Part 5a. Launch strategy**

**S14. "FOUR FEARS, / FOUR PROMISES"**
- Product: bảng 4 dòng fear → design → proof (Bảng 51)
- Price: 590,000 VND including VAT, no list-price discount, gifts only. 44% accept 590,000 VND or more (Bảng 32)
- Place: marketplaces 72%, sports stores 51%, brand website 24% (Bảng 23)
- Visual: bảng 4 dòng và 3 thẻ nhỏ Price, Place, Promotion

**S15. Big idea và IMC (thông điệp giữ tiếng Việt)**
- Kicker: "Chạy Thử Tông Tốc". Title: "4 NỖI SỢ, / 10 CÂY SỐ"
- Key message: "Ôm chắc – Thoáng chân – Chạy tới!"
- 5 chặng (nhãn tiếng Anh, thông điệp tiếng Việt, theo Bảng 55):
  - Trigger, weeks 1–3: "Dép tông quen thuộc, chạy được 10 cây số?"
  - Experience, weeks 4–8: "Tuột? Rát? Xỏ vào, chạy thử rồi nói."
  - Experience, weeks 9–13: "Trượt? Mỏi? Chạy cùng nhóm, xem thật."
  - Amplify, weeks 14–17: "Lô khởi đầu đã tới tay runner. Ôm chắc – Thoáng chân – Chạy tới!"
  - Amplify, weeks 18–26: "Chạy xong, xả nước là sạch. Tông là Tốc!"
- Dòng cuối: "IMC budget 130 million VND: pre-order 80, launch 50" (Bảng 57–58)
- Không có dòng dịch tiếng Anh trên slide. Nghĩa tiếng Anh để trong ghi chú người nói

**S16. "THE ROAD / TO LAUNCH"**
- Awareness 30% · trial 14.3% · availability 60% · repeat 19.9%, mỗi chỉ số kèm 1 yêu cầu (Bảng 60)
- If awareness reaches only 20%: about 339 pairs (mục 3.5.2)
- Visual: Gantt 12 tháng vẽ lại bằng màu brand, vạch ra mắt ở tháng 10 (Hình 13)

**Part 5b. Launch control and quality**

**S17. "TEST SMALL, / DECIDE FAST"**
- Three waves: online pre-order, club pilot, expo. 290-pair test lot, 80 million VND (Bảng 62)
- Go: 7 of 9 metrics, defects and contribution must pass → launch lot of about 350 pairs
- Adjust: 5–6 metrics → 4 more weeks. Stop: under 5 or defects above 4% → back to Phase 4 (Bảng 63, 65)
- Visual: 3 cột đợt và 3 thẻ cửa quyết định (Volt, Azur, Slate, không dùng đỏ hay cam)

**S18. "WATCH THE NUMBERS, / GUARD THE QUALITY"**
- Top risk: year-1 cash flow −82.0 million VND, 771 pairs needed to cover fixed cost (Bảng 66)
- Quality triggers: defects above 3% → stop shipping, 100% QC, one-for-one warranty within 72 hours (Bảng 67)
- Tracking: A < 20%, T < 8%, Av < 50%, R < 15%, contribution < 80 million at T+6 weeks (Bảng 68)
- Contingency fund 36 million VND, after-action review at T+12 weeks
- Visual: biểu đồ bullet cho 5 chỉ số (đường kế hoạch và ngưỡng kích hoạt)

**S19. "EVERY VND / HAS A TASK"**
- 240 million VND = market test 80 + IMC launch 50 + contingency 36 + operations 74 (Bảng 73)
- KPIs: ~508 pairs, NPS ≥ 40, first-pass inspection ≥ 98% (Bảng 70)
- CAC about 391,000 VND, marketing cost per pair about 327,000 VND, year-1 ROMI about −4.8% (Bảng 75)
- Visual: 1 thanh ngang xếp chồng 240 triệu và 3 thẻ số lớn

**S20. "THANK YOU, / QUESTIONS?"** (nền navy, điểm Volt)
- 3 ý rút ra:
  - "Four runner fears shaped every design choice"
  - "Concept 2 at 590,000 VND returns NPV 91.8 million VND"
  - "Launch is tested small and controlled by clear triggers"
- Tên nhóm và thành viên
- Chỉ có nút "Back to start" (phím Home). Không CTA, không QR, không link

---

## Phần 2. Section mapping

### 2.1. Section landing page → slide

| Section | Slide | Ghi chú |
|---|---|---|
| Hero | S1 | Slogan, ảnh dép, logo |
| Agenda / overview | S2 | Thẻ bấm được để nhảy phần |
| Context / problem | S3, S5, S6 | Khởi nghiệp, thị trường, nỗi sợ của runner |
| Methodology | S3, S8, S9, S17 | VRIN và chấm điểm, concept test và A-T-A-R, NPV, thiết kế market test |
| Key findings | S6, S8, S9 | Nỗi sợ, tỷ lệ dùng thử và mua lại, NPV theo giá |
| Solution / product | S10, S11, S12, S13 | Protocol, mẫu cuối, bộ phận, prototype |
| Strategy | S4, S14, S15, S16 | PIC, 4Ps, IMC, lịch triển khai |
| Results / control plan | S17, S18, S19 | Market test, quản trị ra mắt và chất lượng, KPI và ngân sách |
| Visual highlights | S1, S11, S13, S15 | Ảnh sản phẩm, render, dải IMC |
| FAQ | S20 | Hỏi đáp. Tùy chọn: 3 slide dự phòng (bảng NPV, KPI, ngân sách đầy đủ), không tính vào 20 phút, mặc định không làm |
| CTA footer | Mọi slide | Không có CTA. Dải chân navy cố định: slogan bên trái, "TÔNG TỐC · 08 / 20" bên phải |

### 2.2. Bảng dựng từng slide

| Slide | Section | Component | Nguồn trong báo cáo | Ảnh hoặc hình |
|---|---|---|---|---|
| S1 | Hero | `Hero` | – | lockup chính, ảnh dép 3/4 |
| S2 | Agenda | `AgendaCards`, `TimeBar` | Dàn ý 6 phần | – |
| S3 | Context, method | `ScoreBars`, `Matrix2x2` | 1.1–1.4, Bảng 1–4, Hình 1 | – |
| S4 | Strategy | `GoalCards`, `RoadmapStrip` | 2.2–2.4, Bảng 5–7 | – |
| S5 | Context | `StatCard`, `PriceLadder` | 3.1, Bảng 8, 12 | – |
| S6 | Key finding | `DotPlot` | 3.2.1, 3.2.3, Bảng 15, 19 | – |
| S7 | Context | `ImageCard`, `GapMap` | 3.2.2–3.2.5, Bảng 16, 20–21, Hình 2–3 | Hình 2 |
| S8 | Method, finding | `FunnelSteps` | 3.3.1, 3.3.3, Bảng 23–25, 30 | – |
| S9 | Finding | `DivergingBars`, `PriceMap` | 3.3.5–3.3.6, Bảng 32–35, Hình 4 | – |
| S10 | Solution | `StatCard` ×6 | 3.3.7–3.3.8, Bảng 39–41, 45 | – |
| S11 | Solution | `ProductCallouts`, `BeforeAfter` | 3.4, Bảng 42–43 | ảnh dép 3/4 |
| S12 | Solution | `LayerDiagram` | 3.4.2–3.4.4, Bảng 44–47, Hình 5 | ảnh đế ngoài |
| S13 | Visual highlight | `ImageCard` ×3 | 3.4.5–3.4.8, Bảng 48, Hình 6, 7, 9, 11 | Hình 6, 7, 9 |
| S14 | Strategy | `FearPromiseTable`, `MiniCard` | 3.5.1, Bảng 23, 32, 51 | – |
| S15 | Strategy | `StageBand` | 3.5.1, Bảng 55, 57–58 | – |
| S16 | Strategy | `GanttSVG`, `ReqChips` | 3.5.2–3.5.3, Bảng 60, Hình 13 | – |
| S17 | Control | `WaveColumns`, `GateCards` | 3.5.4, Bảng 62–65 | – |
| S18 | Control | `BulletChart`, `TriggerCard` | 3.5.5, Bảng 66–69 | – |
| S19 | Control | `StackedBar`, `StatCard` | 3.5.6–3.5.7, Bảng 70–75 | – |
| S20 | FAQ | `Closing` | Tổng hợp | lockup trắng |

### 2.3. Thành phần dùng chung trên mọi slide
- **Eyebrow** trên cùng: trái "TÔNG TỐC · CONCEPT EVALUATION" (tên phần), phải "PART 03". Giống tiêu đề trang của brand kit.
- **Dải chân navy**: trái "NHẸ ĐỂ BỨT TỐC" (vế "BỨT TỐC" màu Volt), phải "TÔNG TỐC · 08 / 20".
- **Thanh tiến độ** mảnh màu Azur ở mép trên. **6 chấm phần** cạnh số trang.
- **Dòng nguồn** dưới mỗi biểu đồ: "Source: Table 30, group report" (Slate, nhỏ).

---

## Phần 3. Stack, plugin, skill

### 3.1. Nền tảng: HTML tĩnh tự dựng
- Một trang `index.html`, CSS và JavaScript thuần, không framework, không no-code, không template.
- Lý do:
  - Đúng nhu cầu một trang trình chiếu, không cần build hay hosting.
  - Chạy được bằng double-click và không cần mạng, nên an toàn khi máy lớp học không có internet.
  - Kiểm soát từng pixel theo brand kit.
  - Trên điện thoại, bố cục tự xếp lại thành cột dọc thay vì thu nhỏ cả slide.
- Không dùng Reveal.js: thư viện này thu nhỏ nguyên slide trên điện thoại nên chữ quá nhỏ, và phải tải về hoặc gọi CDN.

### 3.2. Ràng buộc kỹ thuật khi mở bằng file://
- Chỉ dùng script thường (`<script src>`), không dùng ES module, không `fetch()`, vì Chrome chặn hai thứ này khi mở file trực tiếp.
- Số liệu nạp bằng file `data.js` gán vào biến toàn cục, không dùng file JSON.
- Font nhúng dạng base64 trong `fonts.css` để chắc chắn hiện đúng khi mở offline.

### 3.3. Cấu trúc thư mục

```
_Design/TongToc-Slide-Landing/
  index.html                  20 thẻ <section class="slide">
  assets/css/tokens.css       màu, font, khoảng cách theo brand kit
  assets/css/fonts.css        font nhúng base64 (sinh bằng công cụ)
  assets/css/deck.css         khung 16:9, bố cục slide, dải chân, điều hướng
  assets/css/flow.css         bố cục cuộn dọc cho màn hình nhỏ và bản in
  assets/js/data.js           số liệu xuất từ model Python, kèm số bảng nguồn
  assets/js/charts.js         vẽ biểu đồ SVG từ data.js
  assets/js/deck.js           điều hướng, tiến độ, đồng hồ, ghi chú
  assets/img/                 logo, ảnh dép, hình báo cáo (WebP + PNG dự phòng)
  tools/export_data.py        đọc phase3_model.py và phase5_model.py, ghi data.js
  tools/prepare_assets.py     cắt ảnh, tách nền logo, xuất WebP
  tools/build_fonts.py        nhúng font vào fonts.css
  tools/shoot.py              chụp màn hình 5 kích thước, xuất PDF dự phòng
```

### 3.4. Thư viện và plugin cho trang

| Hạng mục | Chọn | Vai trò |
|---|---|---|
| Slide / storytelling | `deck.js` tự viết (khoảng 300 dòng) | Khung 16:9 co theo màn hình, phím tắt, vuốt, hash `#/8` giữ vị trí khi tải lại, hiện từng bước, chấm phần, chuyển sang cuộn dọc trên màn hình nhỏ |
| Animation | CSS transition + Web Animations API có sẵn | Trượt và mờ khi chuyển slide, hiện lần lượt, đếm số, vẽ cột. Không cần GSAP, Lottie hay Framer Motion |
| Biểu đồ | SVG tự vẽ trong `charts.js` | Biểu đồ chấm, phễu, cột phân kỳ, Gantt, bullet, thanh xếp chồng. Nét sắc trên máy chiếu và bản in, đúng màu brand |
| Ràng buộc dữ liệu | `tools/export_data.py` | Lấy số trực tiếp từ `phase3_model.py` và `phase5_model.py` (cùng nguồn với báo cáo) nên không lệch. Số của Part 1–2 nhập tay từ báo cáo, mỗi số kèm khóa `ref: "Table 8"` |
| Form / CTA tracking | Không dùng | Không có CTA. Không gắn analytics, webhook hay form, trang không gửi request ra ngoài |
| SEO | Tối thiểu | `title`, `meta description`, `lang="en"`, favicon từ mark. Không ưu tiên SEO vì trang dùng để trình chiếu |
| Performance | Pillow (đã cài) | Ảnh WebP chất lượng 82 kèm PNG dự phòng. Tổng dung lượng dưới 5 MB |
| Font | Archivo 800 Italic, Be Vietnam Pro 400/500/600/700 (Google Fonts, giấy phép OFL) | Tự lưu trong thư mục, bộ ký tự latin và vietnamese |

### 3.5. Plugin và skill của Claude dùng khi dựng

| Skill | Dùng ở bước | Vai trò |
|---|---|---|
| `landing-page` (skill của bạn) | Toàn bộ quá trình dựng | Quy trình chính: lấy các trang brand kit làm ảnh mẫu, chụp màn hình, so sánh, sửa đến khi đạt, kiểm responsive |
| `hallmark:hallmark` | Đầu tiên, trước khi viết CSS | Chốt nhịp bố cục, thang chữ, chuyển động để trang trông được thiết kế chứ không giống template. Luôn chịu ràng buộc của brand kit |
| `dataviz` | Khi vẽ biểu đồ | Chọn dạng biểu đồ, nhãn trực tiếp, độ tương phản, dùng bảng màu brand thay bảng màu mặc định |
| `playwright-cli` | Kiểm tra | Chụp 5 kích thước màn hình, thử phím tắt, xuất PDF 16:9 dự phòng |
| `unslop:unslop` | Vòng soát cuối | Soát khoảng cách, icon, chữ, chi tiết. Không xóa những yếu tố brand kit quy định (nhãn in hoa giãn chữ, sky ramp, tiêu đề hai tông) dù skill coi đó là dấu hiệu "AI" |
| `astryx:astryx` | Không dùng | Là design system riêng, sẽ đè lên brand kit Tông Tốc |
| hairline (npm) | Không dùng | Hình isometric nét mảnh không thuộc hệ đồ họa brand (speed blade, bars, sky ramp) |

### 3.6. Design tokens (lấy từ brand kit v3.0)

| Token | Giá trị | Dùng cho |
|---|---|---|
| `--navy` | #1C2D6B | Tiêu đề vế đầu, dải chân, nền slide tối |
| `--azur` | #0293FC | Khối màu lớn, thanh tiến độ, cột biểu đồ. Không làm chữ nhỏ trên nền trắng |
| `--azur-deep` | #0164EB | Tiêu đề vế sau, chữ nhấn, viền focus |
| `--volt` | #B3E60B | Điểm nhấn nhỏ (chấm, vạch, nền nhãn chữ Ink). Không làm chữ trên nền sáng |
| `--ink` | #0E1420 | Chữ thân. Không đặt sát khối Navy |
| `--sky` | #A9CBE4 | Sky ramp, chữ phụ trên nền navy |
| `--slate` | #566578 | Chữ phụ, dòng nguồn, nhãn |
| `--mist` | #DDE8EF | Viền thẻ, đường lưới |
| `--chalk` | #F2F7FA | Nền slide phụ, viền ngoài khung 16:9 |
| `--paper` | #FFFFFF | Nền chính (khoảng 50% diện tích) |
| Font tiêu đề | Archivo 800 Italic, in hoa | 88 px (bìa 160 px), giãn dòng 0,95 |
| Font thân | Be Vietnam Pro 400/500/600 | 28–32 px, giãn dòng 1,4 |
| Nhãn, eyebrow | Be Vietnam Pro 600, in hoa, giãn chữ 0,14em | 18 px |
| Số lớn | Archivo 800 Italic | 140–200 px, Navy hoặc Azur Deep |
| Khung slide | 1920 × 1080 logic | Lề 96 px, lưới 12 cột, rãnh 32 px, dải chân 88 px |
| Khoảng cách | 8, 16, 24, 32, 48, 64, 96, 128 px | Thang 8 |
| Thẻ | Nền Paper, viền 1 px Mist, bo góc 16 px, đệm 32 px | Không đổ bóng màu |
| Chuyển động | 360 ms, cubic-bezier(0.2, 0.8, 0.2, 1), lệch 60 ms | Tắt khi giảm chuyển động |

### 3.7. Responsive

| Màn hình | Ví dụ | Chế độ |
|---|---|---|
| Rộng ≥ 1024 px và nằm ngang | Laptop 1366×768, máy chiếu 1920×1080 hoặc 1024×768, iPad ngang | Khung 16:9, mỗi lần 1 slide, co theo màn hình, viền ngoài màu Chalk |
| Rộng < 1024 px hoặc dựng dọc | iPad dọc 820×1180, điện thoại 390×844 | Cuộn dọc. Lưới 3 cột thành 1 cột, bảng thành thẻ theo dòng, Gantt cuộn ngang, dải IMC thành timeline dọc. Dải chân thay bằng thanh nhỏ trên cùng (tên phần và tiến độ) |
| In hoặc PDF | Ctrl+P, Playwright | Mỗi slide 1 trang 16:9, tắt hiệu ứng, hiện đủ các bước |

### 3.8. Điều khiển khi thuyết trình

| Phím | Tác dụng |
|---|---|
| → · Space · PageDown | Bước tiếp hoặc slide tiếp |
| ← · PageUp | Lùi lại |
| Home · End | Slide đầu, slide cuối |
| 1–6 | Nhảy tới đầu phần 1–6 |
| F | Toàn màn hình |
| N | Bật/tắt ghi chú người nói (bảng trượt từ dưới lên) |
| T | Bật/tắt đồng hồ: thời gian đã nói và mốc của phần hiện tại. Quá mốc thì đổi nền Azur Deep và hiện "+0:30" |
| Vuốt trái/phải | Chuyển slide trên màn hình cảm ứng |

### 3.9. Tài sản hình ảnh

| File trong `Product Management\` | Dùng làm | Xử lý |
|---|---|---|
| `bộ logo.png` (3840×2160, trùng với `tong_toc_logo_versions_16x9_4k_updated.png`) | Lockup chính và lockup trắng | Cắt từng bản. Tách nền trắng hoặc đen thành trong suốt, không đổi hình và màu |
| `logo.png` (trùng với `Biểu tượng cánh tốc độ xanh navy và lime.png`) | Mark đơn, favicon | Cắt sát, tách nền trắng |
| `sp1.webp` (1344×756) | Ảnh dép 3/4 (S1, S11), các góc nhìn | Cắt từng góc nhìn. Hiển thị tối đa khoảng 700 px trên khung 1920 để không mờ |
| `sp2.webp` (1152×864) | Mặt trên và đế ngoài (S12) | Cắt, giữ nền trắng |
| Hình 2, 6, 7, 9 của báo cáo | S7, S13 | Dùng lại trong thẻ trắng |
| Hình 1, 3, 4, 5, 13 của báo cáo | S3, S7, S9, S12, S16 | Vẽ lại bằng SVG màu brand từ cùng số liệu |
| `logo đen.png`, `bk1.webp`, `bk2.webp`, `bk3.webp`, `goya.webp`, `Thiết kế chưa có tên.pdf` | Không dùng | Bản đơn sắc chỉ để in. Brand kit cũ có màu cam. Mockup ghi số khác báo cáo. Ảnh nhận diện của Goya là tài sản đối thủ |

Mọi file chỉ được sao chép sang `assets\img\`, không sửa trong `Product Management\`.

### 3.10. Số trên brand kit và mockup KHÔNG dùng trên slide

| Trên brand kit hoặc mockup | Trong báo cáo |
|---|---|
| 599.000đ hoặc 890.000đ, giảm 33% | 590,000 VND, không giảm giá niêm yết |
| Nặng 118 g hoặc 215 g | 200–230 g mỗi chiếc, size 42 (Bảng 39) |
| Size 36–45 | EU 38–44 (mục 3.5.2) |
| Hệ số bám 0,82 | Ma sát ướt tối thiểu 0,45 (Bảng 45) |
| Đổi size miễn phí 30 ngày, freeship toàn quốc | Đổi size miễn phí 1 lần (mục 3.5.1) |
| AIRFRAME™, AQUA-CHANNEL™, STRAP-LOCK™, GRIP 210™ | Không có trong báo cáo, chỉ dùng khi nhóm xác nhận |
| "Dép chạy bộ một mảnh" | 7 bộ phận (Bảng 47) |

### 3.11. Skill cần có ở người làm

| Skill | Việc cụ thể |
|---|---|
| UI/UX | Lưới 16:9, thang chữ, khoảng cách, cặp màu đạt tương phản, thứ tự đọc, trạng thái focus, nút ≥ 44 px trên điện thoại |
| Front-end | HTML ngữ nghĩa, CSS Grid và container query, JavaScript thuần cho điều hướng, SVG cho biểu đồ, chạy được trên file:// |
| Content / visual | Rút mỗi bảng báo cáo thành 1 ý và 1 số, viết tiêu đề tiếng Anh ngắn hai vế, giữ đúng thông điệp IMC tiếng Việt, ghi nguồn từng số |
| QA / performance | Chụp 5 kích thước, thử trên máy chiếu thật, kiểm tra offline, Lighthouse, đối chiếu số với báo cáo |
| Người thuyết trình | Tập đủ 20 phút với đồng hồ, chỉnh ghi chú người nói |

### 3.12. Thứ tự dựng
1. Chuẩn bị tài sản: cắt và tách nền logo, cắt ảnh dép, xuất WebP, nhúng font.
2. Xuất `data.js` từ model Python, nhập tay số của Part 1–2 kèm số bảng.
3. Dựng tokens, khung 16:9, dải chân, eyebrow, điều hướng cơ bản.
4. Dựng S1–S20 theo Phần 1 và các component ở mục 2.2.
5. Vẽ biểu đồ SVG.
6. Bố cục cuộn dọc cho màn hình nhỏ và bản in.
7. Đồng hồ, ghi chú người nói, phím tắt.
8. Kiểm tra theo Phần 4 và xuất PDF dự phòng.

---

## Phần 4. Checklist triển khai

**Brand**
1. Chỉ có 10 mã màu của brand kit trong CSS. Không có cam, đỏ, gradient azur sang volt, nền đen tuyền.
2. Chữ chỉ dùng các cặp tương phản brand kit đã kiểm. Volt không làm chữ trên nền sáng, Azur không làm chữ nhỏ trên nền trắng.
3. Logo đúng 4 bản, chừa trống bằng 1 chiều cao mark, mark ≥ 32 px, lockup ≥ 120 px, không nghiêng, không kéo giãn.
4. Ảnh dép giữ nền trắng, nằm trên nền trắng hoặc Chalk, không đổ bóng màu, không đổi màu.
5. Tiêu đề Archivo 800 Italic in hoa hai tông, thân Be Vietnam Pro. Dấu tiếng Việt ở slogan và slide IMC hiển thị đúng.

**Nội dung**

6. Mỗi slide: tiêu đề ≤ 8 từ, ≤ 4 dòng, ≤ 12 từ mỗi dòng.
7. Mọi con số có dòng nguồn và khớp báo cáo. Số của Part 3–5 lấy từ `data.js`, số của Part 1–2 đối chiếu tay từng bảng.
8. Toàn bộ tiếng Anh, trừ thông điệp IMC và slogan (có `lang="vi"`). Không có số nào ở mục 3.10.

**Responsive**

9. Chụp đủ 1920×1080, 1366×768, 1024×768, 820×1180, 390×844: không tràn chữ, không cắt hình, không chồng lớp.
10. Máy chiếu 4:3 (1024×768): khung giữ tỉ lệ 16:9, chữ thân hiển thị thực tế ≥ 14 px.
11. Điện thoại: cuộn mượt, không bị khóa cuộn, nút ≥ 44 px, bảng và Gantt đọc được.

**Performance và offline**

12. Ngắt mạng rồi mở bằng double-click: font, ảnh, biểu đồ đều hiện. Tab Network không có request ra ngoài.
13. Tổng dung lượng < 5 MB, chuyển slide mượt trên laptop phổ thông.
14. Bật chế độ giảm chuyển động thì không còn hiệu ứng trượt.

**Trình chiếu và tracking**

15. Phím tắt chạy đúng. Tải lại trang vẫn đứng ở slide cũ (`#/8`). Focus nhìn thấy được khi dùng bàn phím.
16. Đồng hồ 20 phút và mốc từng phần đúng Bảng 1.3. Đây là phần "tracking" duy nhất, không gắn analytics.
17. Xuất PDF dự phòng 20 trang 16:9, chép vào USB cùng thư mục trang.
18. Tập thử đủ 20 phút trên máy chiếu thật, chỉnh ghi chú và thời lượng từng phần.

---

## 5. Ghi chú sau khi dựng (07/12/2026)

Trang đã dựng xong tại thư mục này. Những điểm khác so với Phần 1–3, kèm lý do:

| Hạng mục | Spec | Bản dựng | Lý do |
|---|---|---|---|
| Biểu đồ và số liệu | SVG vẽ bằng `charts.js` từ `data.js` | Biểu đồ dựng bằng HTML và CSS. Con số ghi ngay trong trang. `tools/check_numbers.py` đối chiếu từng số với báo cáo EN và model Python | Nội dung và biểu đồ vẫn hiện khi tắt JavaScript. Kiểm tra đọc thẳng nguồn nên không thể lệch |
| Địa chỉ slide | `#/8` | `#s8` (vẫn nhận `#/8`) | Link `#s8` cũng chạy khi cuộn dọc mà không cần JavaScript |
| Ảnh | WebP kèm PNG dự phòng | WebP cho ảnh, PNG nền trong suốt cho logo | Ảnh gốc đã là WebP, mọi trình duyệt hiện nay đều đọc được |
| S1 | Có dòng nhãn nhỏ trên tiêu đề | Bỏ dòng nhãn, đưa nội dung vào câu dưới tiêu đề | Gọn phần hero, tránh mẫu "nhãn nhỏ trên tiêu đề lớn" |
| S6, S18 | "Four fears before the first step", "Watch the numbers, guard the quality" | "Four fears before the run", "Watch numbers, guard quality" | Giữ tiêu đề trên một dòng để biểu đồ không đè dòng nguồn |
| S7 | Có ảnh concept (Hình 2) | Không dùng Hình 2. Dùng điểm 5 concept và bản đồ khoảng trống vẽ lại | Hình 2 có nhãn tiếng Việt nằm trong ảnh |
| S12 | Hình 5 | Vẽ lại sơ đồ bằng SVG, nhãn tiếng Anh | Hình 5 của báo cáo EN đang dùng ảnh nhãn tiếng Việt |
| S15 | Có dòng "The Tông là Tốc campaign" | Bỏ dòng này. Tên chiến dịch vẫn có trong thông điệp giai đoạn 5 | Tiêu đề big idea đủ rõ |
| Ghi chú người nói | Bảng trượt từ dưới lên | Bảng nổi góc trên bên phải | Không che dải chân và nút điều hướng |
| Kiểm tra | `playwright-cli` | `tools/cdp.mjs` (Chrome DevTools, không cần cài thêm) | Máy chưa có Playwright. Chrome headless trên Windows không thu cửa sổ dưới 500 px nên cần giả lập thiết bị |

**Kết quả kiểm tra cuối:**
- 20 slide không có phần tử tràn hoặc đè dòng nguồn ở 1920 x 1080.
- Không tràn ngang ở 390 px và 820 px.
- Phím tắt chạy đúng.
- 418 con số khớp nguồn.
- PDF 20 trang 16:9.
- Hallmark sloplint còn 5 FAIL, đều giữ theo brand kit: nhãn in hoa giãn chữ, chuỗi có dấu "·", dấu "–" trong khoảng số và trong thông điệp IMC gốc.

---

## Phần 6. Thiết kế lại thành trang giới thiệu sản phẩm cuộn dọc (07/12/2026)

### 6.1. Yêu cầu và phạm vi
- **Yêu cầu của nhóm:** bỏ cảm giác bộ slide, người xem lướt như một website sản phẩm thật.
  - Cuộn dọc liền mạch, bố cục mở, ít khung và ô màu.
  - Nhấn bằng khoảng trắng, ảnh sản phẩm, chữ lớn và màu.
  - Giữ nguyên nội dung cốt lõi.
- **Kế hoạch:** duyệt trước khi dựng (plan mode, 07/12/2026).
- **Giữ nguyên:**
  - 6 chương, 20 phút, số liệu của báo cáo
  - chữ tiếng Anh, thông điệp IMC và slogan tiếng Việt
  - tên và MSSV thành viên
  - không QR, không link ra ngoài
  - ghi chú người nói đầy đủ
- **Bản slide cũ:** chép sang `slides.html`, vẫn chạy như trước (dùng `flow.css`, `deck.css`, `deck.js`).

### 6.2. Bố cục trang

| Chương | Đoạn (id) | Từ bản slide | Cách trình bày |
|---|---|---|---|
| Mở đầu | `top` | S1 | Slogan khổng lồ trên sky ramp, dép 3/4 trên nền trắng, một câu, nút Volt "Explore the story" |
| 01 Idea | `ideas`, `charter` | S3, S4 | Thanh điểm 3 ý tưởng và sơ đồ 2 trục. 4 con số PIC ngăn bằng nét dọc. Lộ trình 12 tháng dạng thước mốc |
| 02 Market | `runners`, `fears`, `concepts` | S5, S6, S7 | 38.2% khổng lồ và thang giá log. 4 nỗi sợ là chấm trên thang 1–5. Thanh điểm 5 concept cạnh bản đồ khoảng trống |
| 03 Proof | `tested`, `price`, `promises` | S8, S9, S10 | 3 số liền dòng và dòng chảy A-T-A-R (508 lớn, màu Azur Deep). NPV theo giá dạng thanh hai phía. Bảng 6 thông số |
| 04 Product | `design`, `anatomy`, `road-test` | S11, S12, S13 | Ảnh dép và các hàng trước/sau. Ảnh có số chú thích 7 bộ phận. Dải 3 ảnh chạy bộ tràn viền (ảnh minh họa). Ảnh hộp |
| 05 Launch | `strategy`, `fear-promise`, `mix`, `big-idea`, `roadmap` | S14, S15, S16 | Đoạn ghim đổi góc ảnh theo 4 nỗi sợ. 3 chữ lớn Price, Place, Promotion. Dải navy big idea với thước 26 tuần. 4 mục tiêu A-T-A-R và Gantt |
| 06 Control | `market-test`, `watch`, `budget` | S17, S18, S19 | 3 đợt thử trên đường thời gian. Go, Adjust, Stop có vạch màu phía trên. 5 chỉ số dạng bullet. Thanh ngân sách 240 triệu. CAC, chi phí marketing mỗi đôi, ROMI |
| Kết | `close` | S20 | Nền navy, 3 ý rút ra, 6 thành viên và MSSV, nút "Back to top" |

### 6.3. Khác với kế hoạch, kèm lý do

| Hạng mục | Kế hoạch | Bản dựng | Lý do |
|---|---|---|---|
| Thanh chương trên điện thoại | Thu gọn còn tên chương đang xem và tiến độ | Dải 6 chương cuộn ngang, chương đang xem tự căn giữa, vạch tiến độ ở dưới | Một chạm là nhảy chương mà vẫn thấy chương đang xem |
| Gantt trên điện thoại | Cuộn ngang trong khung riêng | Xếp dọc, mỗi việc một hàng (tên trên, thanh dưới) | Không phải vuốt ngang, đọc hết trong một cột |
| Lộ trình 12 tháng, 5 giai đoạn IMC | Nhãn khoảng ("Months 1–3", "Weeks 1–3") | Thước mốc: Month 1, 4, 7, 10 tới Month 12. Week 1, 4, 9, 14, 18 tới Week 26 | Bớt chữ mỗi màn hình. `check_numbers.py` đối chiếu các khoảng suy ra với báo cáo |
| Dấu gạch ngang | Như báo cáo | Khoảng số viết "1 to 3", "200 to 230 g". Thông điệp IMC viết "Ôm chắc. Thoáng chân. Chạy tới!" | Luật Hallmark 19 không cho dấu gạch ngang trong chữ. Muốn giữ đúng dấu của báo cáo ("Ôm chắc – Thoáng chân – Chạy tới!") thì sửa 2 chỗ trong đoạn `big-idea` và chấp nhận 1 FAIL của sloplint |
| Câu dưới slogan | "Tông Tốc ONE: a 5–10 km running sandal, from idea to launch." | "Tông Tốc ONE: a light running sandal for 5 to 10 km." | Hero chỉ một câu, tối đa 12 từ. Ý "from idea to launch" đã có ở thanh 6 chương và nút "Explore the story" |
| Home, End | Phím riêng | Dùng mặc định của trình duyệt | Trình duyệt đã cuộn về đầu và cuối trang |
| Đoạn ghim khi tắt JavaScript | Không nêu | Chỉ ghim khi có JavaScript. Không có script thì mỗi nỗi sợ có ảnh riêng như trên điện thoại | Không mất 3 góc ảnh khi tắt script |
| PDF dự phòng | Tài liệu nhiều trang, không cắt ngang biểu đồ | 23 trang khổ 1440 x 1000 px, mỗi đoạn bắt đầu một trang | Dùng được như bản trình chiếu dự phòng, tiêu đề không nằm lẻ cuối trang |

### 6.4. Kiểm tra (07/12/2026)

| Kiểm tra | Cách làm | Kết quả |
|---|---|---|
| Tràn ngang, chữ đè, tương phản | `node tools/cdp.mjs audit` ở 390, 820, 1024, 1440, 1920 px, bật giảm chuyển động | Không tràn, không chữ đè. Tương phản đạt WCAG AA (chữ từ 24 px, hoặc từ 18,66 px đậm, tính ngưỡng 3:1) |
| Phím khi thuyết trình | Bấm → từ đầu tới cuối ở 1440 x 900, thử ←, 3, N, T, Esc | 31 điểm dừng, đủ 19 đoạn, đúng thứ tự. Các phím chạy đúng |
| Đoạn ghim | Đưa từng nỗi sợ vào giữa màn hình | Ảnh và nỗi sợ khớp từ 1/1 tới 4/4, ảnh vẫn ghim |
| Tắt JavaScript | `node tools/cdp.mjs nojs` ở 1440 và 390 | Không chữ nào ẩn hoặc mờ, không biểu đồ nào bị co, mỗi nỗi sợ có ảnh |
| Số liệu | `py tools/check_numbers.py` | 443 con số khớp báo cáo EN hoặc model (319 trên trang, 79 trong ghi chú, 45 trong mô tả ảnh và thuộc tính). Biểu đồ khớp số in cạnh: 8 thanh điểm, 4 chấm, 6 thanh NPV, 4 đoạn ngân sách, 5 bullet, 5 điểm thang giá, 12 thanh Gantt. 9 khoảng của hai thước mốc có trong báo cáo |
| Hallmark sloplint | `sloplint.mjs` với `--genre editorial` | 0 FAIL, 0 WARN. Miễn trừ có lý do: 7b (Paper trắng thuần theo brand kit), 38ii (Archivo 800 Italic là font tiêu đề duy nhất của brand kit), 38iii (tiêu đề hai tông). Bỏ qua có kiểm chứng: 23 (chỉ con số 508 màu Azur Deep), 58 (tổng chữ cả trang). Đã trả lời F15 |
| impeccable detect | `impeccable detect index.html` | 0 phát hiện. 3 mục bỏ qua có ghi lý do trong `.impeccable/config.json`: buried-raster (3 ảnh góc của đoạn ghim), low-contrast (chữ hiển thị lớn đạt ngưỡng 3:1), cramped-padding (11 báo nhầm của bộ dò tĩnh, đã soát bằng ảnh chụp) |
| Mật độ chữ | Khung 900 px trượt mỗi 100 px ở 1440 | Nhiều nhất 88 chữ (market-test), sau đó 86 (promises, watch) và 85 (big-idea). Tiếng Việt tính mỗi âm tiết một chữ |
| Ảnh chụp | `beats` và `page` ở 1440, 1024, 820, 390 | Đã soát và sửa: tiêu đề vỡ dòng, nhãn đè nhau trên bản đồ khoảng trống, Gantt tràn, nhãn ngân sách sát nhau, chữ ngắt ở dấu gạch nối |
| PDF | `node tools/cdp.mjs pdf`, xem từng trang | 23 trang, không biểu đồ nào bị cắt ngang, không tiêu đề lẻ cuối trang |

### 6.5. Công cụ
- `tools/cdp.mjs`: các lệnh `audit`, `page`, `keys`, `beats`, `eval`, `nojs`, `pdf`. Lệnh `pdf` truyền khổ giấy 1440 x 1000 px vì Chrome tính media query theo khổ giấy chứ không theo `@page`.
- `tools/cdp-slides.mjs`: kiểm tra và chụp `slides.html`.
- `tools/check_numbers.py`: chỉ quét `index.html`.
- Skill landing-page: `shot.py` đã sửa, ưu tiên `cdp_shot.mjs` (giả lập thiết bị qua DevTools).

### 6.6. Hạn chế còn lại
- Vài màn hình 82 đến 88 chữ, trên ngưỡng khoảng 80 chữ của Hallmark. Đó là các bảng quyết định và số liệu cần giữ (market-test, promises, watch) và thông điệp IMC tiếng Việt (big-idea).
- Tầng render của sloplint không chạy vì máy không có Puppeteer. Phần kiểm tra trên trình duyệt thật do `tools/cdp.mjs` làm.
- Ảnh chạy bộ là ảnh minh họa, đã ghi trong dòng nguồn.
- Thông điệp IMC trên trang đổi dấu "–" thành dấu chấm, cần nhóm xác nhận.
- Chưa đưa lên mạng vì trang có MSSV. Chỉ đăng khi nhóm yêu cầu.
- Trang đã đưa lên GitHub Pages theo yêu cầu của người dùng (07/12/2026).

## Phần 7. Cập nhật theo góp ý của Tường Vi và Kiệt (07/12/2026)

| Góp ý | Quyết định | Lý do |
|---|---|---|
| Tường Vi: bối cảnh 3 môi trường, SWOT kết hợp SO, ST, WO, WT, STP | Áp dụng. Thêm đoạn `strategy` "Where we play. How we win." ở đầu chương 05: khách hàng 18 đến 35 tuổi tại TP.HCM và Hà Nội, Gen Z và Gen Y trước, Gen X sau, concentrated marketing, 4 chiến lược SWOT. Điểm mạnh, yếu, cơ hội, thách thức nằm trong ghi chú người nói | Trang chưa có phần phân tích tình hình và STP, đây là bước nối giữa sản phẩm và 4Ps |
| Tường Vi: điểm mạnh "quai hậu Velcro, lớp lót TPE" | Không dùng. Thay bằng quai gót xoay, đế nhiều lớp, giá tầm trung | Đây là thiết kế cũ, mẫu cuối là dép sục quai gót xoay |
| Tường Vi: mục tiêu bán 10.000 đôi năm đầu, 500 người dùng thử, mua lại 10% | Không dùng | Lệch A-T-A-R của báo cáo (508 đôi năm 1, trial 14,3%, repeat 19,9%) |
| Tường Vi: khách hàng chạy cự ly 10 đến 42 km | Không dùng | Báo cáo sau khảo sát 95 phiếu ghi 5 đến 10 km |
| Tường Vi: thông điệp định vị "Dép chạy đường dài, thoáng chân, vững bước" | Không dùng | Chính Tường Vi đánh dấu cần sửa, và khác thông điệp IMC đã chốt |
| Kiệt: bảng 7 bộ phận, độ cứng, độ dày | Áp dụng. Đoạn `anatomy` hiện độ cứng dưới vật liệu. Độ dày nằm trong ghi chú người nói để màn hình không quá 91 chữ | Khớp Bảng thông số của báo cáo (3.4.4) |
| Kiệt: cách đạt từng chỉ số A-T-A-R | Áp dụng vào ghi chú người nói của `roadmap` | Số khớp trang. Chi tiết thuộc lời nói, không cần thêm chữ trên màn hình |
| Kiệt: Gantt 10 hoạt động | Không dùng | Ra mắt tháng 9, kết thúc tháng 11 và thiếu 3 đợt thử thị trường, lệch Bảng 7 và Bảng 60 (ra mắt tháng 10, đánh giá tháng 12) |

Kiểm tra sau khi sửa: check_numbers 477 con số khớp, sloplint 0 FAIL 0 WARN, audit 5 cỡ màn hình không tràn, không chữ đè, tắt JavaScript vẫn đủ nội dung, PDF 24 trang. Màn hình nhiều chữ nhất 91 chữ (anatomy và strategy).

Báo cáo .docx chưa có phần A đến C1 (phân tích tình hình, SWOT, STP). Dòng nguồn của đoạn `strategy` ghi "Phase 5 situation analysis, SWOT and STP", nên khi ghép phần này vào báo cáo cần giữ đúng các ý trên.

## Phần 8. Hero thương hiệu và dải phối màu (07/12/2026)
- Theo brief "Brief_dong_bo_thiet_ke_landing_page_Tong_Toc.docx": header có chữ TÔNG TỐC, hero xếp logo mark, wordmark, slogan, câu mô tả, 2 nút, ảnh model bên phải.
- Ghép landing-brand.css và hero-runner.webp của patch vào bản hiện tại (không chép đè index.html cũ của patch).
- Thêm dải 4 phối màu (cắt từ oke2.png) cuối đoạn design, ghi rõ là concept chưa kiểm chứng với runner.
- Bản trước khi sửa lưu ở _backup-2026-12-07.

## Phần 9. Hai trang thương hiệu và nền các chương (07/12/2026)
- Thêm 2 đoạn sau hero theo ảnh mẫu của người dùng: #about (Tông Tốc là tinh thần của sự vươn xa) và #together (Cùng Tông Tốc bứt phá mọi giới hạn, nút tới #product). Lời lấy từ ảnh mẫu, sửa "Tổng" thành "Tông", "hành hơn" thành "nhanh hơn", bỏ nhãn nhỏ in hoa phía trên tiêu đề.
- Ảnh model: tạo hero-runner-soft.webp (nới nền theo màu mép ảnh, viền trong suốt) để không còn khung và không cắt chân.
- Nền: đoạn mở chương có nền sky nhạt, tấm kính nghiêng và 2 vạch Volt/Azur. Các đoạn khác có vệt tốc độ mờ ở góc. Dải navy có vệt Azur mờ.
- Cập nhật cùng ngày: 2 trang #about và #together dựng lại sát ảnh mẫu, chữ đổi sang tiếng Anh (About Tông Tốc, With Tông Tốc). Logo lớn tách nền từ logo.png (logo-mark-lg.png). Ảnh cận một bàn chân together-foot.webp cắt từ fig7-run-2, không cắt vào dép. Nút có mũi tên như ảnh mẫu. sloplint còn 3 FAIL (nhãn nhỏ phía trên tiêu đề), giữ theo yêu cầu người dùng.

## Phần 10. Sửa lỗi hero, tấm kính và rà lỗi nhỏ (07/12/2026)
- File index.html người dùng gửi kèm trùng với bản vá cũ trong thư mục "Tất cả về Landing Page". Vì vậy chỉ tham khảo cách dựng, còn sửa trên bản hiện tại để giữ 6 chương, ghi chú người nói và phím.
- Nguyên nhân hộp ảnh ở hero: site.css đặt `.hero__product img { max-width: 780px; margin-left: auto }`, ảnh chỉ phủ 780 px bên phải nên lộ mép dọc và cắt chân sau ở 1920. Cách sửa: từ 960 px trở lên, ảnh nới nền hero-runner-wide.webp (1240×860) phủ kín hero, người chạy ở bên phải, lớp trắng mờ phía trái cho chữ. Dưới 960 px dùng hero-runner-mobile.webp tràn hai mép, mờ dần trên dưới. Thêm sóng trắng ở chân hero.
- 960 đến 1199 px (máy chiếu 4:3): cột chữ hẹp 380 px, 2 nút xếp dọc, lớp trắng ngắn hơn để dép chân sau không bị đè và không bị nhạt.
- Nguyên nhân tấm kính méo ở #about: SVG nền dùng `slice` theo chiều cao đoạn. Cách sửa: SVG nằm trong khung tỉ lệ 3:2 cạnh logo, dùng `meet`. #together bỏ SVG, dùng nền gradient theo phần trăm.
- Ảnh dép nền trắng (product-shot, hs__img, pin) dùng `mix-blend-mode: multiply` để nền trắng của ảnh hoà vào nền xanh nhạt, không còn khung chữ nhật.
- Điện thoại: dải chương cuộn ngang mờ dần ở hai mép, không còn chữ bị cắt cụt ("Produ…").
- Nhãn "About Tông Tốc", "With Tông Tốc" và chữ nhấn của 2 tiêu đề đổi từ Azur sang Azur Deep để đạt tương phản (Azur trên nền trắng chỉ 2.96:1).
- Kiểm tra: check_numbers 424 con số khớp. Audit ở 390, 820, 1024, 1440, 1920 không tràn ngang, không chữ đè, tương phản đạt, phím → đủ 32 điểm dừng, đoạn ghim đổi đủ 4 ảnh. Chụp từng điểm dừng ở 1024, 1280, 1366, 1440, 1536, 1920 và hero ở 960, 1100, 1199, 1200. Tắt JavaScript vẫn đủ nội dung. PDF 28 trang.
- Còn lại: sloplint 3 FAIL (nhãn nhỏ in hoa phía trên tiêu đề 2 trang thương hiệu, giữ theo ảnh mẫu). Ảnh model gốc độ phân giải thấp (634×510) nên trên màn 1920 hơi mềm. Ảnh phối màu tải lười nên chỉ trống trong ảnh chụp toàn trang, khi cuộn tới thì hiện đủ.

## Phần 11. Làm rõ chuỗi A-T-A-R ở slide "Tested with 95 runners" (07/12/2026)
- Người dùng thấy chuỗi A-T-A-R cũ chữ quá nhỏ và không biết đó là A-T-A-R. Giữ nguyên vị trí (cuối đoạn `tested`, chương 03), không thêm slide mới.
- Thêm tiêu đề "A-T-A-R forecast, year 1" và dòng giải nghĩa "Awareness, Trial, Availability, Repeat. Concept 2 at 590,000 VND." (chữ cái đầu tô Azur Deep).
- Giữa các số đặt chữ cái A, T, A, R cỡ lớn (Archivo 800 Italic) kèm tỉ lệ × 30%, × 14.3%, × 60%, × 1.20 (to hơn trước). Nhãn dưới số to và đậm hơn: Buying units, Aware, Try it, First buyers, Pairs in year 1.
- Đầu chương 03 có khoảng dưới ngắn hơn (`head--snug`), số trong chuỗi nhỏ đi một chút để chuỗi nằm trọn một màn hình từ 1280×720 trở lên và không lấn khung ở 1536, 1920.
- Ghi chú người nói thêm câu đọc chuỗi từ trái sang phải.
- Kiểm tra: check_numbers 432 con số khớp. Audit 5 khổ không tràn, không chữ đè, 32 điểm dừng. Đo riêng chuỗi ở 960, 1024, 1100, 1280×720, 1366×768, 1440, 1536, 1600, 1920, 2560: vừa khung ngang, còn ít nhất 41 px dưới đáy màn hình, các khối cách nhau ít nhất 11 px. PDF 28 trang, chuỗi ở trang 9.

## Phần 12. House of Quality (2026-12-08)
- Thêm hai đoạn sau "Promises we can measure", trước chương 04, theo thứ tự báo cáo (3.3.7 Product Protocol rồi 3.3.8 House of Quality). Người nói: Kha.
- `#quality` "Six needs. Six specs.": ngôi nhà HoQ của Concept 2 theo Bảng 40. Mái SVG (5 cặp tương quan theo đoạn văn sau Bảng 41), ma trận 6 nhu cầu × 6 thông số (chấm 9/3/1), hàng technical importance (thanh, 82.4 nổi bật), hàng target rút gọn. Bảng HTML thật (`table.hoq__m`) để trình đọc màn hình đọc được. Trên điện thoại cuộn ngang trong `.hoq-wrap`.
- `#quality-gap` "Behind Goya on grip and weight.": phần bên phải của ngôi nhà theo Bảng 41, chấm Goya và Card B trên trục 3.0 đến 4.5, khoảng cách in bên phải, ba việc của Phase 4.
- `check_numbers.py` tính lại importance từ trọng số và ký hiệu trong HTML, đối chiếu vị trí chấm với khoảng cách. `cdp.mjs audit` bỏ qua khung cuộn `.hoq-wrap` khi xét tràn ngang.
- Cache-busting `?v=20261208a`.
