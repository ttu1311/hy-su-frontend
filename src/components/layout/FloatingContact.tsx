import clsx from 'clsx'
import { MessageCircle, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { BUSINESS } from '../../constants/business'
import { ZaloIcon } from '../ui/SocialIcons'

/**
 * Nút liên hệ nổi góc phải dưới: Gọi hotline / Zalo / Messenger của doanh nghiệp.
 * Trang chi tiết dịch vụ (Phase 3) sẽ dùng thanh liên hệ dưới đáy thay cho nút này.
 */
export function FloatingContact({ hideOnMobile = false }: { hideOnMobile?: boolean }) {
  return (
    <nav
      aria-label="Liên hệ nhanh"
      className={clsx(
        'fixed right-3 bottom-4 z-30 md:right-6 md:bottom-6',
        hideOnMobile && 'hidden md:block',
      )}
    >
      <ul className="flex flex-col gap-3">
        {/* Điện thoại chỉ hiện Zalo + Gọi để đỡ che nội dung; Messenger hiện từ tablet trở lên */}
        {BUSINESS.messengerUrl && (
          <li className="hidden md:block">
            <ContactButton
              href={BUSINESS.messengerUrl}
              label="Nhắn tin Messenger"
              className="bg-white text-[#0866ff]"
              external
            >
              <MessageCircle className="size-6" aria-hidden="true" />
            </ContactButton>
          </li>
        )}
        <li>
          <ContactButton
            href={BUSINESS.zaloUrl}
            label="Chat Zalo"
            className="bg-[#0068ff] text-white"
            external
          >
            <ZaloIcon className="size-7" />
          </ContactButton>
        </li>
        <li>
          <ContactButton
            href={BUSINESS.hotlineHref}
            label={`Gọi hotline ${BUSINESS.hotline}`}
            className="bg-primary text-white"
          >
            {/* Vòng sóng lan ra để thu hút sự chú ý; tắt nếu người dùng chọn giảm chuyển động */}
            <span
              aria-hidden="true"
              className="bg-primary/40 absolute inset-0 animate-ping rounded-full motion-reduce:hidden"
            />
            <Phone className="relative size-6" aria-hidden="true" />
          </ContactButton>
        </li>
      </ul>
    </nav>
  )
}

function ContactButton({
  href,
  label,
  className,
  external = false,
  children,
}: {
  href: string
  label: string
  className: string
  external?: boolean
  children: ReactNode
}) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className={clsx(
        'relative inline-flex size-12 items-center justify-center rounded-full shadow-lg ring-1 ring-black/5 transition-transform hover:scale-105 motion-reduce:transition-none md:size-14',
        className,
      )}
    >
      {children}
    </a>
  )
}
