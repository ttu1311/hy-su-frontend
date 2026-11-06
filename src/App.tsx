import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { RequireAuth } from './components/auth/RequireAuth'
import { MainLayout } from './components/layout/MainLayout'
import { AboutPage } from './pages/AboutPage'
import { AlbumDetailPage } from './pages/AlbumDetailPage'
import { AlbumListPage } from './pages/AlbumListPage'
import { HomePage } from './pages/HomePage'
import { InquiryPage } from './pages/InquiryPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PriceListPage } from './pages/PriceListPage'
import { ServiceDetailPage } from './pages/ServiceDetailPage'
import { ServiceListPage } from './pages/ServiceListPage'

/*
 * Khu quản trị tải "lười" (lazy): code của nó tách thành file JS riêng, chỉ tải khi vào /quan-tri.
 * Khách xem trang web không phải tải phần code quản trị → trang nhẹ hơn.
 * lazy() cần `export default`, nên đổi tên export thường thành default ngay tại đây.
 */
const DashboardLayout = lazy(() =>
  import('./components/admin/DashboardLayout').then((m) => ({ default: m.DashboardLayout })),
)
const AdminLoginPage = lazy(() =>
  import('./pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })),
)
const AdminOverviewPage = lazy(() =>
  import('./pages/admin/AdminOverviewPage').then((m) => ({ default: m.AdminOverviewPage })),
)
const AdminServicesPage = lazy(() =>
  import('./pages/admin/AdminServicesPage').then((m) => ({ default: m.AdminServicesPage })),
)
const AdminInquiriesPage = lazy(() =>
  import('./pages/admin/AdminInquiriesPage').then((m) => ({ default: m.AdminInquiriesPage })),
)
const AdminInquiryDetailPage = lazy(() =>
  import('./pages/admin/AdminInquiryDetailPage').then((m) => ({
    default: m.AdminInquiryDetailPage,
  })),
)

/** Hiện trong lúc tải file JS của khu quản trị */
function AdminLoading() {
  return (
    <p role="status" className="text-muted p-8 text-center">
      Đang tải khu quản trị…
    </p>
  )
}

/**
 * Khai báo route theo kiểu "declarative" của React Router:
 * <Route> lồng nhau → các trang con hiển thị trong <Outlet /> của layout cha.
 */
export default function App() {
  return (
    <Routes>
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

      {/* Khu quản trị: trang đăng nhập đứng riêng; mọi trang còn lại phải qua RequireAuth */}
      <Route
        path="quan-tri/dang-nhap"
        element={
          <Suspense fallback={<AdminLoading />}>
            <AdminLoginPage />
          </Suspense>
        }
      />
      <Route
        path="quan-tri"
        element={
          <RequireAuth>
            <Suspense fallback={<AdminLoading />}>
              <DashboardLayout />
            </Suspense>
          </RequireAuth>
        }
      >
        <Route index element={<AdminOverviewPage />} />
        <Route path="dich-vu" element={<AdminServicesPage />} />
        <Route path="yeu-cau" element={<AdminInquiriesPage />} />
        <Route path="yeu-cau/:inquiryId" element={<AdminInquiryDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
