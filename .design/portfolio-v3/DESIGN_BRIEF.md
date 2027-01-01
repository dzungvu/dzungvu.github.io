# Design Brief: Portfolio v3 — Bold Editorial (đen/xanh cobalt)

> Nội dung lấy từ bản v2 (hiện ở `index.html` gốc + `files/vu_the_dung_cv.md`).
> Phong cách và bố cục lấy từ video tham khảo (portfolio "RENANDO" — editor/VFX, nền đen, chữ hẹp in hoa khổng lồ, nhấn đỏ). Màu nhấn đổi từ đỏ của video sang **xanh cobalt** theo lựa chọn của chủ trang.
> Build tại `/v3/`, trang gốc giữ nguyên cho đến khi duyệt xong.

## Quyết định đã chốt (2026-11-02)

| Chủ đề | Quyết định |
|---|---|
| Ảnh chân dung hero | **Bỏ** — hero chỉ dùng typography |
| Ngôn ngữ | **Tiếng Anh** |
| Vị trí | **`/v3/`** (`v3/index.html`, `v3/assets/`), dùng lại `../images`, `../files` |
| Theme | **Chỉ tối** — bỏ nút chuyển sáng/tối và script đặt theme |

## Problem

Nhà tuyển dụng / đối tác mở portfolio của một Android dev thường thấy một trang "CV online" an toàn, giống hàng trăm trang khác: thẻ bo góc, màu xanh, danh sách kỹ năng. Họ lướt 30 giây và không nhớ gì. Bản v2 sạch và đầy đủ nhưng chưa có cá tính, chưa cho thấy người đứng sau là người dẫn dắt team và ship sản phẩm có hàng triệu người dùng.

## Solution

Một trang dài một mạch, đọc như tạp chí/poster: mỗi phần mở bằng một câu tuyên bố in hoa khổng lồ hai dòng (dòng trắng + dòng xanh), theo sau là bằng chứng cụ thể (dự án, giải thưởng, năm, công ty). Người xem cảm nhận ngay "người này tự tin và có thành tích", rồi có thể quét nhanh để kiểm chứng và liên hệ trong một cú click.

## Experience Principles

1. **Tuyên bố trước, bằng chứng ngay sau** — Mỗi section: headline lớn gây ấn tượng, nhưng luôn kèm số liệu/tên thật bên dưới. Không có câu khẩu hiệu nào đứng một mình.
2. **Typography thay cho hình ảnh** — Không có ảnh chân dung, không có ảnh chụp app: chữ hẹp khổng lồ, số thứ tự lớn và mảng xanh đảm nhận vai trò thị giác. Ảnh thật chỉ dùng cho logo công ty và chứng nhận.
3. **Kịch tính nhưng đọc nhanh** — Hiệu ứng chỉ để dẫn mắt (reveal, đếm số, marquee), không chặn nội dung; phần chữ nhỏ luôn đủ tương phản và quét được trong vài giây.

## Aesthetic Direction

- **Philosophy**: Bold editorial / cinematic poster — brutalist-lite trên nền tối.
- **Tone**: Tự tin, mạnh, có năng lượng; chuyên nghiệp chứ không "gamer".
- **Reference points**: Video tham khảo (RENANDO portfolio); poster phim, bìa tạp chí thể thao; chữ hẹp in hoa kiểu Anton/Bebas.
- **Anti-references**: Template "developer portfolio" thẻ bo góc + gradient xanh tím (xanh ở đây là một màu cobalt phẳng, không pha tím); glassmorphism; neon cyberpunk; quá nhiều icon emoji.

### Hệ thị giác (đã chốt — `v3/assets/tokens.css`, xem trước: `.design/portfolio-v3/tokens-preview.html`)

- **Màu**: nền đen ánh lạnh `#08090c` / `#0e1014` (section xen kẽ) / `#151820` (card) / `#1c2029` (hover); chữ `#f0f3f8`, phụ `#a3a8b3`, meta `#868b96`. Xanh cobalt có **hai vai trò riêng**: `#1f5eff` cho mảng/nút (chữ trắng 5.1:1) và `#4d8dff` cho chữ xanh trên nền tối (6.2:1). Không dùng xanh mảng làm chữ (chỉ 3.9:1). Gradient `#0a1f5c → #1a45d6 → #1f5eff` cho ô quote/thẻ dự án.
- **Chữ**:
  - Display: **Anton** (Google Fonts) — in hoa, line-height ~0.9, letter-spacing hơi âm; dùng cho headline section và chữ khổng lồ.
  - Body/UI: **Inter** (đang dùng) 400/500/600.
  - Accent: **Inter 500**, đứng thẳng, không cách điệu, cho "Hello, I'm" và chữ ký trong ô quote. Không tải font viết tay.
  - Mono: stack hệ thống (`ui-monospace`…) cho panel AI — không tải thêm font.
- **Mẫu headline**: 2 dòng, dòng 1 trắng, dòng 2 xanh, kết thúc bằng dấu chấm (`THE WORK.` / `THE RECOGNITION.`). Line-height `.88`; nếu có headline nhiều dòng chứa dấu tiếng Việt (Ũ, Ữ…) thì tăng lên ~1 để dấu không chạm dòng trên.
- **Section label**: chữ nhỏ in hoa, tracking rộng, dạng `01 / SELECTED WORK`.
- **Hình khối**: góc vuông hoặc bo rất nhẹ (≤4px); đường kẻ mảnh; một đường dọc xanh chạy dọc timeline.

## Existing Patterns

Bản v2 (`index.html`, `assets/style.css`, `assets/main.js`) — giữ hành vi, thay ngoại hình.

- **Typography**: Inter (body) + Space Grotesk (display) qua Google Fonts → giữ Inter, thay Space Grotesk bằng Anton.
- **Colors**: token trên `:root` + `html[data-theme]` (accent xanh `#5aa9ff`) → thay bằng một bộ token tối duy nhất, nhấn xanh cobalt `#1f5eff` / `#4d8dff`.
- **Spacing/layout**: `--wrap: 1120px`, `--radius: 16px`, `--ease` → mở rộng wrap (~1280px) cho bố cục poster; radius giảm.
- **JS đang có (giữ lại, port sang `v3/assets/main.js`)**: tính số năm động `data-years`, menu mobile, scroll-spy + nút lên đầu trang, reveal bằng IntersectionObserver (tôn trọng `prefers-reduced-motion`), lightbox chứng nhận & QR WhatsApp, copy email + toast, tracking `gtag`.
- **Bỏ**: theme toggle, script `localStorage.theme`.
- **Asset có sẵn**: logo `images/fptplaylogo.png`, `logo_fpt_telecom.png`, `logo_ivc.jpeg`, `logo_styl.jpeg`; chứng nhận `personal_y_2025.png`, `AI_context_2024.png` (3.7MB — nên nén), `personal_y_2023.jpg`, `personal_q_2022.png`; `wa.png`; CV `files/vu_the_dung_cv.pdf`.

## Cấu trúc trang

**Thứ tự section giữ nguyên như v2** (cùng ID, nên link cũ dạng `#experience` vẫn chạy). Video chỉ cung cấp phong cách cho từng section, không quyết định thứ tự.

| # | ID | Headline v3 | Nội dung | Phong cách lấy từ video |
|---|---|---|---|---|
| — | nav | — | Logo chữ `DŨNG VŨ●`; About · Skills · Experience · Projects · Awards · Writing · Contact; nút `CV` + `Let's talk →` (từ 1200px) | Thanh nav tối tối giản |
| 0 | `top` | Chữ khổng lồ `ANDROID`; "Hello, I'm" / **DŨNG VŨ.** | Chức danh, đoạn giới thiệu, CTA `See my work` + `Download CV`, địa điểm; cột phải: trạng thái "Available for interesting work" (từ v2) + `8.5` / `4.5` / `4` | Hero PORTFOLIO + số liệu bên phải |
| — | (band) | — | Dải từ khoá công nghệ chạy ngang, `aria-hidden` (nội dung đã có trong Skills) | — |
| 1 | `about` | `01 / About` — **NOT JUST CODE. / PRODUCTS THAT LAST.** | 3 đoạn giới thiệu của v2; "At a glance" (Location, Role, Focus, Also); ô quote xanh | Bukan sekadar visual |
| 2 | `skills` | `02 / Skills` — **WHAT I / WORK WITH.** | 5 nhóm kỹ năng của v2 (đánh số, mô tả, tag); nhóm thứ 6 AI-assisted development thành hàng nổi bật **FROM PROMPT. / TO PLAY STORE.** + khung terminal | From Raw. To Real. |
| 3 | `experience` | `03 / Experience` — **KEEP BUILDING. / KEEP SHIPPING.** | 4 công ty, đường dọc xanh, mốc thời gian bên trái | Terus bergerak |
| 4 | `projects` | `04 / Projects` — **APPS PEOPLE / ACTUALLY USE.** | 6 dự án, tab lọc, thẻ poster chữ | Karya yang bicara |
| 5 | `awards` | `05 / Awards` — **THE WORK. / THE RECOGNITION.** | Số `4` + vòng nguyệt quế; 4 giải mở lightbox; **Education** bên dưới như v2 | The Work. The Recognition. |
| 6 | `writing` | `06 / Writing` — **PROBLEMS. / WRITTEN DOWN.** | 6 bài Medium | Little wins. Big meaning. |
| 7 | `contact` | `07 / Contact` — **LET'S BUILD / TOGETHER.** | Email (copy), WhatsApp (QR), địa điểm; thẻ **SHIP / IT.** với link mạng xã hội | Let's work together |
| — | footer | — | © năm · logo chữ · link "Current site" / "Classic version" | — |

Tất cả chữ nội dung lấy từ v2/CV; chỉ headline in hoa là viết mới.

## Component Inventory

| Component | Status | Notes |
|---|---|---|
| Nav bar (sticky, scroll-spy, burger) | Modify | Giữ JS; style mới; bỏ theme toggle; thêm nút `Let's talk` |
| Hero typographic (chữ khổng lồ + stats) | New | Chữ `ANDROID` scale theo `vw`, `aria-hidden`; tên là `<h1>` |
| Stat block (số lớn xanh + nhãn) | Modify | Dùng lại `data-years`; thêm hiệu ứng đếm số |
| Section headline 2 dòng trắng/xanh | New | Một class dùng chung cho mọi section |
| Section label `0X / NAME` | Modify | Thay `.section__label` |
| Filter tabs dự án | New | `<button aria-pressed>`; lọc bằng `data-category`; cuộn ngang trên mobile |
| Project poster card | New | Số thứ tự lớn, tên dự án chữ Anton trên mảng gradient xanh/đen, badge, tags, link Play Store / note "Japan only" |
| Tech marquee | New | Dải chạy từ khoá công nghệ, đứng yên khi bật reduced-motion |
| Awards list row | New | Index · tên giải · tổ chức · năm xanh; mở lightbox |
| Awards counter + laurel | New | SVG nguyệt quế inline |
| AI workflow panel | New | Panel chữ mono dạng terminal, nội dung thật (công cụ/khái niệm) |
| Skill groups (đánh số) + AI feature row | Modify | Từ card grid v2 → danh sách đánh số; Education chuyển xuống Awards như v2 |
| Quote card xanh | New | Gradient xanh, chữ ký Inter |
| Timeline có đường dọc xanh | Modify | Từ `.timeline` hiện có |
| Post list | Modify | Từ `.grid--posts` |
| Contact rows + social card xanh | Modify | Giữ copy email / QR |
| Lightbox, toast, to-top, skip link | Exists | Port nguyên, đổi màu |

## Key Interactions

- **Tải trang**: hero reveal theo thứ tự — chữ khổng lồ trượt lên/fade, tên, chức danh, stats đếm từ 0.
- **Cuộn**: mỗi section reveal (IntersectionObserver, stagger nhẹ); headline 2 dòng hiện theo từng dòng (mask trượt lên). Nav đổi nền khi rời hero, link active theo section.
- **Lọc dự án**: bấm tab → tab active đổi sang nền xanh, thẻ không khớp ẩn với fade ngắn (~200ms); số lượng hiển thị cập nhật cho screen reader.
- **Hover thẻ dự án / dòng giải thưởng**: viền/nền chuyển xanh, mũi tên ↗ dịch chuyển nhẹ.
- **Bấm dòng giải thưởng / nút QR**: mở lightbox, Esc hoặc click nền để đóng, focus trả về nút đã bấm.
- **Copy email**: toast "Copied …" + sự kiện gtag như hiện tại.
- **Reduced motion**: tắt mọi chuyển động, marquee đứng yên, số hiện ngay giá trị cuối.

## Responsive Behavior

- **≥1200px**: bố cục poster đầy đủ; hero 2 cột (nội dung trái, stats phải); dự án 3 cột; about 3 cột.
- **780–1199px**: dự án 2 cột; about thành 2 cột (quote xuống dưới); awards giữ dạng hàng.
- **<780px**: nav thành burger; chữ khổng lồ hero giảm theo `vw`, stats xuống dưới thành hàng 3 ô; tab lọc cuộn ngang; dự án 1 cột; dòng giải thưởng xếp năm lên trên tên; timeline 1 cột, đường xanh bên trái; contact xếp dọc.
- Không có cuộn ngang toàn trang ở 360px; lề tối thiểu 16px.

## Accessibility Requirements

- Tương phản: chữ thường ≥ 4.5:1, chữ lớn ≥ 3:1. Chữ xanh trên nền đen dùng `--color-text-accent` (`#4d8dff`), không dùng màu nút; chữ trắng trên nút xanh đạt 5.1:1 (hover 4.5:1).
- Chữ trang trí khổng lồ (`ANDROID`, chữ nền) dùng `aria-hidden="true"`; mỗi section có heading thật theo thứ tự h1 → h2 → h3.
- Bàn phím: skip link, focus ring trắng rõ, tab lọc dùng `<button>` với `aria-pressed`, lightbox giữ focus trong hộp và trả focus khi đóng.
- Logo và ảnh chứng nhận có `alt` mô tả; link ngoài có `rel="noopener"`.
- Tôn trọng `prefers-reduced-motion`; nội dung vẫn hiện khi tắt JavaScript (giữ cơ chế class `js`).

## Out of Scope

- Ảnh chân dung / tách nền trong hero.
- Lớp hiệu ứng "agents dựng trang" trong video và việc quay video quảng bá.
- Giao diện sáng và nút chuyển theme.
- Đa ngôn ngữ (EN/VI).
- Viết nội dung mới ngoài headline; thêm dự án, ảnh chụp app, số liệu người dùng.
- Đưa v3 lên trang gốc, sửa/xoá v1, v2 hoặc trang gốc hiện tại.
- Framework/build tool (React, Tailwind, bundler) — giữ HTML/CSS/JS thuần như v2.

## Trạng thái build (2026-11-02)

Đã dựng tại `v3/`: `index.html`, `assets/tokens.css`, `assets/base.css`, `assets/sections.css` (block CSS xếp theo thứ tự trang), `assets/main.js`. Đã kiểm tra ở 1440px, 780px, 375px: thứ tự section và nav khớp v2, không tràn ngang, nav 7 mục vừa ở 780px; menu mobile, lọc dự án, lightbox (Esc, giữ và trả focus), copy email, đếm số đều chạy.

Khác so với brief ban đầu:

- Thứ tự section theo v2 thay vì theo video (yêu cầu của chủ trang).
- Bỏ hàng logo công ty dưới Projects (trùng với logo trong Experience) và bỏ khối "From ticket to release" (trùng với nhóm "Working with people").
- Hero dùng chữ `ANDROID`; tên chỉ chồng lên chữ này từ 780px trở lên.
- Câu khẩu hiệu tự viết ở hero được thay bằng trạng thái "Available for interesting work" lấy từ v2.
- Thẻ liên hệ là **SHIP / IT.**; các con số không có dấu "+".

Tối ưu cho portfolio:

- Meta Open Graph + Twitter card để link chia sẻ trên LinkedIn/Messenger có tiêu đề và mô tả (chưa có ảnh xem trước).
- JSON-LD `Person` (tên, chức danh, nơi làm, trường, các hồ sơ mạng xã hội) để hỗ trợ tìm kiếm theo tên.
- Nút tải CV trên thanh nav như v2; mọi link CV đều gửi sự kiện `download` cho gtag.
- Ảnh logo có `width`/`height` cố định để trang không bị nhảy khi tải.
- Dải chạy ngang ẩn khỏi trình đọc màn hình vì chỉ để trang trí.
- `noindex` cho đến khi đưa lên trang gốc.

## Câu hỏi còn mở

- Ảnh xem trước khi chia sẻ link (`og:image`, 1200×630): làm một ảnh chữ theo phong cách trang không?
- Có muốn nén `images/AI_context_2024.png` (3.7MB) không? Ảnh chỉ tải khi mở lightbox.
- Khi nào đưa v3 lên trang gốc? Lúc đó cần bỏ `noindex`, thêm `canonical` và sửa đường dẫn `../`.
