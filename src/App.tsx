import { Route, Routes } from 'react-router'
import { MainLayout } from './components/layout/MainLayout'
import { AboutPage } from './pages/AboutPage'
import { AlbumDetailPage } from './pages/AlbumDetailPage'
import { AlbumListPage } from './pages/AlbumListPage'
import { HomePage } from './pages/HomePage'
import { InquiryPage } from './pages/InquiryPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PlaceholderPage } from './pages/PlaceholderPage'
import { PriceListPage } from './pages/PriceListPage'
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
        <Route path="bang-gia" element={<PriceListPage />} />
        <Route path="album" element={<AlbumListPage />} />
        <Route path="album/:albumSlug" element={<AlbumDetailPage />} />
        <Route path="gioi-thieu" element={<AboutPage />} />
        <Route path="tu-van" element={<InquiryPage />} />
        <Route path="quan-tri/*" element={<PlaceholderPage title="Quản trị" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
