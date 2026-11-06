import clsx from 'clsx'
import { Check } from 'lucide-react'
import { Link } from 'react-router'
import type { PricePackage } from '../../types'
import { formatUnit, formatVnd } from '../../utils/formatPrice'

interface PricePackagesProps {
  packages: PricePackage[]
  /** Link "Chọn gói này" – thêm ?goi=<id> để form tư vấn (Phase 6) biết gói đã chọn */
  consultHref: (packageId: string) => string
}

/**
 * Bảng các gói giá (chỉ dùng cho kiểu giá "packages").
 * Mỗi gói một thẻ: điện thoại xếp dọc, máy tính xếp ngang – dễ đọc hơn bảng nhiều cột,
 * vì các gói có danh sách hạng mục khác nhau.
 */
export function PricePackages({ packages, consultHref }: PricePackagesProps) {
  const sorted = [...packages].sort((a, b) => a.amount - b.amount)

  return (
    <ul
      className={clsx(
        'grid gap-5',
        sorted.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 xl:grid-cols-3',
      )}
    >
      {sorted.map((pkg) => (
        <li key={pkg.id}>
          <article
            aria-labelledby={`pkg-${pkg.id}`}
            className={clsx(
              'relative flex h-full flex-col rounded-2xl border bg-white p-6 shadow-sm',
              pkg.highlighted ? 'border-primary ring-primary/15 ring-4' : 'border-line',
            )}
          >
            {pkg.highlighted && (
              <span className="bg-primary absolute -top-3 left-6 rounded-full px-3 py-1 text-xs font-semibold text-white">
                Được chọn nhiều nhất
              </span>
            )}
            <h3 id={`pkg-${pkg.id}`} className="font-sans text-lg font-semibold">
              {pkg.name}
            </h3>
            <p className="mt-2 flex flex-wrap items-baseline gap-x-1.5">
              <span className="text-primary text-2xl font-bold tabular-nums">
                {formatVnd(pkg.amount)}
              </span>
              <span className="text-muted text-sm">{formatUnit(pkg.unit)}</span>
            </p>

            <ul className="border-line mt-5 flex-1 space-y-2.5 border-t pt-5 text-sm">
              {pkg.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check className="text-success mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>

            <Link
              to={consultHref(pkg.id)}
              className={clsx(
                'mt-6 inline-flex min-h-11 items-center justify-center rounded-full px-5 font-semibold transition-colors',
                pkg.highlighted
                  ? 'bg-primary hover:bg-primary-dark text-white'
                  : 'border-primary text-primary hover:bg-blush border',
              )}
            >
              Chọn gói này
              <span className="sr-only">: {pkg.name}</span>
            </Link>
          </article>
        </li>
      ))}
    </ul>
  )
}
