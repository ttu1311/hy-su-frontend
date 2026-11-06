import { BadgeCheck, Clock, MapPin, Store } from 'lucide-react'
import { Link } from 'react-router'
import type { ProviderSummary } from '../../types'
import { ImageWithFallback } from '../ui/ImageWithFallback'
import { Monogram } from '../ui/Monogram'
import { RatingStars } from '../ui/RatingStars'
import { Skeleton } from '../ui/Skeleton'

/** Thẻ nhà cung cấp – cùng kỹ thuật "một link phủ kín thẻ" như ServiceCard */
export function ProviderCard({ provider }: { provider: ProviderSummary }) {
  return (
    <article className="group border-line relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-shadow focus-within:shadow-md hover:shadow-md">
      <div className="aspect-[2/1] overflow-hidden">
        <ImageWithFallback
          src={provider.coverImage}
          alt=""
          width={1200}
          height={600}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 px-4 pb-4">
        <div className="-mt-8 flex items-end gap-3">
          {provider.logo ? (
            <img
              src={provider.logo}
              alt=""
              className="size-16 rounded-full border-4 border-white object-cover"
            />
          ) : (
            <Monogram name={provider.name} className="size-16 border-4 border-white text-xl" />
          )}
          {provider.rating.count > 0 && (
            <RatingStars
              average={provider.rating.average}
              count={provider.rating.count}
              className="mb-1"
            />
          )}
        </div>

        <h3 className="flex items-center gap-1.5 font-sans text-lg font-semibold">
          <Link
            to={`/nha-cung-cap/${provider.slug}`}
            className="group-hover:text-primary rounded-sm after:absolute after:inset-0 after:content-['']"
          >
            {provider.name}
          </Link>
          {provider.verified && (
            <>
              <BadgeCheck className="text-success size-5 shrink-0" aria-hidden="true" />
              <span className="sr-only">Đã xác minh</span>
            </>
          )}
        </h3>

        <ul className="flex flex-wrap gap-1.5" aria-label="Danh mục dịch vụ">
          {provider.categories.map((category) => (
            <li
              key={category.id}
              className="bg-blush text-primary rounded-full px-2.5 py-0.5 text-xs font-medium"
            >
              {category.name}
            </li>
          ))}
        </ul>

        <dl className="text-muted mt-auto grid gap-1.5 text-sm">
          <div className="flex items-center gap-2">
            <dt>
              <MapPin className="size-4" aria-hidden="true" />
              <span className="sr-only">Khu vực</span>
            </dt>
            <dd className="truncate">{provider.regions.map((r) => r.name).join(', ')}</dd>
          </div>
          <div className="flex items-center gap-2">
            <dt>
              <Clock className="size-4" aria-hidden="true" />
              <span className="sr-only">Kinh nghiệm</span>
            </dt>
            <dd>{provider.yearsOfExperience} năm kinh nghiệm</dd>
          </div>
          <div className="flex items-center gap-2">
            <dt>
              <Store className="size-4" aria-hidden="true" />
              <span className="sr-only">Số dịch vụ</span>
            </dt>
            <dd>{provider.serviceCount} dịch vụ</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}

export function ProviderCardSkeleton() {
  return (
    <div className="border-line overflow-hidden rounded-2xl border bg-white">
      <Skeleton className="aspect-[2/1] rounded-none" />
      <div className="space-y-3 px-4 pb-4">
        <Skeleton className="-mt-8 size-16 rounded-full border-4 border-white" />
        <Skeleton className="h-5 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    </div>
  )
}
