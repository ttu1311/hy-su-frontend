import clsx from 'clsx'
import { Clock, Menu, Phone } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { BUSINESS } from '../../constants/business'
import { CONSULT_LINK, isNavItemActive, MAIN_NAV } from '../../constants/navigation'
import { Logo } from '../ui/Logo'
import { MobileMenu } from './MobileMenu'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <>
      {/* Thanh thông tin trên cùng – chỉ hiện từ tablet trở lên, cuộn đi theo trang */}
      <div className="bg-primary surface-dark hidden text-sm text-white md:block">
        <div className="container-page flex h-9 items-center justify-between">
          <p>
            {BUSINESS.tagline} tại {BUSINESS.serviceAreas.slice(0, 3).join(', ')} và lân cận
          </p>
          <div className="flex items-center gap-6">
            {BUSINESS.workingHours.map((wh) => (
              <p key={wh.days} className="hidden items-center gap-1.5 lg:flex">
                <Clock className="size-3.5" aria-hidden="true" />
                {wh.days}: {wh.hours}
              </p>
            ))}
            <a href={BUSINESS.hotlineHref} className="flex items-center gap-1.5 hover:underline">
              <Phone className="size-3.5" aria-hidden="true" />
              Hotline: {BUSINESS.hotline}
            </a>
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
                  <Link
                    to={item.to}
                    aria-current={isNavItemActive(item, pathname) ? 'page' : undefined}
                    className={clsx(
                      'rounded-full px-3 py-2 text-[0.95rem] font-medium whitespace-nowrap transition-colors xl:px-4',
                      isNavItemActive(item, pathname)
                        ? 'bg-blush text-primary'
                        : 'hover:text-primary',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={BUSINESS.hotlineHref}
              className="text-primary hover:bg-blush inline-flex size-11 items-center justify-center rounded-full md:hidden"
              aria-label={`Gọi hotline ${BUSINESS.hotline}`}
            >
              <Phone className="size-5" aria-hidden="true" />
            </a>
            <Link
              to={CONSULT_LINK.to}
              className="bg-primary hover:bg-primary-dark hidden min-h-11 items-center rounded-full px-5 font-semibold whitespace-nowrap text-white shadow-sm transition-colors md:inline-flex"
            >
              {CONSULT_LINK.label}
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
