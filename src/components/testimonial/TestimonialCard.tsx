import { Quote } from 'lucide-react'
import type { Testimonial } from '../../types'
import { formatMonthYear } from '../../utils/formatMonthYear'
import { Monogram } from '../ui/Monogram'
import { RatingStars } from '../ui/RatingStars'

/** Thẻ cảm nhận của một cặp đôi – dùng ở trang chủ và trang chi tiết dịch vụ */
export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="border-line flex h-full flex-col rounded-2xl border bg-white p-6 shadow-sm">
      <Quote className="text-gold size-8" aria-hidden="true" />
      <RatingStars rating={testimonial.rating} className="mt-3" />
      <blockquote className="mt-3 flex-1 leading-relaxed">“{testimonial.content}”</blockquote>
      <figcaption className="border-line mt-5 flex items-center gap-3 border-t pt-4">
        <Monogram name={testimonial.coupleName} className="size-11 text-sm" />
        <span>
          <span className="block font-semibold">{testimonial.coupleName}</span>
          <span className="text-muted block text-sm">
            {testimonial.location} · Cưới {formatMonthYear(testimonial.weddingDate)}
          </span>
        </span>
      </figcaption>
    </figure>
  )
}
