# Hỷ Sự – Dịch vụ cưới hỏi trọn gói (Frontend)

Website giới thiệu dịch vụ của **một** đơn vị cưới hỏi trọn gói: cổng hoa, bàn thờ gia tiên, trang trí tiệc, tráp lễ, rạp – bàn ghế – âm thanh, xe cưới, chụp ảnh, trang điểm, MC, ban nhạc. Khách xem dịch vụ, bảng giá, album và gửi yêu cầu tư vấn; chủ doanh nghiệp quản lý nội dung trong khu quản trị.

> **Giai đoạn hiện tại: chỉ có frontend.** Chưa có backend, mọi dữ liệu là dữ liệu demo (mock).

## Thay bằng thông tin thật

| Muốn sửa                                                                                       | Sửa file                      |
| ---------------------------------------------------------------------------------------------- | ----------------------------- |
| Tên, hotline, Zalo, địa chỉ, giờ làm việc, giới thiệu, số liệu, khu vực phục vụ, ảnh trang trí | `src/constants/business.ts`   |
| Menu                                                                                           | `src/constants/navigation.ts` |
| Danh mục                                                                                       | `src/data/categories.ts`      |
| Dịch vụ và giá                                                                                 | `src/data/services.ts`        |
| Album                                                                                          | `src/data/albums.ts`          |
| Cảm nhận khách hàng                                                                            | `src/data/testimonials.ts`    |
| Lý do chọn chúng tôi                                                                           | `src/constants/whyUs.ts`      |

Ảnh hiện lấy từ picsum.photos (ảnh ngẫu nhiên, không phải ảnh cưới). Ảnh thật đặt trong `public/images/` rồi thay đường dẫn trong các file trên.

## Công nghệ

| Công cụ                                                    | Vai trò                     |
| ---------------------------------------------------------- | --------------------------- |
| [Vite](https://vite.dev)                                   | Chạy dev server, build      |
| React 19 + TypeScript                                      | Giao diện                   |
| [React Router](https://reactrouter.com) (declarative mode) | Chuyển trang                |
| [Tailwind CSS v4](https://tailwindcss.com)                 | Style, mobile-first         |
| [lucide-react](https://lucide.dev)                         | Icon                        |
| react-hook-form + zod                                      | Form và kiểm tra dữ liệu    |
| oxlint, Prettier                                           | Kiểm tra lỗi và format code |

## Chạy trên máy (macOS)

### 1. Cài Node.js (một lần)

Cần Node.js **22.12 trở lên** (khuyên dùng bản LTS). Kiểm tra bằng lệnh:

```bash
node -v
```

Nếu chưa có hoặc phiên bản cũ, cài bằng Homebrew:

```bash
brew install node
```

hoặc dùng [nvm](https://github.com/nvm-sh/nvm) nếu muốn đổi qua lại nhiều phiên bản:

```bash
nvm install --lts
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

Mở trình duyệt tại địa chỉ hiện trong terminal (thường là http://localhost:5173).

**Xem trên điện thoại thật** (điện thoại và Mac cùng mạng Wi-Fi):

```bash
npm run dev -- --host
```

Rồi mở địa chỉ `Network: http://192.168.x.x:5173` hiện trong terminal bằng điện thoại.

**Thử trạng thái lỗi:** mở http://localhost:5173/?mockError=1. Mọi lời gọi dữ liệu sẽ báo lỗi, kèm nút "Thử lại".

## Các lệnh

| Lệnh              | Tác dụng                                                     |
| ----------------- | ------------------------------------------------------------ |
| `npm run dev`     | Chạy dev server, tự tải lại khi sửa code                     |
| `npm run build`   | Kiểm tra kiểu TypeScript và build bản production vào `dist/` |
| `npm run preview` | Chạy thử bản đã build                                        |
| `npm run lint`    | Tìm lỗi code bằng oxlint                                     |
| `npm test`        | Chạy unit test (Vitest)                                      |
| `npm run format`  | Tự format code bằng Prettier                                 |

**VS Code:** khi mở dự án, VS Code sẽ gợi ý cài các extension Tailwind CSS IntelliSense, Prettier, Oxc (khai báo trong `.vscode/extensions.json`).

## Khu quản trị (GIẢ LẬP – đọc kỹ)

Vào `/quan-tri`. Khi chạy `npm run dev`, trang đăng nhập hiện sẵn tài khoản demo (khai báo trong `src/data/adminAccount.ts`).

> ⚠️ **Đăng nhập hiện tại chỉ là giả lập, KHÔNG an toàn. Không dùng cho dữ liệu thật.**
>
> - Email và mật khẩu nằm trong mã nguồn, nên bị đóng gói vào file JavaScript gửi cho mọi khách truy cập; ai mở DevTools cũng đọc được.
> - "Phiên đăng nhập" chỉ là một đoạn JSON trong `localStorage`. Ai tự ghi một đoạn giống vậy là vào được khu quản trị.
> - Dữ liệu (dịch vụ đã sửa, yêu cầu tư vấn) chỉ nằm trong **trình duyệt đang dùng**: máy khác, trình duyệt khác hoặc chế độ ẩn danh sẽ không thấy.
> - Ảnh tải lên được nén (cạnh dài 1200px, WebP chất lượng 0.8, mỗi ảnh ~100–300KB) rồi lưu dạng chữ (base64) trong localStorage. Đa số trình duyệt chỉ cho khoảng **5MB** mỗi trang web – tức vài chục ảnh. Bộ nhớ đầy thì form báo lỗi và không mất dữ liệu đang nhập. Khi có backend, ảnh sẽ lưu trên dịch vụ lưu trữ (S3/Cloudinary…).
>
> Khi làm backend: server kiểm tra mật khẩu (đã băm), cấp cookie phiên `HttpOnly`, và **kiểm tra phiên ở mọi API quản trị** (từ chối bằng HTTP 401). Phía frontend chỉ dùng phiên để quyết định hiện trang nào.

Muốn bỏ hết dữ liệu thử: DevTools → Application → Local Storage → xoá các khoá bắt đầu bằng `hysu.v1.`. Hoặc trong Tổng quan bấm **Khôi phục dữ liệu mẫu** (đưa dịch vụ và album về dữ liệu mẫu; yêu cầu tư vấn giữ nguyên).

## Cấu trúc thư mục

```
src/
├─ main.tsx              # Điểm khởi động: React + RouterProvider
├─ router.tsx            # Khai báo các route (data router)
├─ index.css             # Tailwind + bảng màu, font (@theme)
├─ types/                # Kiểu dữ liệu: Service, Provider, PriceOption...
├─ data/                 # Dữ liệu mẫu (mock) – chỉ lớp api được đọc
├─ services/
│  ├─ api.ts             # CỔNG DUY NHẤT lấy dữ liệu (sau này thay bằng fetch)
│  └─ mockUtils.ts       # Giả độ trễ 300–700ms, giả lỗi bằng ?mockError=1
├─ hooks/                # useAsync (tải dữ liệu), useServiceFilters (bộ lọc ↔ URL), useToast
├─ validation/           # Quy tắc kiểm tra form (zod) + test
├─ utils/                # formatPrice, formatRating, formatDate
├─ constants/            # Thông tin doanh nghiệp, menu, đơn vị giá (số liệu GIẢ)
├─ components/
│  ├─ layout/            # MainLayout, Header, MobileMenu, Footer, FloatingContact
│  ├─ ui/                # Dùng chung: Skeleton, EmptyState, ErrorState, RatingStars...
│  ├─ admin/             # DashboardLayout, ContentListManager, AdminEditorPage…
│  │  ├─ form/           # Dùng chung cho form dịch vụ + album: AdminEditorForm, SlugField, ImageUploader…
│  │  ├─ service-form/   # Riêng dịch vụ: ServiceForm, PriceEditor, gói giá
│  │  └─ album-form/     # Riêng album: AlbumForm
│  ├─ auth/              # AuthProvider, RequireAuth (chặn route)
│  ├─ album/             # AlbumCard, PhotoGrid
│  ├─ business/          # ContactInfo, BusinessStats (lấy từ business.ts)
│  ├─ service/           # PriceDisplay, ServiceCard, ImageGallery, PricePackages, bộ lọc…
│  └─ home/              # 8 section của trang chủ
└─ pages/                # Mỗi file là một trang; pages/admin/ cho khu quản trị
```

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

Font: **Playfair Display** cho tiêu đề và **Be Vietnam Pro** cho nội dung. Cả hai đều hỗ trợ tiếng Việt và được nạp từ Google Fonts trong `index.html`.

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
- [ ] **Phase 9:** hoàn thiện, deploy
