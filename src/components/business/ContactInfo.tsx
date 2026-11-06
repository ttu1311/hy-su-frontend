import clsx from 'clsx'
import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { BUSINESS } from '../../constants/business'
import { ZaloIcon } from '../ui/SocialIcons'

interface ContactInfoProps {
  /** 'dark': chữ sáng trên nền tối (footer); 'light': chữ tối trên nền sáng */
  tone?: 'light' | 'dark'
  /** Hiện thêm dòng khu vực phục vụ */
  showServiceAreas?: boolean
  className?: string
}

/**
 * Danh sách thông tin liên hệ lấy từ business.ts: hotline, Zalo, email, địa chỉ (mở Google Maps),
 * giờ làm việc. Dùng ở footer và trang Giới thiệu – sửa business.ts là cả hai nơi đổi theo.
 */
export function ContactInfo({
  tone = 'light',
  showServiceAreas = false,
  className,
}: ContactInfoProps) {
  const dark = tone === 'dark'
  const iconClass = clsx('mt-0.5 size-4 shrink-0', dark ? 'text-gold-light' : 'text-primary')
  const linkClass = clsx(
    'inline-flex items-start gap-2',
    dark ? 'hover:text-white' : 'hover:text-primary',
  )

  return (
    <ul className={clsx('space-y-2.5 text-sm', className)}>
      <li>
        <a href={BUSINESS.hotlineHref} className={linkClass}>
          <Phone className={iconClass} aria-hidden="true" />
          Hotline: {BUSINESS.hotline}
        </a>
      </li>
      <li>
        <ExternalLink href={BUSINESS.zaloUrl} className={linkClass}>
          <ZaloIcon className={iconClass} />
          Zalo: {BUSINESS.hotline}
        </ExternalLink>
      </li>
      <li>
        <a href={`mailto:${BUSINESS.email}`} className={linkClass}>
          <Mail className={iconClass} aria-hidden="true" />
          {BUSINESS.email}
        </a>
      </li>
      <li>
        <ExternalLink href={BUSINESS.mapUrl} className={linkClass}>
          <MapPin className={iconClass} aria-hidden="true" />
          <span>
            {BUSINESS.address}
            <span className="sr-only"> (mở Google Maps)</span>
          </span>
        </ExternalLink>
      </li>
      {BUSINESS.workingHours.map((wh) => (
        <li key={wh.days} className="flex items-start gap-2">
          <Clock className={iconClass} aria-hidden="true" />
          <span>
            {wh.days}: {wh.hours}
          </span>
        </li>
      ))}
      {showServiceAreas && (
        <li className="flex items-start gap-2">
          <Navigation className={iconClass} aria-hidden="true" />
          <span>Phục vụ: {BUSINESS.serviceAreas.join(', ')}</span>
        </li>
      )}
    </ul>
  )
}

function ExternalLink({
  href,
  className,
  children,
}: {
  href: string
  className: string
  children: ReactNode
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  )
}
