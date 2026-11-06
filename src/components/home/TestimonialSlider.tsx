import { Quote } from 'lucide-react'
import { useAsync } from '../../hooks/useAsync'
import { api } from '../../services/api'
import { formatDate } from '../../utils/formatDate'
import { HorizontalScroller } from '../ui/HorizontalScroller'
import { Monogram } from '../ui/Monogram'
import { RatingStars } from '../ui/RatingStars'
import { SectionHeading } from '../ui/SectionHeading'
import { LoadingRegion, Skeleton } from '../ui/Skeleton'
import { ErrorState } from '../ui/StateMessages'

const SLIDE_WIDTH = 'w-[86%] sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]'

export function TestimonialSlider() {
  const testimonials = useAsync(() => api.getTestimonials(), [])

  // Không có cảm nhận nào thì ẩn luôn cả section – không cần hiện "trống"
  if (testimonials.status === 'success' && testimonials.data.length === 0) return null

  return (
    <section aria-labelledby="testimonials-title" className="bg-blush/40 py-14 md:py-20">
      <div className="container-page">
        <SectionHeading
          id="testimonials-title"
          eyebrow="Cảm nhận"
          title="Các cặp đôi nói gì về chúng tôi"
          align="center"
        />

        {testimonials.status === 'loading' && (
          <LoadingRegion label="Đang tải cảm nhận…" className="flex gap-4 overflow-hidden">
            {Array.from({ length: 3 }, (_, i) => (
              <Skeleton key={i} className={`h-64 shrink-0 rounded-2xl ${SLIDE_WIDTH}`} />
            ))}
          </LoadingRegion>
        )}

        {testimonials.status === 'error' && (
          <ErrorState description={testimonials.error.message} onRetry={testimonials.retry} />
        )}

        {testimonials.status === 'success' && (
          <HorizontalScroller
            label="Cảm nhận của các cặp đôi"
            itemClassName={SLIDE_WIDTH}
            items={testimonials.data.map((item) => (
              <figure
                key={item.id}
                className="border-line flex h-full flex-col rounded-2xl border bg-white p-6 shadow-sm"
              >
                <Quote className="text-gold size-8" aria-hidden="true" />
                <RatingStars average={item.rating} variant="full" className="mt-3" />
                <blockquote className="mt-3 flex-1 leading-relaxed">“{item.content}”</blockquote>
                <figcaption className="border-line mt-5 flex items-center gap-3 border-t pt-4">
                  <Monogram name={item.coupleName} className="size-11 text-sm" />
                  <span>
                    <span className="block font-semibold">{item.coupleName}</span>
                    <span className="text-muted block text-sm">
                      {item.regionName} · Cưới {formatDate(item.weddingDate)}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          />
        )}
      </div>
    </section>
  )
}
