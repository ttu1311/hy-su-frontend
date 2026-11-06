import clsx from 'clsx'
import { Menu, Phone } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { MAIN_NAV, SITE } from '../../constants/site'
import { Logo } from '../ui/Logo'
import { MobileMenu } from './MobileMenu'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {/* Thanh thông tin trên cùng – chỉ hiện từ tablet trở lên, cuộn đi theo trang */}
      <div className="bg-primary hidden text-sm text-white md:block">
        <div className="container-page flex h-9 items-center justify-between">
          <p>Kết nối bạn với nhà cung cấp dịch vụ cưới uy tín</p>
          <div className="flex items-center gap-6">
            <a href={SITE.hotlineHref} className="flex items-center gap-1.5 hover:underline">
              <Phone className="size-3.5" aria-hidden="true" />
              Hotline: {SITE.hotline}
            </a>
            <Link to="/kenh-ncc" className="hover:underline">
              Dành cho nhà cung cấp
            </Link>
          </div>
        </div>
      </div>

      {/* Thanh chính – dính trên đầu khi cuộn */}
      <header className="border-line bg-cream/95 sticky top-0 z-40 border-b backdrop-blur">
        <div className="container-page flex h-16 items-center justify-between gap-4 md:h-20">
          <Logo />

          {/* Menu ngang cho desktop (≥1024px) */}
          <nav aria-label="Điều hướng chính" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {MAIN_NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      clsx(
                        'rounded-full px-3 py-2 text-[0.95rem] font-medium whitespace-nowrap transition-colors xl:px-4',
                        isActive ? 'bg-blush text-primary' : 'hover:text-primary',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/dang-nhap"
              className="hover:text-primary hidden min-h-11 items-center rounded-full px-3 font-medium whitespace-nowrap md:inline-flex xl:px-4"
            >
              Đăng nhập
            </Link>
            <Link
              to="/kenh-ncc/dich-vu/moi"
              className="bg-primary hover:bg-primary-dark hidden min-h-11 items-center rounded-full px-5 font-semibold whitespace-nowrap text-white shadow-sm transition-colors md:inline-flex"
            >
              Đăng dịch vụ
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="text-ink hover:bg-blush inline-flex size-11 items-center justify-center rounded-full lg:hidden"
              aria-label="Mở menu"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
            >
              <Menu className="size-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
