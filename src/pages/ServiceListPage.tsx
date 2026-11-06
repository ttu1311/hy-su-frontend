import clsx from 'clsx'
import { LoaderCircle, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { ActiveFilterChips } from '../components/service/ActiveFilterChips'
import { ServiceCard, ServiceCardSkeleton } from '../components/service/ServiceCard'
import { ServiceFilterPanel } from '../components/service/ServiceFilterPanel'
import { ServiceSearchBox } from '../components/service/ServiceSearchBox'
import { SortSelect } from '../components/service/SortSelect'
import { Breadcrumb, type BreadcrumbItem } from '../components/ui/Breadcrumb'
import { Drawer } from '../components/ui/Drawer'
import { LoadingRegion } from '../components/ui/Skeleton'
import { EmptyState, ErrorState } from '../components/ui/StateMessages'
import { BUSINESS } from '../constants/business'
import { PAGE_SIZE } from '../constants/serviceFilters'
import { useAsync } from '../hooks/useAsync'
import { useServiceFilters } from '../hooks/useServiceFilters'
import { api } from '../services/api'
import { NotFoundPage } from './NotFoundPage'

const GRID = 'grid gap-5 sm:grid-cols-2 xl:grid-cols-3'

/**
 * Trang danh sách dịch vụ – dùng cho cả 2 đường dẫn:
 *   /dich-vu                 → tất cả dịch vụ
 *   /danh-muc/:categorySlug  → dịch vụ trong một danh mục
 */
export function ServiceListPage() {
  const {
    filters,
    query,
    hasActiveFilters,
    setQuery,
    setPriceRange,
    setSort,
    loadMore,
    categoryHref,
  } = useServiceFilters()
  const [filterOpen, setFilterOpen] = useState(false)

  const categories = useAsync(() => api.getCategories(), [])
  // `query` đổi (do URL đổi) → tải lại. keepPreviousData: giữ danh sách cũ khi đang tải
  const services = useAsync(() => api.getServices(query), [query], { keepPreviousData: true })

  const categoryList = categories.status === 'success' ? categories.data : undefined
  const category = filters.categorySlug
    ? categoryList?.find((c) => c.slug === filters.categorySlug)
    : undefined

  // Slug danh mục không tồn tại → trang 404
  if (filters.categorySlug && categoryList && !category) return <NotFoundPage />

  const title = category?.name ?? 'Tất cả dịch vụ'
  const description =
    category?.description ??
    `Toàn bộ dịch vụ cưới hỏi trọn gói của ${BUSINESS.name}, giá ghi rõ theo gói và đơn vị tính.`
  const breadcrumb: BreadcrumbItem[] = [
    { label: 'Trang chủ', to: '/' },
    ...(category ? [{ label: 'Dịch vụ', to: '/dich-vu' }, { label: category.name }] : []),
    ...(!category ? [{ label: 'Dịch vụ' }] : []),
  ]

  const filterPanel = (
    <ServiceFilterPanel
      categories={categoryList}
      onRetryCategories={categories.status === 'error' ? categories.retry : undefined}
      activeCategorySlug={filters.categorySlug}
      priceRange={filters.priceRange}
      categoryHref={categoryHref}
      onPriceRangeChange={setPriceRange}
    />
  )
  const total = services.status === 'success' ? services.data.total : undefined

  return (
    <>
      <title>{`${filters.q ? `“${filters.q}” – ` : ''}${title} – ${BUSINESS.name}`}</title>
      <meta name="description" content={description} />

      <div className="bg-blush/40 border-line border-b">
        <div className="container-page py-8 md:py-10">
          <Breadcrumb items={breadcrumb} />
          <h1 className="mt-3 text-3xl font-bold md:text-4xl">{title}</h1>
          <p className="text-muted mt-2 max-w-2xl leading-relaxed">{description}</p>
        </div>
      </div>

      <div className="container-page py-8 lg:grid lg:grid-cols-[15rem_1fr] lg:gap-10">
        {/* Cột bộ lọc – chỉ hiện trên máy tính; điện thoại dùng ngăn kéo "Bộ lọc" */}
        <aside aria-label="Bộ lọc" className="hidden lg:block">
          <div className="sticky top-28">{filterPanel}</div>
        </aside>

        <div className="min-w-0">
          <div className="flex flex-wrap gap-3">
            <ServiceSearchBox value={filters.q} onSearch={setQuery} />
            <button
              type="button"
              onClick={() => setFilterOpen(true)}
              aria-haspopup="dialog"
              className="border-line hover:border-primary inline-flex min-h-12 items-center gap-2 rounded-full border bg-white px-4 text-sm font-medium lg:hidden"
            >
              <SlidersHorizontal className="size-4" aria-hidden="true" />
              Bộ lọc
              {(filters.categorySlug || filters.priceRange) && (
                <span className="bg-primary size-2 rounded-full" aria-label="đang bật" />
              )}
            </button>
            <SortSelect value={filters.sort} onChange={setSort} />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            {/* aria-live: trình đọc màn hình tự đọc số kết quả mỗi khi lọc */}
            <p className="text-muted text-sm" aria-live="polite">
              {total !== undefined && (
                <>
                  Tìm thấy <strong className="text-ink">{total}</strong> dịch vụ
                </>
              )}
            </p>
          </div>
          {hasActiveFilters && (
            <div className="mt-3">
              <ActiveFilterChips
                filters={filters}
                categoryName={category?.name}
                categoryHref={categoryHref}
                onClearQuery={() => setQuery('')}
                onClearPrice={() => setPriceRange(undefined)}
              />
            </div>
          )}

          <div className="mt-6">
            {services.status === 'loading' && (
              <LoadingRegion label="Đang tải dịch vụ…" className={GRID}>
                {Array.from({ length: 6 }, (_, i) => (
                  <ServiceCardSkeleton key={i} />
                ))}
              </LoadingRegion>
            )}

            {services.status === 'error' && (
              <ErrorState description={services.error.message} onRetry={services.retry} />
            )}

            {services.status === 'success' &&
              (services.data.items.length === 0 ? (
                <EmptyState
                  title="Không tìm thấy dịch vụ phù hợp"
                  description="Thử bỏ bớt bộ lọc, đổi từ khoá, hoặc gọi cho chúng tôi để được tư vấn."
                  action={
                    <Link
                      to="/dich-vu"
                      className="bg-primary hover:bg-primary-dark inline-flex min-h-11 items-center rounded-full px-6 font-semibold text-white"
                    >
                      Xem tất cả dịch vụ
                    </Link>
                  }
                />
              ) : (
                <>
                  <ul
                    aria-busy={services.isFetching}
                    className={clsx(
                      GRID,
                      'transition-opacity',
                      services.isFetching && 'pointer-events-none opacity-60',
                    )}
                  >
                    {services.data.items.map((service) => (
                      <li key={service.id}>
                        <ServiceCard service={service} />
                      </li>
                    ))}
                  </ul>

                  <LoadMore
                    shown={services.data.items.length}
                    total={services.data.total}
                    loading={services.isFetching}
                    onLoadMore={loadMore}
                  />
                </>
              ))}
          </div>
        </div>
      </div>

      <Drawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        title="Bộ lọc"
        footer={
          <button
            type="button"
            onClick={() => setFilterOpen(false)}
            className="bg-primary hover:bg-primary-dark flex min-h-12 w-full items-center justify-center rounded-full font-semibold text-white"
          >
            {total === undefined ? 'Xem kết quả' : `Xem ${total} kết quả`}
          </button>
        }
      >
        {filterPanel}
      </Drawer>
    </>
  )
}

function LoadMore({
  shown,
  total,
  loading,
  onLoadMore,
}: {
  shown: number
  total: number
  loading: boolean
  onLoadMore: () => void
}) {
  const remaining = total - shown
  return (
    <div className="mt-10 flex flex-col items-center gap-3">
      <p className="text-muted text-sm">
        Đang hiển thị {shown} / {total} dịch vụ
      </p>
      {remaining > 0 && (
        <button
          type="button"
          onClick={onLoadMore}
          disabled={loading}
          className="border-primary text-primary hover:bg-primary inline-flex min-h-12 items-center gap-2 rounded-full border-2 px-7 font-semibold transition-colors hover:text-white disabled:opacity-60"
        >
          {loading && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
          {loading ? 'Đang tải…' : `Xem thêm ${Math.min(remaining, PAGE_SIZE)} dịch vụ`}
        </button>
      )}
    </div>
  )
}
