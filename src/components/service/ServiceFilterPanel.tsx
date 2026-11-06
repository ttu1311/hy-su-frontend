import clsx from 'clsx'
import { RefreshCw } from 'lucide-react'
import { useId } from 'react'
import { Link } from 'react-router'
import { PRICE_RANGES } from '../../constants/serviceFilters'
import type { CategorySummary, PriceRange } from '../../types'
import { Skeleton } from '../ui/Skeleton'

interface ServiceFilterPanelProps {
  /** undefined = đang tải (hoặc lỗi) danh mục */
  categories?: CategorySummary[]
  /** Có hàm này = tải danh mục bị lỗi → hiện nút "Thử lại" thay cho khung chờ */
  onRetryCategories?: () => void
  activeCategorySlug?: string
  priceRange?: PriceRange
  categoryHref: (slug?: string) => string
  onPriceRangeChange: (range?: PriceRange) => void
}

/**
 * Cột bộ lọc: danh mục (là LINK vì danh mục nằm trên đường dẫn) và khoảng giá (radio).
 * Dùng chung cho cột trái trên máy tính và ngăn kéo "Bộ lọc" trên điện thoại.
 */
export function ServiceFilterPanel({
  categories,
  onRetryCategories,
  activeCategorySlug,
  priceRange,
  categoryHref,
  onPriceRangeChange,
}: ServiceFilterPanelProps) {
  const totalCount = categories?.reduce((sum, c) => sum + c.serviceCount, 0)
  // Panel này được hiện 2 lần (cột trái + ngăn kéo điện thoại). useId cho mỗi bản một id/tên
  // riêng: nếu 2 nhóm radio trùng `name`, trình duyệt coi là MỘT nhóm và bỏ chọn lẫn nhau.
  const id = useId()
  const categoryTitleId = `${id}-category-title`

  return (
    <div className="space-y-8">
      <nav aria-labelledby={categoryTitleId}>
        <h2 id={categoryTitleId} className="mb-3 font-sans text-base font-semibold">
          Danh mục
        </h2>
        {categories ? (
          <ul className="space-y-1">
            <CategoryLink
              to={categoryHref()}
              label="Tất cả dịch vụ"
              count={totalCount}
              active={!activeCategorySlug}
            />
            {categories.map((category) => (
              <CategoryLink
                key={category.id}
                to={categoryHref(category.slug)}
                label={category.name}
                count={category.serviceCount}
                active={category.slug === activeCategorySlug}
              />
            ))}
          </ul>
        ) : onRetryCategories ? (
          <button
            type="button"
            onClick={onRetryCategories}
            className="text-primary inline-flex min-h-10 items-center gap-2 text-sm font-medium hover:underline"
          >
            <RefreshCw className="size-4" aria-hidden="true" />
            Không tải được danh mục – thử lại
          </button>
        ) : (
          <div className="space-y-2" aria-hidden="true">
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="h-9" />
            ))}
          </div>
        )}
      </nav>

      {/* fieldset + legend: trình đọc màn hình đọc "Khoảng giá, nhóm" trước các lựa chọn */}
      <fieldset>
        <legend className="mb-3 font-sans text-base font-semibold">Khoảng giá</legend>
        <div className="space-y-1">
          <PriceOption
            name={`${id}-price`}
            label="Tất cả mức giá"
            checked={!priceRange}
            onChange={() => onPriceRangeChange(undefined)}
          />
          {PRICE_RANGES.map((range) => (
            <PriceOption
              key={range.value}
              name={`${id}-price`}
              label={range.label}
              checked={priceRange === range.value}
              onChange={() => onPriceRangeChange(range.value)}
            />
          ))}
        </div>
        <p className="text-muted mt-3 text-xs leading-relaxed">
          Lọc theo mức giá thấp nhất của dịch vụ. Đơn vị tính khác nhau (/ cổng, / m², / người…) nên
          hãy xem kỹ giá trên từng dịch vụ.
        </p>
      </fieldset>
    </div>
  )
}

function CategoryLink({
  to,
  label,
  count,
  active,
}: {
  to: string
  label: string
  count?: number
  active: boolean
}) {
  return (
    <li>
      <Link
        to={to}
        aria-current={active ? 'page' : undefined}
        className={clsx(
          'flex min-h-10 items-center justify-between gap-2 rounded-lg px-3 text-sm',
          active ? 'bg-primary font-semibold text-white' : 'hover:bg-blush/70',
        )}
      >
        <span>{label}</span>
        {count !== undefined && (
          <span className={clsx('text-xs', active ? 'text-white/80' : 'text-muted')}>{count}</span>
        )}
      </Link>
    </li>
  )
}

function PriceOption({
  name,
  label,
  checked,
  onChange,
}: {
  name: string
  label: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <label className="hover:bg-blush/70 flex min-h-10 cursor-pointer items-center gap-3 rounded-lg px-3 text-sm">
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        className="accent-primary size-4"
      />
      {label}
    </label>
  )
}
