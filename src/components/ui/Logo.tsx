import clsx from 'clsx'
import { Link } from 'react-router'
import { BUSINESS } from '../../constants/business'

interface LogoProps {
  /** 'dark' cho nền sáng (header), 'light' cho nền tối (footer) */
  tone?: 'dark' | 'light'
  onClick?: () => void
}

export function Logo({ tone = 'dark', onClick }: LogoProps) {
  return (
    <Link to="/" onClick={onClick} className="inline-flex items-center gap-2.5 rounded-md">
      {/* Có ảnh logo trong BUSINESS.logo thì dùng ảnh, không thì dùng biểu tượng vẽ sẵn */}
      {BUSINESS.logo ? (
        <img src={BUSINESS.logo} alt="" className="size-9 shrink-0 object-contain md:size-10" />
      ) : (
        <RingsMark className="size-9 shrink-0 md:size-10" />
      )}
      <span className="flex flex-col leading-none">
        <span
          className={clsx(
            'font-heading text-2xl font-bold md:text-[1.7rem]',
            tone === 'dark' ? 'text-primary' : 'text-cream',
          )}
        >
          {BUSINESS.name}
        </span>
        <span
          className={clsx(
            'mt-1 text-[0.65rem] font-medium tracking-[0.2em] whitespace-nowrap uppercase',
            tone === 'dark' ? 'text-muted' : 'text-cream/70',
          )}
        >
          {BUSINESS.tagline}
        </span>
      </span>
      {/* Tên gọi của link = chữ đang hiện + "về trang chủ" (không dùng aria-label để tên đọc ra
          khớp với chữ nhìn thấy – người dùng điều khiển bằng giọng nói gọi đúng được) */}
      <span className="sr-only">– về trang chủ</span>
    </Link>
  )
}

/** Biểu tượng hai chiếc nhẫn lồng nhau – vẽ bằng SVG nên sắc nét ở mọi kích thước */
function RingsMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="#8C1C2B" />
      <g fill="none" stroke="#E9C77B" strokeWidth="4">
        <circle cx="25" cy="34" r="12" />
        <circle cx="39" cy="34" r="12" />
      </g>
      <path d="M39 16l4 5-4 4-4-4z" fill="#FBF6EF" />
    </svg>
  )
}
