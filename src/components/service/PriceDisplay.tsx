import clsx from 'clsx'
import type { PriceOption } from '../../types'
import { getPriceParts } from '../../utils/formatPrice'

interface PriceDisplayProps {
  price: PriceOption
  /** 'card': trên thẻ dịch vụ; 'detail': chữ to hơn, dùng ở trang chi tiết (Phase 3) */
  size?: 'card' | 'detail'
  className?: string
}

/**
 * Hiện giá theo 5 kiểu:
 *   fixed    → 3.500.000 đ / cổng
 *   from     → Từ 2.000.000 đ / buổi
 *   range    → 1.500.000 – 3.000.000 đ / giờ
 *   packages → Từ 3.500.000 đ / cổng · 3 gói
 *   contact  → Liên hệ báo giá
 */
export function PriceDisplay({ price, size = 'card', className }: PriceDisplayProps) {
  const parts = getPriceParts(price)
  const isDetail = size === 'detail'

  if (parts.isContact) {
    return (
      <p
        className={clsx(
          'text-primary font-semibold',
          isDetail ? 'text-2xl' : 'text-base',
          className,
        )}
      >
        {parts.main}
      </p>
    )
  }

  return (
    <p className={clsx('flex flex-wrap items-baseline gap-x-1.5', className)}>
      {parts.prefix && <span className="text-muted text-sm whitespace-nowrap">{parts.prefix}</span>}
      <span
        className={clsx(
          'text-primary font-bold whitespace-nowrap tabular-nums',
          isDetail ? 'text-2xl md:text-3xl' : 'text-lg',
        )}
      >
        {parts.main}
      </span>
      {parts.unit && <span className="text-muted text-sm whitespace-nowrap">{parts.unit}</span>}
      {parts.extra && (
        <span className="text-muted text-sm whitespace-nowrap">
          <span aria-hidden="true">· </span>
          {parts.extra}
        </span>
      )}
    </p>
  )
}
