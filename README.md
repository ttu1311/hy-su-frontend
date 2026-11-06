# Hỷ Sự – Sàn dịch vụ cưới hỏi (Frontend)

Website cho nhiều nhà cung cấp đăng dịch vụ cưới (cổng hoa, trang trí tiệc, tráp lễ, xe cưới, chụp ảnh, MC...). Khách xem, so sánh giá và liên hệ.

> **Giai đoạn hiện tại: chỉ có frontend.** Chưa có backend, mọi dữ liệu là dữ liệu mẫu (mock).

## Công nghệ

| Công cụ                                                    | Vai trò                     |
| ---------------------------------------------------------- | --------------------------- |
| [Vite](https://vite.dev)                                   | Chạy dev server, build      |
| React 19 + TypeScript                                      | Giao diện                   |
| [React Router](https://reactrouter.com) (declarative mode) | Chuyển trang                |
| [Tailwind CSS v4](https://tailwindcss.com)                 | Style, mobile-first         |
| [lucide-react](https://lucide.dev)                         | Icon                        |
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
| `npm run format`  | Tự format code bằng Prettier                                 |

**VS Code:** khi mở dự án, VS Code sẽ gợi ý cài các extension Tailwind CSS IntelliSense, Prettier, Oxc (khai báo trong `.vscode/extensions.json`).

## Cấu trúc thư mục

```
src/
├─ main.tsx              # Điểm khởi động: React + BrowserRouter
├─ App.tsx               # Khai báo các route
├─ index.css             # Tailwind + bảng màu, font (@theme)
├─ types/                # Kiểu dữ liệu: Service, Provider, PriceOption...
├─ data/                 # Dữ liệu mẫu (mock) – chỉ lớp api được đọc
├─ services/
│  ├─ api.ts             # CỔNG DUY NHẤT lấy dữ liệu (sau này thay bằng fetch)
│  └─ mockUtils.ts       # Giả độ trễ 300–700ms, giả lỗi bằng ?mockError=1
├─ hooks/useAsync.ts     # Trạng thái loading / success / error khi tải dữ liệu
├─ utils/                # formatPrice, formatRating, formatDate
├─ constants/            # Tên sàn, hotline, menu, đơn vị giá (số liệu GIẢ)
├─ components/
│  ├─ layout/            # MainLayout, Header, MobileMenu, Footer, FloatingContact
│  ├─ ui/                # Dùng chung: Skeleton, EmptyState, ErrorState, RatingStars...
│  ├─ service/           # PriceDisplay, ServiceCard
│  ├─ provider/          # ProviderCard
│  └─ home/              # 8 section của trang chủ
└─ pages/                # Mỗi file là một trang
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

- [x] **Phase 1a:** dựng dự án, Tailwind, màu/font, Header + menu mobile, Footer, trang chủ tạm
- [x] **Phase 1b:** types, dữ liệu mock, lớp api, trang chủ đủ 8 section, nút liên hệ nổi
- [ ] **Phase 2:** danh sách dịch vụ + lọc/sắp xếp
- [ ] **Phase 3:** chi tiết dịch vụ + hồ sơ nhà cung cấp
- [ ] **Phase 4:** form tư vấn + nút liên hệ
- [ ] **Phase 5:** đăng nhập/đăng ký giả lập
- [ ] **Phase 6a/6b:** khu vực nhà cung cấp
- [ ] **Phase 7:** quản trị, so sánh, bảng giá
- [ ] **Phase 8:** hoàn thiện, deploy
