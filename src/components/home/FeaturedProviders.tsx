import { useAsync } from '../../hooks/useAsync'
import { api } from '../../services/api'
import { ProviderCard, ProviderCardSkeleton } from '../provider/ProviderCard'
import { SectionHeading } from '../ui/SectionHeading'
import { LoadingRegion } from '../ui/Skeleton'
import { EmptyState, ErrorState } from '../ui/StateMessages'

const GRID = 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3'

export function FeaturedProviders() {
  const providers = useAsync(() => api.getFeaturedProviders(6), [])

  return (
    <section aria-labelledby="providers-title" className="container-page py-14 md:py-20">
      <SectionHeading
        id="providers-title"
        eyebrow="Đối tác"
        title="Nhà cung cấp uy tín"
        description="Hồ sơ đã xác minh, nhiều năm kinh nghiệm và được các cặp đôi đánh giá cao."
        link={{ to: '/nha-cung-cap', label: 'Xem tất cả nhà cung cấp' }}
      />

      {providers.status === 'loading' && (
        <LoadingRegion label="Đang tải nhà cung cấp…" className={GRID}>
          {Array.from({ length: 3 }, (_, i) => (
            <ProviderCardSkeleton key={i} />
          ))}
        </LoadingRegion>
      )}

      {providers.status === 'error' && (
        <ErrorState description={providers.error.message} onRetry={providers.retry} />
      )}

      {providers.status === 'success' &&
        (providers.data.length === 0 ? (
          <EmptyState title="Chưa có nhà cung cấp nào" />
        ) : (
          <ul className={GRID}>
            {providers.data.map((provider) => (
              <li key={provider.id}>
                <ProviderCard provider={provider} />
              </li>
            ))}
          </ul>
        ))}
    </section>
  )
}
