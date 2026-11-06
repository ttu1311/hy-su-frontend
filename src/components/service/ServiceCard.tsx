import { BadgeCheck, MapPin } from 'lucide-react'
import { Link } from 'react-router'
import type { ServiceSummary } from '../../types'
import { ImageWithFallback } from '../ui/ImageWithFallback'
import { RatingStars } from '../ui/RatingStars'
import { Skeleton } from '../ui/Skeleton'
import { PriceDisplay } from './PriceDisplay'

/**
 * Thẻ dịch vụ. Cả thẻ bấm được nhưng chỉ có MỘT link (ở tiêu đề):
 * lớp `after:absolute after:inset-0` kéo vùng bấm của link phủ kín thẻ.
 * Cách này giúp trình đọc màn hình chỉ đọc tiêu đề, không đọc cả thẻ như một link dài.
 */
export function ServiceCard({ service }: { service: ServiceSummary }) {
  const [cover] = service.images
  const [firstRegion, ...otherRegions] = service.regions

  return (
    <article className="group border-line relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-shadow focus-within:shadow-md hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden">
        {cover && (
          <ImageWithFallback
            src={cover.url}
            alt={cover.alt}
            width={1200}
            height={900}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
          />
        )}
        <span className="bg-cream/95 text-primary absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold shadow-sm">
          {service.category.name}
        </span>
        {service.featured && (
          <span className="bg-primary absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-semibold text-white shadow-sm">
            Nổi bật
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-sans text-base leading-snug font-semibold">
          <Link
            to={`/dich-vu/${service.slug}`}
            className="group-hover:text-primary line-clamp-2 rounded-sm after:absolute after:inset-0 after:content-['']"
          >
            {service.title}
          </Link>
        </h3>

        <p className="text-muted flex items-center gap-1 text-sm">
          <span className="truncate">{service.provider.name}</span>
          {service.provider.verified && (
            <>
              <BadgeCheck className="text-success size-4 shrink-0" aria-hidden="true" />
              <span className="sr-only">Đã xác minh</span>
            </>
          )}
        </p>

        <div className="text-muted flex items-center justify-between gap-2 text-sm">
          {firstRegion && (
            <span className="flex min-w-0 items-center gap-1">
              <MapPin className="size-4 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {firstRegion.name}
                {otherRegions.length > 0 && ` +${otherRegions.length}`}
              </span>
            </span>
          )}
          {service.rating.count > 0 && (
            <RatingStars average={service.rating.average} count={service.rating.count} />
          )}
        </div>

        <div className="border-line mt-auto border-t pt-3">
          <PriceDisplay price={service.price} />
        </div>
      </div>
    </article>
  )
}

export function ServiceCardSkeleton() {
  return (
    <div className="border-line overflow-hidden rounded-2xl border bg-white">
      <Skeleton className="aspect-[4/3] rounded-none" />
      <div className="space-y-3 p-4">
        <Skeleton className="h-5 w-11/12" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="mt-4 h-6 w-3/4" />
      </div>
    </div>
  )
}
