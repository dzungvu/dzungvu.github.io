# Design Brief: Web CV + PDF CV

> Nội dung lấy từ `files/vu_the_dung_cv.md` (đã xoá, xem git history) và trang gốc v2.
> Màu nhấn đồng bộ với portfolio v3 (`.design/portfolio-v3/DESIGN_BRIEF.md`), nhưng CV là tài liệu nền sáng, không phải poster.

## Quyết định đã chốt (2026-12-07)

| Chủ đề | Quyết định |
|---|---|
| Sản phẩm | Hai đầu ra: **web CV** và **PDF CV**, bố cục khác nhau |
| Nguồn nội dung | **Một file `cv/index.html`** là nguồn duy nhất; bỏ `files/vu_the_dung_cv.md` |
| Cách ra PDF | CSS màn hình cho web + `@media print` sắp lại thành A4; `scripts/build-cv.py` dùng Chrome headless in `cv/index.html` ra `files/vu_the_dung_cv.pdf` |
| Layout web | **2 cột**: cột trái cố định khi cuộn (tên, liên hệ, nút tải PDF, Skills, Education, Awards); cột phải (Summary, Experience có dự án con, Writing). Dưới ~900px gộp thành 1 cột |
| Layout PDF | **1 cột**, thân thiện ATS, **tối đa 2 trang A4** |
| Giao diện | **Nền sáng như giấy**, Inter, một màu nhấn cobalt (`#1f5eff` cho mảng, đậm hơn cho chữ để đạt ≥4.5:1 trên nền trắng); không có chế độ tối |
| Ảnh / SĐT | **Không ảnh, không số điện thoại** ở cả web lẫn PDF |
| Chức danh | **Android Team Lead** |
| Thesis | Chuyển vào **Education** thành một dòng dưới UIT |
| Soft skills | **Bỏ mục**; thể hiện qua các gạch đầu dòng trong Experience |
| Writing | Web: danh sách 3–4 bài gần nhất; PDF: một dòng link Medium |
| Số liệu | Chủ trang cung cấp số liệu thật cho Experience; không bịa con số |

## Cấu trúc nội dung (thứ tự trong HTML)

1. **Header**: Vũ Thế Dũng · Android Team Lead · Ho Chi Minh City · email · LinkedIn · GitHub · dzungvu.github.io · [Download PDF] (chỉ trên web)
2. **Summary**: 2–3 dòng (số năm mobile, số năm lead tại FPT Play, Kotlin/Compose, AI-assisted development)
3. **Experience** (thời gian ngược), mỗi vai trò: công ty · chức danh · thời gian · 3–5 gạch đầu dòng *động từ + việc + kết quả*; dự án con nằm ngay bên dưới
   - FPT Play — Team Lead · 10/2021–nay → FPT Play
   - FPT Telecom — Android Developer · 05/2019–09/2021 → FPT TV Remote, FPlayer, Foxy
   - ISB Vietnam — Android/iOS Developer · 05/2018–04/2019 → 7Pay
   - STYL Solutions — Intern · 07–11/2017 → Smart Buddy
4. **Skills**: 4 nhóm, mỗi nhóm một dòng: Languages · Android · Architecture & Tooling · AI-assisted development (bỏ "Understanding of OOP", "Debugging", "Understanding common design patterns")
5. **Awards**: 4 giải, năm căn phải
6. **Education**: UIT — Computer Science (Honor Program) · GPA 8.08/10 · dòng thesis
7. **Writing**: như đã chốt ở trên

## Nội dung Experience (nháp, số liệu do chủ trang cung cấp 2026-12-07)

**FPT Play — Android Team Lead** · Oct 2021 – Present
- Lead a team of 10 Android engineers: plan sprint scope, assign work, review code and set technical direction for the FPT Play app.
- Led the migration from XML views to Jetpack Compose. *(phạm vi: chờ xác nhận)*
- Led delivery of most product features on mobile and Android TV, working with Product, Design, Backend and QA on a 6-week release cycle.
- Kept the crash-free users rate at 99.2–99.5% across releases.
- Brought AI-assisted workflows into planning, coding, debugging and code review, cutting development time by an estimated ~30%.
- Mentored new engineers through onboarding and code review. *(số người: chờ xác nhận)*

**FPT Telecom — Android Developer** · May 2019 – Sep 2021
- FPT TV Remote (team of 5): built the phone-to-set-top-box connection that turns a phone into a remote for the FPT IPTV box.
- FPlayer: built features and documentation for an in-house ExoPlayer-based media library (video, audio, subtitles) used by internal apps.

**ISB Vietnam — Android / iOS Developer** · May 2018 – Apr 2019
- 7Pay: built the Android and iOS UI for a Japan-market banking and payment app from specs by the Japanese team (team of 15+).

**STYL Solutions — Android Intern** · Jul – Nov 2017
- Smart Buddy: built the UI, app logic and the BLE connection to a kids' smartwatch for a parent-tracking app.

**Awards — GenAI Hackathon 2024, 2nd place**: AI that detects products in video (e.g. a handbag) and shows a matching ad at that moment.

Đã loại: số lượt tải / điểm Play Store, kích thước APK (80 MB), thời gian build (~15 phút): chỉ là trạng thái, không phải thành tích. **Foxy: bỏ** (chỉ sửa bug).

Nếu chưa có chi tiết, các gạch đầu dòng Compose, mentoring, Android TV và giải hackathon giữ cách viết trung tính như trên, không kèm số liệu. Bổ sung sau bằng cách sửa trực tiếp `cv/index.html`.

## Tích hợp với portfolio (chốt 2026-12-07)

- Thêm mục **CV** vào nav của portfolio, trỏ tới `/cv/`. Nút "Download CV" trỏ tới PDF mới, PDF giữ đường dẫn cũ `files/vu_the_dung_cv.pdf` để link cũ vẫn chạy.
- **Không có hiệu ứng chuyển động** trên web CV; chỉ hover nhẹ trên link.
- **`noindex`** cho đến khi chủ trang duyệt; duyệt xong thì gỡ và thêm `canonical`.
- Ngôn ngữ: **tiếng Anh**, theo portfolio và CV hiện tại.

## Trạng thái build (2026-12-07)

Đã dựng: `cv/index.html`, `cv/cv.css` (màn hình), `cv/cv-print.css` (A4); `scripts/build-cv.py` in trang ra `files/vu_the_dung_cv.pdf` và báo lỗi nếu quá 2 trang. Portfolio gốc có mục **CV** trong nav (scroll-spy chỉ theo link `#`). Đã kiểm tra ở 1366×800 và 375px; PDF 2 trang, thứ tự chữ trích ra đúng thứ tự đọc.

Khác so với brief:

- Cột trái cao gấp đôi màn hình laptop, nên không ghim ở đầu mà cuộn theo trang tới khi hết nội dung rồi đứng yên (không có thanh cuộn lồng).
- Dưới 960px và khi in, hai cột gộp thành một theo thứ tự: Header → Summary → Experience → Skills → Awards → Education → Writing.
- Header PDF: tên/chức danh bên trái, liên hệ xếp dọc bên phải.
- Link Google Play và danh sách bài viết chỉ có trên web.

## Câu hỏi còn mở (không chặn việc build)

- Phạm vi Compose (toàn bộ app hay một phần / %), số người đã kèm, Android TV chung codebase hay app riêng, vai trò và quy mô đội ở hackathon.
