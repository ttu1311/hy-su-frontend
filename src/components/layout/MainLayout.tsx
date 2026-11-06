import { Suspense, useEffect } from 'react'
import { matchPath, Outlet, useLocation } from 'react-router'
import { FloatingContact } from './FloatingContact'
import { Footer } from './Footer'
import { Header } from './Header'
import { SkipLink } from '../ui/SkipLink'

/** Khung chung cho các trang công khai: header + nội dung + footer */
export function MainLayout() {
  const { pathname } = useLocation()

  // SPA không tự cuộn lên đầu khi chuyển trang → tự làm
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink targetId="main" />
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {/* Trang tải lười (VD: /tu-van) – giữ chỗ cao bằng nửa màn hình để footer không nhảy */}
        <Suspense
          fallback={
            <p role="status" className="text-muted min-h-[60vh] py-20 text-center">
              Đang tải…
            </p>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      {/* Trang chi tiết dịch vụ có thanh liên hệ riêng ở đáy màn hình điện thoại */}
      <FloatingContact hideOnMobile={matchPath('/dich-vu/:serviceSlug', pathname) !== null} />
    </div>
  )
}
