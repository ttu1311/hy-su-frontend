import clsx from 'clsx'
import {
  ExternalLink,
  Images,
  LayoutDashboard,
  LogOut,
  Menu,
  MessagesSquare,
  Store,
} from 'lucide-react'
import { Suspense, useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router'
import { BUSINESS } from '../../constants/business'
import { useAuth } from '../../hooks/useAuth'
import { Drawer } from '../ui/Drawer'
import { Logo } from '../ui/Logo'

const ADMIN_NAV = [
  { to: '/quan-tri', label: 'Tổng quan', icon: LayoutDashboard, end: true },
  { to: '/quan-tri/dich-vu', label: 'Dịch vụ', icon: Store, end: false },
  { to: '/quan-tri/album', label: 'Album', icon: Images, end: false },
  { to: '/quan-tri/yeu-cau', label: 'Yêu cầu tư vấn', icon: MessagesSquare, end: false },
]

/**
 * Khung riêng cho khu quản trị (không dùng header/footer của trang công khai):
 *  - Máy tính: thanh bên trái cố định.
 *  - Điện thoại: thanh trên cùng + nút ☰ mở ngăn kéo chứa cùng menu.
 */
export function DashboardLayout() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="bg-cream min-h-dvh lg:grid lg:grid-cols-[17.5rem_1fr]">
      {/* Khu quản trị không cần xuất hiện trên Google */}
      <meta name="robots" content="noindex, nofollow" />
      <a
        href="#admin-main"
        className="bg-primary sr-only z-50 rounded-md px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Bỏ qua đến nội dung chính
      </a>

      <aside className="border-line hidden border-r bg-white lg:block">
        <div className="sticky top-0 flex h-dvh flex-col p-5">
          <Logo />
          <p className="text-muted mt-2 text-xs font-semibold tracking-wider uppercase">Quản trị</p>
          <AdminNav className="mt-6 flex-1" />
          <AccountBox />
        </div>
      </aside>

      {/* Thanh trên cùng cho điện thoại/tablet */}
      <header className="border-line sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-4 lg:hidden">
        <Logo />
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-haspopup="dialog"
          className="hover:bg-blush inline-flex size-11 items-center justify-center rounded-full"
          aria-label="Mở menu quản trị"
        >
          <Menu className="size-6" aria-hidden="true" />
        </button>
      </header>
      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} title="Quản trị">
        <AdminNav onNavigate={() => setMenuOpen(false)} />
        <AccountBox className="border-line mt-8 border-t pt-6" />
      </Drawer>

      <main
        id="admin-main"
        tabIndex={-1}
        className="min-w-0 px-4 py-6 outline-none md:px-8 md:py-8"
      >
        {/* Suspense riêng cho phần nội dung: đang tải trang con thì thanh bên vẫn đứng yên */}
        <Suspense
          fallback={
            <p role="status" className="text-muted py-10 text-center">
              Đang tải…
            </p>
          }
        >
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}

function AdminNav({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Menu quản trị" className={className}>
      <ul className="space-y-1">
        {ADMIN_NAV.map(({ to, label, icon: Icon, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              onClick={onNavigate}
              className={({ isActive }) =>
                clsx(
                  'flex min-h-11 items-center gap-3 rounded-xl px-3 font-medium',
                  isActive ? 'bg-primary text-white' : 'hover:bg-blush/70',
                )
              }
            >
              <Icon className="size-5" aria-hidden="true" />
              {label}
            </NavLink>
          </li>
        ))}
        <li>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:bg-blush/70 flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm"
          >
            <ExternalLink className="size-5" aria-hidden="true" />
            Xem trang web {BUSINESS.name}
          </a>
        </li>
      </ul>
    </nav>
  )
}

function AccountBox({ className }: { className?: string }) {
  const { session, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <div className={clsx('text-sm', className)}>
      <p className="font-semibold">{session?.name}</p>
      <p className="text-muted truncate">{session?.email}</p>
      <button
        type="button"
        onClick={() => {
          logout()
          navigate('/quan-tri/dang-nhap', { replace: true })
        }}
        className="border-line hover:border-primary hover:text-primary mt-3 inline-flex min-h-10 items-center gap-2 rounded-full border px-4 font-medium"
      >
        <LogOut className="size-4" aria-hidden="true" />
        Đăng xuất
      </button>
    </div>
  )
}
