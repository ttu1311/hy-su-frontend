import clsx from 'clsx'
import { Phone, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router'
import { BUSINESS } from '../../constants/business'
import { CONSULT_LINK, isNavItemActive, MAIN_NAV } from '../../constants/navigation'
import { Logo } from '../ui/Logo'
import { ZaloIcon } from '../ui/SocialIcons'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

/**
 * Menu trượt từ phải cho điện thoại/tablet.
 * Dùng thẻ <dialog> có sẵn của trình duyệt: tự giữ focus bên trong,
 * bấm Esc để đóng, trình đọc màn hình hiểu đây là hộp thoại.
 */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const { pathname } = useLocation()

  // Đồng bộ state `open` của React với trạng thái mở/đóng của <dialog>
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-label="Menu điều hướng"
      // Sự kiện close bắn ra cả khi người dùng bấm Esc → báo cho component cha
      onClose={onClose}
      // Bấm vào vùng tối (backdrop) bên ngoài thì đóng menu
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="drawer-right bg-cream text-ink backdrop:bg-ink/50 fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[86vw] max-w-sm p-0 shadow-2xl"
    >
      <div className="flex h-full flex-col">
        <div className="border-line flex items-center justify-between border-b px-4 py-3">
          <Logo onClick={onClose} />
          <button
            type="button"
            onClick={onClose}
            className="text-ink hover:bg-blush inline-flex size-11 items-center justify-center rounded-full"
            aria-label="Đóng menu"
          >
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Điều hướng chính" className="flex-1 overflow-y-auto px-2 py-4">
          <ul className="space-y-1">
            {MAIN_NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  aria-current={isNavItemActive(item, pathname) ? 'page' : undefined}
                  onClick={onClose}
                  className={clsx(
                    'flex min-h-12 items-center rounded-xl px-4 text-base font-medium',
                    isNavItemActive(item, pathname) ? 'bg-blush text-primary' : 'hover:bg-blush/60',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-line space-y-3 border-t p-4">
          <Link
            to={CONSULT_LINK.to}
            onClick={onClose}
            className="bg-primary hover:bg-primary-dark flex min-h-12 items-center justify-center rounded-full px-5 font-semibold text-white"
          >
            {CONSULT_LINK.label}
          </Link>
          <div className="grid grid-cols-2 gap-3">
            <a
              href={BUSINESS.hotlineHref}
              className="border-primary text-primary hover:bg-blush flex min-h-12 items-center justify-center gap-2 rounded-full border px-4 font-semibold"
            >
              <Phone className="size-4" aria-hidden="true" />
              Gọi ngay
            </a>
            <a
              href={BUSINESS.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-primary text-primary hover:bg-blush flex min-h-12 items-center justify-center gap-2 rounded-full border px-4 font-semibold"
            >
              <ZaloIcon className="size-5" />
              Chat Zalo
            </a>
          </div>
          <p className="text-muted text-center text-sm">Hotline: {BUSINESS.hotline}</p>
        </div>
      </div>
    </dialog>
  )
}
