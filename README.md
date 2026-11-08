# Đỉnh Núi – Dịch vụ cưới hỏi trọn gói (Frontend)

Website giới thiệu dịch vụ của **một** đơn vị cưới hỏi trọn gói: cổng hoa, bàn thờ gia tiên, trang trí tiệc, tráp lễ, rạp – bàn ghế – âm thanh, xe cưới, chụp ảnh, trang điểm, MC, ban nhạc. Khách xem dịch vụ, bảng giá, album và gửi yêu cầu tư vấn; chủ doanh nghiệp quản lý nội dung trong khu quản trị.

**Bản demo:** https://hy-su-lemon.vercel.app (Vercel, khu quản trị tắt)

> **Đây là bản demo, chỉ có frontend.** Chưa có backend: dữ liệu là dữ liệu mẫu, mọi thay đổi chỉ lưu trong trình duyệt (localStorage), đăng nhập quản trị là giả lập. Xem [Giới hạn đã biết](#giới-hạn-đã-biết).

## Mục lục

- [Chạy trên máy](#chạy-trên-máy-macos)
- [Biến môi trường](#biến-môi-trường)
- [Thay bằng thông tin thật](#thay-bằng-thông-tin-thật)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Deploy lên Vercel / Netlify](#deploy)
- [SEO và ảnh xem trước khi gửi link](#seo-và-ảnh-xem-trước-khi-gửi-link)
- [Hiệu năng (Lighthouse)](#hiệu-năng-lighthouse)
- [Giới hạn đã biết](#giới-hạn-đã-biết)
- [Khu quản trị (giả lập)](#khu-quản-trị-giả-lập--đọc-kỹ)

## Chạy trên máy (macOS)

### 1. Cài Node.js (một lần)

Cần Node.js **22.12 trở lên** (khuyên dùng bản LTS). Kiểm tra:

```bash
node -v
```

Chưa có hoặc bản cũ thì cài bằng Homebrew:

```bash
brew install node
```

### 2. Tải code và cài thư viện

```bash
git clone <địa-chỉ-repo-github>
cd <tên-thư-mục-repo>
npm install
```

### 3. Chạy

```bash
npm run dev
```

Mở địa chỉ hiện trong terminal (thường là http://localhost:5173). Khi chạy dev, khu quản trị `/quan-tri` được bật sẵn.

**Xem trên điện thoại thật** (cùng mạng Wi-Fi với Mac):

```bash
npm run dev -- --host
```

Rồi mở địa chỉ `Network: http://192.168.x.x:5173` bằng điện thoại.

**Thử trạng thái lỗi:** mở http://localhost:5173/?mockError=1 – mọi lời gọi dữ liệu báo lỗi, kèm nút "Thử lại".

### Các lệnh

| Lệnh              | Tác dụng                                                                    |
| ----------------- | --------------------------------------------------------------------------- |
| `npm run dev`     | Chạy dev server, tự tải lại khi sửa code (có khu quản trị)                  |
| `npm run build`   | Kiểm tra kiểu TypeScript và build bản đưa lên mạng vào `dist/`              |
| `npm run preview` | Chạy thử bản đã build tại http://localhost:4173 (giống hệt khi lên hosting) |
| `npm run lint`    | Tìm lỗi code bằng oxlint                                                    |
| `npm test`        | Chạy unit test (Vitest)                                                     |
| `npm run format`  | Tự format code bằng Prettier                                                |

**VS Code:** khi mở dự án, VS Code gợi ý cài Tailwind CSS IntelliSense, Prettier, Oxc (khai báo trong `.vscode/extensions.json`).

## Biến môi trường

Đặt trong file `.env.local` ở máy (không commit – xem mẫu `.env.example`) hoặc trong phần **Environment Variables** của Vercel/Netlify.

| Biến                | Mặc định                                                       | Ý nghĩa                                                                                                                                       |
| ------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `VITE_ENABLE_ADMIN` | `true` khi `npm run dev`<br>`false` khi `npm run build`        | Có khu quản trị `/quan-tri` hay không                                                                                                         |
| `SITE_URL`          | Tự lấy từ Vercel/Netlify; không có thì `http://localhost:4173` | Địa chỉ trang sau khi deploy, VD `https://dinhnui.vn` (không có `/` ở cuối). Dùng cho ảnh xem trước (Open Graph), `sitemap.xml`, `robots.txt` |

### `VITE_ENABLE_ADMIN` – bật/tắt khu quản trị

- **Tắt** (mặc định khi build, file `.env.production`):
  - không có route `/quan-tri` – vào đó sẽ gặp trang 404;
  - không có link nào dẫn tới khu quản trị;
  - toàn bộ code quản trị **và tài khoản demo** bị loại khỏi file JavaScript (vì giá trị này được "đóng cứng" lúc build – xem `src/router.tsx`).
- **Bật** (mặc định khi dev, file `.env.development`): có đầy đủ khu quản trị.
- Muốn bản đưa lên mạng vẫn có khu quản trị để demo cho người khác xem: đặt `VITE_ENABLE_ADMIN=true` trong Environment Variables của Vercel/Netlify rồi deploy lại. **Chỉ làm vậy với bản demo** – đăng nhập là giả lập, ai cũng đọc được mật khẩu trong file JS.
- Thử bản build có quản trị ngay trên máy:

```bash
VITE_ENABLE_ADMIN=true npm run build
```

```bash
npm run preview
```

## Thay bằng thông tin thật

| Muốn sửa                                                                                 | Sửa ở đâu                                                                                                       |
| ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Tên, hotline, Zalo, địa chỉ, giờ làm việc, giới thiệu, số liệu, khu vực phục vụ, ảnh lớn | `src/constants/business.ts`                                                                                     |
| Menu                                                                                     | `src/constants/navigation.ts`                                                                                   |
| Danh mục                                                                                 | `src/data/categories.ts`                                                                                        |
| Dịch vụ và giá (dữ liệu mẫu ban đầu)                                                     | `src/data/services.ts`                                                                                          |
| Album (dữ liệu mẫu ban đầu)                                                              | `src/data/albums.ts`                                                                                            |
| Cảm nhận khách hàng                                                                      | `src/data/testimonials.ts`                                                                                      |
| Lý do chọn chúng tôi                                                                     | `src/constants/whyUs.ts`                                                                                        |
| Tiêu đề, mô tả, ảnh khi gửi link qua Zalo/Facebook                                       | `index.html` (các thẻ `og:`) + ảnh `public/og-image.jpg`                                                        |
| Icon trình duyệt / màn hình chính điện thoại                                             | `public/favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest` |
| Danh sách trang trong sitemap                                                            | `SITEMAP_PAGES` trong `vite.config.ts`                                                                          |

**Ảnh thật:**

1. Đặt ảnh vào `public/images/` (VD `public/images/hero.jpg`), rồi thay đường dẫn trong các file trên thành `'/images/hero.jpg'`.
2. Nén ảnh trước khi đưa lên (VD bằng [Squoosh](https://squoosh.app)): ảnh lớn đầu trang chủ nên dưới ~150KB, ảnh dịch vụ/album rộng 1200px, dưới ~200KB. Ưu tiên định dạng WebP.
3. Khi đã dùng ảnh thật, xoá 2 dòng `preconnect` tới `picsum.photos` trong `index.html`.
4. Ảnh `public/og-image.jpg` nên đúng **1200×630px**, dưới 300KB.

Ảnh demo hiện lấy từ picsum.photos (ảnh ngẫu nhiên, không phải ảnh cưới). Với ảnh picsum, `src/utils/responsiveImage.ts` tự tạo nhiều cỡ (`srcset`) để điện thoại tải ảnh nhỏ. Ảnh thật trong `public/images/` chỉ có một cỡ; muốn có nhiều cỡ thì dùng dịch vụ ảnh (Cloudinary, imgix…) rồi bổ sung cách dựng URL trong file đó – component không phải sửa.

**Font:** Be Vietnam Pro (nội dung) và Playfair Display (tiêu đề) nằm sẵn trong `src/assets/fonts/` (giấy phép SIL OFL), không tải từ Google Fonts.

## Cấu trúc thư mục

```
├─ index.html              # Khung HTML: thẻ meta/Open Graph chung, icon
├─ vite.config.ts          # Cấu hình build; tạo robots.txt + sitemap.xml; thay %SITE_URL%
├─ vercel.json             # Cấu hình Vercel (chuyển mọi đường dẫn về index.html, cache)
├─ netlify.toml            # Cấu hình Netlify (tương tự)
├─ .env.development        # VITE_ENABLE_ADMIN=true khi dev
├─ .env.production         # VITE_ENABLE_ADMIN=false khi build
├─ .env.example            # Mẫu biến môi trường
├─ public/                 # File giữ nguyên tên: icon, og-image.jpg, site.webmanifest
└─ src/
   ├─ main.tsx             # Điểm khởi động: font, React, RouterProvider
   ├─ router.tsx           # Khai báo route; bật/tắt khu quản trị theo VITE_ENABLE_ADMIN
   ├─ index.css            # Tailwind + bảng màu, font, viền focus (@theme)
   ├─ assets/fonts/        # Font tự lưu + font dự phòng cùng kích thước
   ├─ types/               # Kiểu dữ liệu: Service, Album, PriceOption…
   ├─ data/                # Dữ liệu mẫu – chỉ lớp services/ được đọc
   ├─ services/
   │  ├─ api.ts            # CỔNG DUY NHẤT lấy/ghi dữ liệu (sau này thay bằng fetch tới backend)
   │  ├─ mockDb.ts         # Bảng dữ liệu giả trong localStorage (dịch vụ, album)
   │  ├─ auth.ts           # Đăng nhập GIẢ LẬP
   │  └─ mockUtils.ts      # Độ trễ giả 300–700ms (chỉ khi dev), giả lỗi bằng ?mockError=1
   ├─ hooks/               # useAsync, useServiceFilters, useToast, useAuth…
   ├─ validation/          # Quy tắc kiểm tra form (zod) + test
   ├─ utils/               # Định dạng giá/ngày, slug, nén ảnh, srcset, tải font
   ├─ constants/           # Thông tin doanh nghiệp, menu, đơn vị giá (số liệu GIẢ)
   ├─ components/
   │  ├─ layout/           # MainLayout, Header, MobileMenu, Footer, FloatingContact
   │  ├─ ui/               # Dùng chung: ImageWithFallback, Lightbox, Drawer, SkipLink, Skeleton…
   │  ├─ home/             # 8 section của trang chủ
   │  ├─ service/          # ServiceCard, ImageGallery, PriceDisplay, bộ lọc…
   │  ├─ album/            # AlbumCard, PhotoGrid
   │  ├─ inquiry/          # Form tư vấn
   │  ├─ business/         # ContactInfo, BusinessStats
   │  ├─ auth/             # AdminRoot, AuthProvider, RequireAuth
   │  └─ admin/            # Khu quản trị: DashboardLayout, ContentListManager…
   │     ├─ form/          # Dùng chung cho form dịch vụ + album
   │     ├─ service-form/  # Riêng dịch vụ: PriceEditor, gói giá
   │     └─ album-form/    # Riêng album
   └─ pages/               # Mỗi file là một trang; pages/admin/ cho khu quản trị
```

## Deploy

Bản demo đang chạy trên Vercel tại **https://hy-su-lemon.vercel.app** (dự án Vercel `hy-su`, deploy bằng Vercel CLI, không đặt biến môi trường nào). Cả Vercel và Netlify đều miễn phí cho dự án nhỏ.

**Vì sao cần file cấu hình?** Đây là SPA (ứng dụng một trang): chỉ có một file `index.html`, React Router đọc đường dẫn rồi hiện trang tương ứng. Khi khách mở thẳng (hoặc F5) `/dich-vu/cong-hoa-tuoi`, hosting đi tìm file `dich-vu/cong-hoa-tuoi` – không có → báo 404. `vercel.json` và `netlify.toml` dặn hosting: đường dẫn nào không phải file có thật thì trả về `index.html`.

### Trước khi deploy

1. Đẩy code lên GitHub (repo có thể để riêng tư).
2. Chạy thử trên máy, đảm bảo không lỗi:

```bash
npm run lint && npm test && npm run build
```

### Cập nhật bản demo hiện tại (Vercel CLI)

Dự án đã được link với Vercel (thư mục `.vercel/` ở máy, không commit). Bản demo **chưa nối với GitHub**, nên đẩy code lên `main` không tự deploy – phải chạy lệnh:

```bash
npx vercel login
```

```bash
npx vercel
```

```bash
npx vercel --prod
```

- `npx vercel login`: chỉ cần một lần mỗi máy.
- `npx vercel`: tạo bản xem thử (preview). Địa chỉ preview bị Vercel khoá, chỉ người đã đăng nhập tài khoản Vercel mới mở được.
- `npx vercel --prod`: đưa lên địa chỉ chính sau khi đã xem thử ổn.

Máy khác chưa có `.vercel/` thì chạy `npx vercel link --project hy-su` trước. Muốn tự deploy mỗi lần đẩy code: vào dự án `hy-su` trên Vercel → **Settings → Git** → nối repo `hy-su-frontend` (phải cấp quyền cho ứng dụng Vercel trên GitHub đọc repo này).

### Deploy lên Vercel (qua giao diện web, dự án mới)

1. Vào https://vercel.com → đăng nhập bằng GitHub.
2. **Add New… → Project** → chọn repo `hy-su-frontend` → **Import** (lần đầu phải cho Vercel quyền đọc repo).
3. Vercel tự nhận ra Vite (`vercel.json` đã ghi sẵn lệnh build `npm run build` và thư mục `dist`). Không cần sửa gì.
4. (Tuỳ chọn) Mở **Environment Variables**:
   - `SITE_URL` = tên miền riêng nếu có (VD `https://dinhnui.vn`). Không đặt thì tự dùng `https://<tên-dự-án>.vercel.app`.
   - `VITE_ENABLE_ADMIN` = `true` chỉ khi muốn bản demo có khu quản trị.
5. Bấm **Deploy**, đợi 1–2 phút → nhận địa chỉ `https://<tên-dự-án>.vercel.app`.
6. Từ giờ mỗi lần đẩy code lên nhánh `main`, Vercel tự build lại. Đổi biến môi trường thì vào **Deployments → … → Redeploy**.
7. Tên miền riêng: **Settings → Domains → Add**, làm theo hướng dẫn trỏ DNS; sau đó đặt `SITE_URL` bằng tên miền đó và Redeploy.

### Deploy lên Netlify

1. Vào https://app.netlify.com → đăng nhập bằng GitHub.
2. **Add new site → Import an existing project → GitHub** → chọn repo `hy-su-frontend`.
3. Netlify đọc `netlify.toml`: lệnh build `npm run build`, thư mục `dist`, Node 22. Để nguyên.
4. (Tuỳ chọn) **Add environment variables**: `SITE_URL`, `VITE_ENABLE_ADMIN` như trên. Không đặt `SITE_URL` thì tự dùng `https://<tên-site>.netlify.app`.
5. Bấm **Deploy** → nhận địa chỉ `https://<tên-site>.netlify.app`.
6. Đổi tên site: **Site configuration → Change site name**. Tên miền riêng: **Domain management → Add a domain**. Đổi xong nhớ đặt `SITE_URL` và **Deploys → Trigger deploy**.

### Kiểm tra sau khi deploy

- Mở `/dich-vu/cong-hoa-tuoi-hong-pastel` rồi bấm F5 → vẫn hiện trang (không 404 của hosting).
- Mở `/robots.txt` và `/sitemap.xml` → địa chỉ bên trong phải là tên miền thật, không phải `localhost`.
- Mở `/quan-tri` → trang 404 (nếu không bật `VITE_ENABLE_ADMIN`).
- Kiểm tra ảnh xem trước: dán link vào [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) → **Scrape Again**. Zalo lưu ảnh xem trước khá lâu; muốn thấy ảnh mới, thử gửi link có thêm `?v=2` ở cuối.
- (Tuỳ chọn) Khai báo `https://<tên-miền>/sitemap.xml` trong [Google Search Console](https://search.google.com/search-console).

## SEO và ảnh xem trước khi gửi link

Đã có:

- Mỗi trang có `<title>` và `<meta name="description">` riêng (React 19 tự đưa lên `<head>`).
- `index.html` có mô tả + thẻ **Open Graph** chung (tiêu đề, mô tả, ảnh `og-image.jpg` 1200×630) cho Zalo/Facebook/Messenger.
- `robots.txt` và `sitemap.xml` (6 trang cố định) tạo tự động khi build.
- Favicon (SVG + ICO), icon màn hình chính iPhone (`apple-touch-icon.png`) và Android (`site.webmanifest`).
- `noindex` cho khu quản trị và trang 404.

Hạn chế (do là SPA, chưa có máy chủ dựng sẵn HTML – xem [Giới hạn đã biết](#giới-hạn-đã-biết)):

- Gửi link **bất kỳ trang nào** qua Zalo/Facebook đều hiện **cùng một** ảnh và tiêu đề chung.
- Google đọc được nội dung từng trang (Google có chạy JavaScript), nhưng chậm hơn và kém chắc chắn hơn trang có HTML sẵn. Các công cụ tìm kiếm khác có thể chỉ thấy trang trắng.

## Hiệu năng (Lighthouse)

Đo bằng Lighthouse 13 (chế độ **mobile**, mạng 4G chậm giả lập), chạy trên `npm run preview`, mỗi trang 5 lần, lấy **trung vị**. "Trước" là bản Phase 8 (commit `dc686e4`), "Sau" là bản Phase 9.

| Trang                               | Performance         | Accessibility | Best Practices | SEO      | LCP         | CLS           |
| ----------------------------------- | ------------------- | ------------- | -------------- | -------- | ----------- | ------------- |
| Trang chủ `/`                       | 78 → **87** (85–93) | 100 → 100     | 100 → 100      | 92 → 100 | 5.6s → 4.1s | 0.076 → 0.001 |
| Danh sách `/dich-vu`                | 85 → **92** (87–95) | 99 → 100      | 100 → 100      | 92 → 100 | 4.4s → 3.3s | 0.010 → 0.010 |
| Chi tiết `/dich-vu/cong-hoa-tuoi-…` | 78 → **88** (83–96) | 96 → 100      | 100 → 100      | 92 → 100 | 6.1s → 3.9s | 0 → 0         |

(Số trong ngoặc: điểm thấp nhất–cao nhất trong 5 lần đo.) Accessibility, Best Practices, SEO đạt 100 ở cả 3 trang; Performance đạt mục tiêu ≥90 ở trang danh sách, hai trang còn lại dao động quanh 90.

**Phần còn thiếu chủ yếu do ảnh demo picsum.photos:** mỗi ảnh phải chuyển hướng sang một máy chủ khác (thêm 2 lượt kết nối), ảnh nén nặng và tốc độ thay đổi theo mạng Internet lúc đo (vì thế điểm dao động). Thử chặn ảnh picsum khi đo thì Performance lên 100 ở cả 3 trang. Thay bằng ảnh thật đã nén, đặt cùng tên miền (xem [Thay bằng thông tin thật](#thay-bằng-thông-tin-thật)) sẽ đạt ≥90 ổn định hơn.

Đã làm:

- **Font tự lưu** thay cho Google Fonts (bớt kết nối tới máy chủ khác), chỉ giữ bảng chữ latin + tiếng Việt (~190KB thay vì ~290KB).
- **Font tải sau ảnh đầu trang** ở lần vào đầu tiên; trong lúc chờ dùng font dự phòng đã chỉnh cùng kích thước nên trang không nhảy (`src/utils/loadWebFonts.ts`). Lần sau font có sẵn trong bộ nhớ đệm, tải ngay.
- **Ảnh nhiều cỡ** (`srcset` + `sizes`): điện thoại tải ảnh 400–800px thay cho 1200px. Ảnh đầu trang (`priority`) tải ngay với `fetchpriority="high"`, ảnh còn lại `loading="lazy"`. Mọi ảnh có `width`/`height` hoặc khung tỉ lệ cố định để giữ chỗ.
- **Tách code:** trang `/tu-van` (react-hook-form + zod, ~35KB nén) và toàn bộ khu quản trị chỉ tải khi vào trang đó. Các trang công khai khác chỉ 2–6KB mỗi trang nên giữ trong file chính (tách ra lại thêm một lượt tải khi mở thẳng link).
- Hàng "Phổ biến" ở trang chủ luôn giữ sẵn chỗ → không đẩy nội dung xuống khi danh mục tải xong.
- Bỏ độ trễ giả 300–700ms của lớp dữ liệu demo trong bản build (vẫn giữ khi dev để thấy trạng thái đang tải).

## Giới hạn đã biết

| Giới hạn                                                                                                                                                             | Hướng xử lý khi có backend                                                                                   |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| **Dữ liệu chỉ nằm trong trình duyệt** (localStorage). Quản trị sửa dịch vụ trên máy A thì khách ở máy B không thấy; yêu cầu tư vấn khách gửi chỉ nằm trên máy khách. | Backend + cơ sở dữ liệu; `src/services/api.ts` đổi thân hàm thành `fetch('/api/...')`, component giữ nguyên. |
| **Đăng nhập giả lập**, mật khẩu nằm trong code (xem mục dưới).                                                                                                       | Đăng nhập ở server, cookie `HttpOnly`, kiểm tra phiên ở mọi API quản trị.                                    |
| **Ảnh tải lên lưu dạng chữ trong localStorage**, tối đa khoảng 5MB cho cả trang.                                                                                     | Lưu ảnh trên dịch vụ lưu trữ (S3, Cloudinary…), có sẵn nhiều cỡ ảnh.                                         |
| **SPA**: ảnh xem trước khi gửi link giống nhau ở mọi trang; SEO phụ thuộc Google chạy JS.                                                                            | Dựng HTML sẵn: SSR/SSG (React Router framework mode, Next.js, Astro…) hoặc chèn thẻ meta ở máy chủ/edge.     |
| **Trang không tồn tại vẫn trả mã HTTP 200** (hosting luôn trả `index.html`); đã có `noindex` để Google bỏ qua.                                                       | Có SSR/server thì trả đúng mã 404.                                                                           |
| Sitemap chỉ gồm 6 trang cố định, chưa có từng dịch vụ/album.                                                                                                         | Sinh sitemap từ cơ sở dữ liệu.                                                                               |
| Ảnh demo từ picsum.photos: ngẫu nhiên, phải chuyển hướng qua máy chủ khác nên tải chậm hơn.                                                                          | Thay bằng ảnh thật đã nén (xem [Thay bằng thông tin thật](#thay-bằng-thông-tin-thật)).                       |
| Số điện thoại, địa chỉ, email, mạng xã hội, số liệu đều là **dữ liệu giả**.                                                                                          | Sửa `src/constants/business.ts`.                                                                             |

## Khu quản trị (GIẢ LẬP – đọc kỹ)

Chỉ có khi `VITE_ENABLE_ADMIN=true` (mặc định khi `npm run dev`). Vào `/quan-tri`; khi chạy dev, trang đăng nhập hiện sẵn tài khoản demo (khai báo trong `src/data/adminAccount.ts`).

> ⚠️ **Đăng nhập hiện tại chỉ là giả lập, KHÔNG an toàn. Không dùng cho dữ liệu thật.**
>
> - Email và mật khẩu nằm trong mã nguồn. Nếu bật `VITE_ENABLE_ADMIN` khi build, chúng bị đóng gói vào file JavaScript gửi cho mọi khách truy cập; ai mở DevTools cũng đọc được. (Mặc định khi build đã tắt, nên bản đưa lên mạng không chứa tài khoản này.)
> - "Phiên đăng nhập" chỉ là một đoạn JSON trong `localStorage`. Ai tự ghi một đoạn giống vậy là vào được khu quản trị.
> - Dữ liệu (dịch vụ, album đã sửa, yêu cầu tư vấn) chỉ nằm trong **trình duyệt đang dùng**: máy khác, trình duyệt khác hoặc chế độ ẩn danh sẽ không thấy.
> - Ảnh tải lên được nén (cạnh dài 1200px, WebP chất lượng 0.8, mỗi ảnh ~100–300KB) rồi lưu dạng chữ (base64) trong localStorage. Đa số trình duyệt chỉ cho khoảng **5MB** mỗi trang web – tức vài chục ảnh. Bộ nhớ đầy thì form báo lỗi và không mất dữ liệu đang nhập.
>
> Khi làm backend: server kiểm tra mật khẩu (đã băm), cấp cookie phiên `HttpOnly`, và **kiểm tra phiên ở mọi API quản trị** (từ chối bằng HTTP 401). Phía frontend chỉ dùng phiên để quyết định hiện trang nào.

Muốn bỏ hết dữ liệu thử: DevTools → Application → Local Storage → xoá các khoá bắt đầu bằng `hysu.v1.`. Hoặc trong Tổng quan bấm **Khôi phục dữ liệu mẫu** (đưa dịch vụ và album về dữ liệu mẫu; yêu cầu tư vấn giữ nguyên).

## Khả năng truy cập

- Dùng được hoàn toàn bằng bàn phím: link "Bỏ qua đến nội dung chính", menu điện thoại, ngăn bộ lọc, lightbox ảnh và hộp xác nhận đều giữ focus bên trong khi mở, Esc để đóng và trả focus về nút đã mở.
- Viền focus đỏ trên nền sáng, vàng sáng trên nền tối (class `surface-dark` trong `src/index.css`).
- Màu chữ đạt tỉ lệ tương phản tối thiểu 4.5:1 (WCAG AA), kể cả chữ gợi ý trong ô nhập.
- Thứ tự tiêu đề h1 → h2 → h3 đúng trên mọi trang; tên đọc của link/nút khớp với chữ nhìn thấy.

## Công nghệ

| Công cụ                                    | Vai trò                     |
| ------------------------------------------ | --------------------------- |
| [Vite](https://vite.dev)                   | Dev server, build           |
| React 19 + TypeScript                      | Giao diện                   |
| [React Router](https://reactrouter.com)    | Chuyển trang (data router)  |
| [Tailwind CSS v4](https://tailwindcss.com) | Style, mobile-first         |
| [lucide-react](https://lucide.dev)         | Icon                        |
| react-hook-form + zod                      | Form và kiểm tra dữ liệu    |
| Vitest                                     | Unit test                   |
| oxlint, Prettier                           | Kiểm tra lỗi và format code |

## Bảng màu & font

| Tên (class Tailwind)  | Mã màu                | Dùng cho                                          |
| --------------------- | --------------------- | ------------------------------------------------- |
| `primary`             | `#8C1C2B`             | Màu chính (đỏ rượu vang)                          |
| `primary-dark`        | `#6B1420`             | Hover                                             |
| `gold` / `gold-light` | `#B8913A` / `#E9C77B` | Trang trí; `gold-light` dùng cho chữ trên nền tối |
| `blush`               | `#F3DCD4`             | Nền section, mục đang chọn                        |
| `cream`               | `#FBF6EF`             | Nền trang                                         |
| `ink`                 | `#3A2A25`             | Chữ chính, nền footer                             |
| `muted`               | `#6F5F58`             | Chữ phụ                                           |
| `line`                | `#E8DDD3`             | Viền                                              |
| `zalo` / `zalo-text`  | `#0068FF` / `#0056D6` | Nút Zalo; chữ Zalo trên nền sáng                  |

Font: **Playfair Display** cho tiêu đề, **Be Vietnam Pro** cho nội dung – lưu sẵn trong `src/assets/fonts/`.

## Tiến độ

- [x] **Phase 1a–1b:** dựng dự án, layout, dữ liệu mẫu, lớp api, trang chủ
- [x] **Phase 2 – Dọn dẹp:** chuyển từ "sàn nhiều nhà cung cấp" sang web của một doanh nghiệp; thông tin doanh nghiệp gom vào một file; dữ liệu demo 10 danh mục / 30 dịch vụ
- [x] **Phase 3:** danh sách dịch vụ: lọc theo danh mục, khoảng giá, từ khoá (không dấu); sắp xếp; "Xem thêm"; bộ lọc nằm trên URL; Vitest
- [x] **Phase 4:** chi tiết dịch vụ: thư viện ảnh + lightbox (←/→/Esc, vuốt), bảng các gói, cảm nhận khách, dịch vụ liên quan, thanh liên hệ trên điện thoại, 404
- [x] **Phase 5:** bảng giá (tính từ dữ liệu dịch vụ), album + chi tiết album (lightbox), trang giới thiệu
- [x] **Phase 6:** form tư vấn (react-hook-form + zod), điền sẵn dịch vụ/gói từ URL, lưu yêu cầu vào localStorage, màn hình cảm ơn
- [x] **Phase 7a:** khu quản trị phần 1 – đăng nhập demo, chặn route, tổng quan, ẩn/hiện/xoá dịch vụ, quản lý yêu cầu tư vấn
- [x] **Phase 7b:** form thêm/sửa dịch vụ: giá 5 kiểu (gói thêm/xoá/sắp xếp), upload ảnh có nén, cảnh báo rời trang khi chưa lưu
- [x] **Phase 8:** quản lý album (thêm/sửa/ẩn/xoá) – dùng chung khung form, ô slug, ô ảnh, danh sách với phần dịch vụ
- [x] **Phase 9:** hoàn thiện – bật/tắt khu quản trị bằng biến môi trường, SEO cơ bản (meta, Open Graph, icon, robots, sitemap), hiệu năng (font tự lưu, ảnh nhiều cỡ, tách code form tư vấn), bàn phím và tương phản, cấu hình Vercel/Netlify
- [x] **Deploy demo:** https://hy-su-lemon.vercel.app (Vercel CLI)
- [ ] **Tiếp theo:** backend (lưu dữ liệu, đăng nhập thật, lưu ảnh), SSR/SSG cho SEO và ảnh xem trước từng trang
