import { Route, Routes } from 'react-router'
import { MainLayout } from './components/layout/MainLayout'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PlaceholderPage } from './pages/PlaceholderPage'
import { ServiceDetailPage } from './pages/ServiceDetailPage'
import { ServiceListPage } from './pages/ServiceListPage'

/**
 * Khai báo route theo kiểu "declarative" của React Router:
 * <Route> lồng nhau → các trang con hiển thị trong <Outlet /> của MainLayout.
 * PlaceholderPage là trang tạm – được thay dần qua từng phase.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="dich-vu" element={<ServiceListPage />} />
        <Route path="dich-vu/:serviceSlug" element={<ServiceDetailPage />} />
        <Route path="danh-muc/:categorySlug" element={<ServiceListPage />} />
        <Route path="bang-gia" element={<PlaceholderPage title="Bảng giá" />} />
        <Route path="album" element={<PlaceholderPage title="Album" />} />
        <Route path="album/:albumSlug" element={<PlaceholderPage title="Chi tiết album" />} />
        <Route path="gioi-thieu" element={<PlaceholderPage title="Giới thiệu" />} />
        <Route path="tu-van" element={<PlaceholderPage title="Tư vấn & liên hệ" />} />
        <Route path="quan-tri/*" element={<PlaceholderPage title="Quản trị" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
