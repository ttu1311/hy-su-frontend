import { Link } from 'react-router'
import { useAsync } from '../../hooks/useAsync'
import { api } from '../../services/api'
import { CategoryIcon } from '../ui/CategoryIcon'
import { SectionHeading } from '../ui/SectionHeading'
import { LoadingRegion, Skeleton } from '../ui/Skeleton'
import { EmptyState, ErrorState } from '../ui/StateMessages'

// 10 danh mục: 2 cột (điện thoại) → 5 cột (máy tính), không bị lẻ ô
const GRID = 'grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4'

export function CategoryGrid() {
  const categories = useAsync(() => api.getCategories(), [])

  return (
    <section aria-labelledby="categories-title" className="container-page py-14 md:py-20">
      <SectionHeading
        id="categories-title"
        eyebrow="Danh mục"
        title="Dịch vụ của chúng tôi"
        link={{ to: '/dich-vu', label: 'Xem tất cả dịch vụ' }}
      />

      {categories.status === 'loading' && (
        <LoadingRegion label="Đang tải danh mục…" className={GRID}>
          {Array.from({ length: 10 }, (_, i) => (
            <Skeleton key={i} className="h-36 rounded-2xl md:h-44" />
          ))}
        </LoadingRegion>
      )}

      {categories.status === 'error' && (
        <ErrorState description={categories.error.message} onRetry={categories.retry} />
      )}

      {categories.status === 'success' &&
        (categories.data.length === 0 ? (
          <EmptyState title="Chưa có danh mục nào" />
        ) : (
          <ul className={GRID}>
            {categories.data.map((category) => (
              <li key={category.id}>
                <Link
                  to={`/danh-muc/${category.slug}`}
                  className="group border-line hover:border-primary/40 flex h-full flex-col items-center gap-3 rounded-2xl border bg-white px-3 py-6 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none md:py-8"
                >
                  <span className="bg-blush text-primary group-hover:bg-primary inline-flex size-14 items-center justify-center rounded-full transition-colors group-hover:text-white md:size-16">
                    <CategoryIcon name={category.icon} className="size-7 md:size-8" />
                  </span>
                  <span className="font-semibold">{category.name}</span>
                  <span className="text-muted text-sm">{category.serviceCount} dịch vụ</span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
    </section>
  )
}
