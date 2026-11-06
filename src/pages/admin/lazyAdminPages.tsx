import { lazy } from 'react'

/*
 * Khu quản trị tải "lười" (lazy): code của nó tách thành file JS riêng, chỉ tải khi vào /quan-tri.
 * Khách xem trang web không phải tải phần code quản trị → trang nhẹ hơn.
 * lazy() cần `export default`, nên đổi tên export thường thành default ngay tại đây.
 */
export const DashboardLayout = lazy(() =>
  import('../../components/admin/DashboardLayout').then((m) => ({ default: m.DashboardLayout })),
)
export const AdminLoginPage = lazy(() =>
  import('./AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })),
)
export const AdminOverviewPage = lazy(() =>
  import('./AdminOverviewPage').then((m) => ({ default: m.AdminOverviewPage })),
)
export const AdminServicesPage = lazy(() =>
  import('./AdminServicesPage').then((m) => ({ default: m.AdminServicesPage })),
)
export const AdminInquiriesPage = lazy(() =>
  import('./AdminInquiriesPage').then((m) => ({ default: m.AdminInquiriesPage })),
)
export const AdminServiceEditorPage = lazy(() =>
  import('./AdminServiceEditorPage').then((m) => ({
    default: m.AdminServiceEditorPage,
  })),
)
export const AdminInquiryDetailPage = lazy(() =>
  import('./AdminInquiryDetailPage').then((m) => ({
    default: m.AdminInquiryDetailPage,
  })),
)

/** Hiện trong lúc tải file JS của khu quản trị */
export function AdminLoading() {
  return (
    <p role="status" className="text-muted p-8 text-center">
      Đang tải khu quản trị…
    </p>
  )
}
export const AdminAlbumsPage = lazy(() =>
  import('./AdminAlbumsPage').then((m) => ({ default: m.AdminAlbumsPage })),
)
export const AdminAlbumEditorPage = lazy(() =>
  import('./AdminAlbumEditorPage').then((m) => ({ default: m.AdminAlbumEditorPage })),
)
