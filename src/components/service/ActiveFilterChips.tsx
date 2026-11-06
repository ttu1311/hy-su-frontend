import { X } from 'lucide-react'
import { Link } from 'react-router'
import { PRICE_RANGES } from '../../constants/serviceFilters'
import type { ServiceFilters } from '../../hooks/useServiceFilters'

interface ActiveFilterChipsProps {
  filters: ServiceFilters
  categoryName?: string
  categoryHref: (slug?: string) => string
  onClearQuery: () => void
  onClearPrice: () => void
}

/** Các "thẻ" bộ lọc đang bật, bấm × để bỏ từng cái; "Xoá tất cả" về trang dịch vụ gốc */
export function ActiveFilterChips({
  filters,
  categoryName,
  categoryHref,
  onClearQuery,
  onClearPrice,
}: ActiveFilterChipsProps) {
  const priceLabel = PRICE_RANGES.find((r) => r.value === filters.priceRange)?.label
  const chipClass =
    'bg-blush text-primary hover:bg-primary inline-flex min-h-9 items-center gap-1.5 rounded-full pr-2 pl-3.5 text-sm font-medium hover:text-white'

  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label="Bộ lọc đang chọn">
      {filters.categorySlug && categoryName && (
        <li>
          <Link
            to={categoryHref()}
            className={chipClass}
            aria-label={`Bỏ lọc danh mục ${categoryName}`}
          >
            {categoryName}
            <X className="size-4" aria-hidden="true" />
          </Link>
        </li>
      )}
      {priceLabel && (
        <li>
          <button
            type="button"
            onClick={onClearPrice}
            className={chipClass}
            aria-label={`Bỏ lọc giá ${priceLabel}`}
          >
            {priceLabel}
            <X className="size-4" aria-hidden="true" />
          </button>
        </li>
      )}
      {filters.q && (
        <li>
          <button
            type="button"
            onClick={onClearQuery}
            className={chipClass}
            aria-label={`Bỏ từ khoá ${filters.q}`}
          >
            “{filters.q}”
            <X className="size-4" aria-hidden="true" />
          </button>
        </li>
      )}
      <li>
        <Link
          to="/dich-vu"
          className="text-muted hover:text-primary inline-flex min-h-9 items-center px-2 text-sm underline underline-offset-4"
        >
          Xoá tất cả
        </Link>
      </li>
    </ul>
  )
}
