import { Route, Routes } from 'react-router'
import { MainLayout } from './components/layout/MainLayout'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PlaceholderPage } from './pages/PlaceholderPage'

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
        <Route path="dich-vu" element={<PlaceholderPage title="Dịch vụ" />} />
        <Route path="dich-vu/:serviceSlug" element={<PlaceholderPage title="Chi tiết dịch vụ" />} />
        <Route
          path="danh-muc/:categorySlug"
          element={<PlaceholderPage title="Danh mục dịch vụ" />}
        />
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
