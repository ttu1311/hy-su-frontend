import { useAsync } from '../../hooks/useAsync'
import { api } from '../../services/api'
import { ServiceCard, ServiceCardSkeleton } from '../service/ServiceCard'
import { HorizontalScroller } from '../ui/HorizontalScroller'
import { SectionHeading } from '../ui/SectionHeading'
import { LoadingRegion } from '../ui/Skeleton'
import { EmptyState, ErrorState } from '../ui/StateMessages'

// Điện thoại: thấy ~1,3 thẻ (gợi ý còn thẻ để vuốt); tablet: 2; máy tính: 4
const SLIDE_WIDTH = 'w-[78%] sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]'

export function ServiceCarousel() {
  const services = useAsync(() => api.getFeaturedServices(8), [])

  return (
    <section aria-labelledby="featured-services-title" className="bg-blush/40 py-14 md:py-20">
      <div className="container-page">
        <SectionHeading
          id="featured-services-title"
          eyebrow="Nổi bật"
          title="Dịch vụ được yêu thích"
          description="Những dịch vụ được nhiều cặp đôi quan tâm trong mùa cưới này."
          link={{ to: '/dich-vu', label: 'Xem tất cả' }}
        />

        {services.status === 'loading' && (
          <LoadingRegion label="Đang tải dịch vụ nổi bật…" className="flex gap-4 overflow-hidden">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className={`shrink-0 ${SLIDE_WIDTH}`}>
                <ServiceCardSkeleton />
              </div>
            ))}
          </LoadingRegion>
        )}

        {services.status === 'error' && (
          <ErrorState description={services.error.message} onRetry={services.retry} />
        )}

        {services.status === 'success' &&
          (services.data.length === 0 ? (
            <EmptyState title="Chưa có dịch vụ nổi bật" />
          ) : (
            <HorizontalScroller
              label="Dịch vụ được yêu thích"
              itemClassName={SLIDE_WIDTH}
              items={services.data.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 78vw"
                />
              ))}
            />
          ))}
      </div>
    </section>
  )
}
