import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router'
import { AdminRoot } from './components/auth/AdminRoot'
import { RequireAuth } from './components/auth/RequireAuth'
import { MainLayout } from './components/layout/MainLayout'
import { AboutPage } from './pages/AboutPage'
import { AlbumDetailPage } from './pages/AlbumDetailPage'
import { AlbumListPage } from './pages/AlbumListPage'
import { HomePage } from './pages/HomePage'
import { InquiryPage } from './pages/lazyPublicPages'
import { NotFoundPage } from './pages/NotFoundPage'
import { PriceListPage } from './pages/PriceListPage'
import { ServiceDetailPage } from './pages/ServiceDetailPage'
import { ServiceListPage } from './pages/ServiceListPage'
import {
  AdminAlbumEditorPage,
  AdminAlbumsPage,
  AdminInquiriesPage,
  AdminInquiryDetailPage,
  AdminLoginPage,
  AdminOverviewPage,
  AdminServiceEditorPage,
  AdminServicesPage,
  DashboardLayout,
} from './pages/admin/lazyAdminPages'

/**
 * Có khu quản trị /quan-tri hay không – đọc biến môi trường lúc BUILD (xem README).
 *  - `npm run dev`: bật (file .env.development).
 *  - `npm run build`: tắt (file .env.production), trừ khi đặt VITE_ENABLE_ADMIN=true.
 * Phải khai báo NGAY TRONG FILE NÀY: khi đó công cụ build biết chắc giá trị là `false`
 * và bỏ hẳn toàn bộ code quản trị (kể cả tài khoản demo) khỏi file JS. Đặt ở file khác
 * thì nhánh vẫn bị tắt nhưng code quản trị vẫn bị đóng gói kèm.
 */
const ADMIN_ENABLED = import.meta.env.VITE_ENABLE_ADMIN === 'true'

/**
 * Khai báo route bằng JSX rồi tạo "data router" (createBrowserRouter).
 * Dùng data router (thay cho <BrowserRouter> trước đây) để có useBlocker – chặn rời trang
 * khi form còn thay đổi chưa lưu. Cách khai báo <Route> lồng nhau vẫn y như cũ.
 */
export const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      {/* Trang công khai: header + footer + nút liên hệ nổi */}
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="dich-vu" element={<ServiceListPage />} />
        <Route path="dich-vu/:serviceSlug" element={<ServiceDetailPage />} />
        <Route path="danh-muc/:categorySlug" element={<ServiceListPage />} />
        <Route path="bang-gia" element={<PriceListPage />} />
        <Route path="album" element={<AlbumListPage />} />
        <Route path="album/:albumSlug" element={<AlbumDetailPage />} />
        <Route path="gioi-thieu" element={<AboutPage />} />
        <Route path="tu-van" element={<InquiryPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/*
        Khu quản trị – CHỈ có khi VITE_ENABLE_ADMIN=true (mặc định: bật khi dev, tắt khi build).
        Tắt thì /quan-tri rơi vào trang 404 ở trên, và code quản trị không nằm trong bản build.
      */}
      {ADMIN_ENABLED && (
        <Route path="quan-tri" element={<AdminRoot />}>
          <Route path="dang-nhap" element={<AdminLoginPage />} />
          {/* Mọi trang còn lại phải qua RequireAuth */}
          <Route
            element={
              <RequireAuth>
                <DashboardLayout />
              </RequireAuth>
            }
          >
            <Route index element={<AdminOverviewPage />} />
            <Route path="dich-vu" element={<AdminServicesPage />} />
            {/* Thêm mới và sửa dùng CHUNG một trang/form */}
            <Route path="dich-vu/moi" element={<AdminServiceEditorPage />} />
            <Route path="dich-vu/:serviceId/sua" element={<AdminServiceEditorPage />} />
            <Route path="album" element={<AdminAlbumsPage />} />
            <Route path="album/moi" element={<AdminAlbumEditorPage />} />
            <Route path="album/:albumId/sua" element={<AdminAlbumEditorPage />} />
            <Route path="yeu-cau" element={<AdminInquiriesPage />} />
            <Route path="yeu-cau/:inquiryId" element={<AdminInquiryDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>
      )}
    </>,
  ),
)
