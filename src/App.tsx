import { Route, Routes } from 'react-router'
import { MainLayout } from './components/layout/MainLayout'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PlaceholderPage } from './pages/PlaceholderPage'

/**
 * Khai báo route theo kiểu "declarative" của React Router:
 * <Route> lồng nhau → các trang con hiển thị trong <Outlet /> của MainLayout.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="dich-vu" element={<PlaceholderPage title="Dịch vụ" />} />
        <Route path="dich-vu/:serviceSlug" element={<PlaceholderPage title="Chi tiết dịch vụ" />} />
        <Route
          path="danh-muc/:categorySlug"
          element={<PlaceholderPage title="Danh mục dịch vụ" />}
        />
        <Route path="nha-cung-cap" element={<PlaceholderPage title="Nhà cung cấp" />} />
        <Route
          path="nha-cung-cap/:providerSlug"
          element={<PlaceholderPage title="Hồ sơ nhà cung cấp" />}
        />
        <Route path="bang-gia" element={<PlaceholderPage title="Bảng giá" />} />
        <Route path="tu-van" element={<PlaceholderPage title="Tư vấn" />} />
        <Route path="dang-nhap" element={<PlaceholderPage title="Đăng nhập" />} />
        <Route path="dang-ky" element={<PlaceholderPage title="Đăng ký" />} />
        <Route path="kenh-ncc/*" element={<PlaceholderPage title="Kênh nhà cung cấp" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
