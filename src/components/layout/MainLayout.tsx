import { useEffect } from 'react'
import { matchPath, Outlet, useLocation } from 'react-router'
import { FloatingContact } from './FloatingContact'
import { Footer } from './Footer'
import { Header } from './Header'

/** Khung chung cho các trang công khai: header + nội dung + footer */
export function MainLayout() {
  const { pathname } = useLocation()

  // SPA không tự cuộn lên đầu khi chuyển trang → tự làm
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      {/* Link ẩn, chỉ hiện khi bấm Tab: giúp người dùng bàn phím bỏ qua menu */}
      <a
        href="#main"
        className="bg-primary sr-only z-50 rounded-md px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Bỏ qua đến nội dung chính
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
      {/* Trang chi tiết dịch vụ có thanh liên hệ riêng ở đáy màn hình điện thoại */}
      <FloatingContact hideOnMobile={matchPath('/dich-vu/:serviceSlug', pathname) !== null} />
    </div>
  )
}
