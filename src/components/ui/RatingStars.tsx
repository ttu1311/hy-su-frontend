import clsx from 'clsx'
import { Star } from 'lucide-react'
import { formatRating } from '../../utils/formatRating'

interface RatingStarsProps {
  average: number
  count?: number
  /** 'compact': một ngôi sao + điểm (thẻ dịch vụ); 'full': 5 ngôi sao */
  variant?: 'compact' | 'full'
  className?: string
}

export function RatingStars({ average, count, variant = 'compact', className }: RatingStarsProps) {
  const label =
    count === undefined
      ? `Đánh giá ${formatRating(average)} trên 5`
      : `Đánh giá ${formatRating(average)} trên 5, ${count} lượt`

  if (variant === 'full') {
    return (
      <span className={clsx('inline-flex items-center gap-0.5', className)}>
        <span className="sr-only">{label}</span>
        {[1, 2, 3, 4, 5].map((n) => (
          <Star
            key={n}
            aria-hidden="true"
            className={clsx(
              'size-4',
              n <= Math.round(average) ? 'fill-gold text-gold' : 'text-line fill-transparent',
            )}
          />
        ))}
      </span>
    )
  }

  return (
    <span
      className={clsx(
        'inline-flex shrink-0 items-center gap-1 text-sm whitespace-nowrap',
        className,
      )}
    >
      <Star className="fill-gold text-gold size-4" aria-hidden="true" />
      <span className="sr-only">{label}</span>
      <span aria-hidden="true">
        <span className="font-semibold">{formatRating(average)}</span>
        {count !== undefined && <span className="text-muted"> ({count})</span>}
      </span>
    </span>
  )
}
