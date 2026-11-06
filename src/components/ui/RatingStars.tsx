import clsx from 'clsx'
import { Star } from 'lucide-react'

/** 5 ngôi sao, tô vàng theo số điểm (1–5) */
export function RatingStars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span className={clsx('inline-flex items-center gap-0.5', className)}>
      <span className="sr-only">{`Đánh giá ${rating} trên 5 sao`}</span>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          aria-hidden="true"
          className={clsx(
            'size-4',
            n <= Math.round(rating) ? 'fill-gold text-gold' : 'text-line fill-transparent',
          )}
        />
      ))}
    </span>
  )
}
