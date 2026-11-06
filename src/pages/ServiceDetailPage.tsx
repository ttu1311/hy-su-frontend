import { CalendarCheck, ClipboardCheck, MapPin, Phone } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { ImageGallery } from '../components/service/ImageGallery'
import { PriceDisplay } from '../components/service/PriceDisplay'
import { PricePackages } from '../components/service/PricePackages'
import { ServiceCard } from '../components/service/ServiceCard'
import { StickyContactBar } from '../components/service/StickyContactBar'
import { TestimonialCard } from '../components/testimonial/TestimonialCard'
import { Breadcrumb } from '../components/ui/Breadcrumb'
import { LoadingRegion, Skeleton } from '../components/ui/Skeleton'
import { ErrorState } from '../components/ui/StateMessages'
import { ZaloIcon } from '../components/ui/SocialIcons'
import { BUSINESS } from '../constants/business'
import { useAsync } from '../hooks/useAsync'
import { api } from '../services/api'
import type { ServiceDetail } from '../types'
import { NotFoundPage } from './NotFoundPage'

/** /dich-vu/:serviceSlug */
export function ServiceDetailPage() {
  const { serviceSlug = '' } = useParams()
  // slug đổi (bấm sang dịch vụ liên quan) → tải lại
  const detail = useAsync(() => api.getServiceDetail(serviceSlug), [serviceSlug])

  if (detail.status === 'loading') return <DetailSkeleton />
  if (detail.status === 'error') {
    return (
      <div className="container-page py-16">
        <ErrorState description={detail.error.message} onRetry={detail.retry} />
      </div>
    )
  }
  // api trả null = không có dịch vụ này (hoặc đang ẩn) → 404
  if (!detail.data) return <NotFoundPage />

  // key: sang dịch vụ khác thì dựng lại từ đầu (ảnh đang chọn quay về ảnh 1)
  return <ServiceDetailContent key={detail.data.service.id} detail={detail.data} />
}

function ServiceDetailContent({ detail }: { detail: ServiceDetail }) {
  const { service, testimonials, related } = detail
  const { price } = service
  const consultHref = `/tu-van?dich-vu=${service.slug}`

  return (
    <>
      {/* React 19 tự đưa <title> và <meta> lên <head> */}
      <title>{`${service.title} – ${BUSINESS.name}`}</title>
      <meta name="description" content={service.shortDescription} />

      <div className="container-page pt-6 pb-10 md:pt-8">
        <Breadcrumb
          items={[
            { label: 'Trang chủ', to: '/' },
            { label: 'Dịch vụ', to: '/dich-vu' },
            { label: service.category.name, to: `/danh-muc/${service.category.slug}` },
            { label: service.title },
          ]}
        />

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
          <ImageGallery images={service.images} />

          <div>
            <Link
              to={`/danh-muc/${service.category.slug}`}
              className="bg-blush text-primary inline-flex rounded-full px-3 py-1 text-xs font-semibold hover:underline"
            >
              {service.category.name}
            </Link>
            <h1 className="mt-3 text-3xl leading-tight font-bold md:text-4xl">{service.title}</h1>
            <p className="text-muted mt-3 leading-relaxed">{service.shortDescription}</p>

            <div className="border-line mt-6 rounded-2xl border bg-white p-5 shadow-sm md:p-6">
              <p className="text-muted text-sm font-medium">Giá tham khảo</p>
              <PriceDisplay price={price} size="detail" className="mt-1" />
              {price.type === 'packages' && (
                <a
                  href="#bang-gia"
                  className="text-primary mt-2 inline-flex min-h-9 items-center text-sm font-semibold hover:underline"
                >
                  Xem chi tiết {price.packages.length} gói ↓
                </a>
              )}
              {price.type === 'contact' && price.note && (
                <p className="text-muted mt-1 text-sm">{price.note}</p>
              )}

              {/* Nút liên hệ – trên điện thoại đã có thanh dưới đáy nên ẩn bớt */}
              <div className="mt-5 hidden gap-3 md:grid md:grid-cols-2">
                <Link
                  to={consultHref}
                  className="bg-primary hover:bg-primary-dark col-span-2 inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold text-white"
                >
                  Nhận tư vấn & báo giá
                </Link>
                <a
                  href={BUSINESS.hotlineHref}
                  className="border-primary text-primary hover:bg-blush inline-flex min-h-12 items-center justify-center gap-2 rounded-full border font-semibold"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  {BUSINESS.hotline}
                </a>
                <a
                  href={BUSINESS.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-primary text-primary hover:bg-blush inline-flex min-h-12 items-center justify-center gap-2 rounded-full border font-semibold"
                >
                  <ZaloIcon className="size-5" />
                  Chat Zalo
                </a>
              </div>
            </div>

            <ul className="text-muted mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <ClipboardCheck
                  className="text-primary mt-0.5 size-4 shrink-0"
                  aria-hidden="true"
                />
                Khảo sát, tư vấn miễn phí; báo giá chi tiết từng hạng mục trước khi ký.
              </li>
              <li className="flex items-start gap-2.5">
                <CalendarCheck className="text-primary mt-0.5 size-4 shrink-0" aria-hidden="true" />
                Nên đặt lịch trước 3–4 tuần, mùa cưới (tháng 9 – tháng 12) nên đặt sớm hơn.
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="text-primary mt-0.5 size-4 shrink-0" aria-hidden="true" />
                Phục vụ: {BUSINESS.serviceAreas.join(', ')}.
              </li>
            </ul>
          </div>
        </div>

        <section aria-labelledby="description-title" className="mt-14 max-w-3xl">
          <h2 id="description-title" className="text-2xl font-bold md:text-3xl">
            Mô tả dịch vụ
          </h2>
          <div className="mt-4 space-y-4 leading-relaxed">
            {service.description.split(/\n{2,}/).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {service.tags.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Từ khoá">
              {service.tags.map((tag) => (
                <li key={tag}>
                  <Link
                    to={`/dich-vu?q=${encodeURIComponent(tag)}`}
                    className="border-line text-muted hover:border-primary hover:text-primary inline-flex min-h-8 items-center rounded-full border bg-white px-3 text-sm"
                  >
                    #{tag}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* "Discriminated union": trong nhánh này TypeScript biết chắc price có `packages` */}
        {price.type === 'packages' && price.packages.length > 0 && (
          <section aria-labelledby="bang-gia" className="mt-14">
            <h2 id="bang-gia" className="scroll-mt-28 text-2xl font-bold md:text-3xl">
              Bảng giá các gói
            </h2>
            <p className="text-muted mt-2">
              Giá đã gồm vận chuyển và thi công nội thành. Có thể thêm/bớt hạng mục theo nhu cầu.
            </p>
            <div className="mt-8">
              <PricePackages
                packages={price.packages}
                consultHref={(packageId) => `${consultHref}&goi=${packageId}`}
              />
            </div>
          </section>
        )}

        {testimonials.length > 0 && (
          <section aria-labelledby="testimonials-title" className="mt-14">
            <h2 id="testimonials-title" className="text-2xl font-bold md:text-3xl">
              Khách hàng nói gì
            </h2>
            <ul className="mt-6 grid gap-5 md:grid-cols-2">
              {testimonials.map((item) => (
                <li key={item.id}>
                  <TestimonialCard testimonial={item} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {related.length > 0 && (
          <section aria-labelledby="related-title" className="mt-14">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 id="related-title" className="text-2xl font-bold md:text-3xl">
                Dịch vụ liên quan
              </h2>
              <Link
                to={`/danh-muc/${service.category.slug}`}
                className="text-primary inline-flex min-h-11 items-center font-semibold hover:underline"
              >
                Xem tất cả {service.category.name.toLowerCase()} →
              </Link>
            </div>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <li key={item.id}>
                  <ServiceCard service={item} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <StickyContactBar consultHref={consultHref} />
    </>
  )
}

function DetailSkeleton() {
  return (
    <LoadingRegion label="Đang tải dịch vụ…" className="container-page pt-6 pb-10 md:pt-8">
      <Skeleton className="h-4 w-64" />
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
        <Skeleton className="aspect-[4/3] rounded-2xl" />
        <div className="space-y-4">
          <Skeleton className="h-6 w-28 rounded-full" />
          <Skeleton className="h-10 w-4/5" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-40 rounded-2xl" />
        </div>
      </div>
    </LoadingRegion>
  )
}
