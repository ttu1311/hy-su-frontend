import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { AdminLoading } from '../../pages/admin/lazyAdminPages'
import { AuthProvider } from './AuthProvider'

/**
 * Gốc của mọi trang /quan-tri (kể cả trang đăng nhập):
 *  - AuthProvider chỉ bọc khu quản trị → trang công khai không dính gì tới đăng nhập.
 *  - noindex: không cho Google đưa trang quản trị lên kết quả tìm kiếm.
 *  - Suspense: hiện "Đang tải…" trong lúc tải file JS (lazy) của khu quản trị.
 * Chỉ được dùng khi VITE_ENABLE_ADMIN=true (xem src/router.tsx).
 */
export function AdminRoot() {
  return (
    <AuthProvider>
      <meta name="robots" content="noindex, nofollow" />
      <Suspense fallback={<AdminLoading />}>
        <Outlet />
      </Suspense>
    </AuthProvider>
  )
}
