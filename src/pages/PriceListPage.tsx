import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { CallToAction } from '../components/home/CallToAction'
import { PriceDisplay } from '../components/service/PriceDisplay'
import { CategoryIcon } from '../components/ui/CategoryIcon'
import { PageHeader } from '../components/ui/PageHeader'
import { LoadingRegion, Skeleton } from '../components/ui/Skeleton'
import { EmptyState, ErrorState } from '../components/ui/StateMessages'
import { BUSINESS } from '../constants/business'
import { useAsync } from '../hooks/useAsync'
import { api } from '../services/api'
import type { PriceListSection, ServiceSummary } from '../types'
import { formatVnd } from '../utils/formatPrice'

const DESCRIPTION = `Bảng giá tham khảo các dịch vụ cưới hỏi của ${BUSINESS.name}. Giá thực tế tuỳ quy mô, địa điểm và thời điểm – liên hệ để nhận báo giá chi tiết miễn phí.`

/** /bang-gia – bảng giá tham khảo, gom theo danh mục */
export function PriceListPage() {
  const priceList = useAsync(() => api.getPriceList(), [])

  return (
    <>
      <title>{`Bảng giá dịch vụ cưới hỏi – ${BUSINESS.name}`}</title>
      <meta name="description" content={DESCRIPTION} />

      <PageHeader
        breadcrumb={[{ label: 'Trang chủ', to: '/' }, { label: 'Bảng giá' }]}
        title="Bảng giá dịch vụ"
        description={DESCRIPTION}
      >
        {/* Lối tắt nhảy xuống từng danh mục */}
        {priceList.status === 'success' && priceList.data.length > 1 && (
          <nav aria-label="Đi tới danh mục" className="mt-6">
            <ul className="flex flex-wrap gap-2">
              {priceList.data.map(({ category }) => (
                <li key={category.id}>
                  <a
                    href={`#${category.slug}`}
                    className="border-line hover:border-primary hover:text-primary inline-flex min-h-9 items-center rounded-full border bg-white px-3.5 text-sm"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </PageHeader>

      <div className="container-page py-10">
        {priceList.status === 'loading' && (
          <LoadingRegion label="Đang tải bảng giá…" className="space-y-10">
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-8 w-60" />
                <Skeleton className="h-48 rounded-2xl" />
              </div>
            ))}
          </LoadingRegion>
        )}

        {priceList.status === 'error' && (
          <ErrorState description={priceList.error.message} onRetry={priceList.retry} />
        )}

        {priceList.status === 'success' &&
          (priceList.data.length === 0 ? (
            <EmptyState title="Chưa có bảng giá" description="Vui lòng quay lại sau." />
          ) : (
            <div className="space-y-12">
              {priceList.data.map((section) => (
                <PriceSection key={section.category.id} section={section} />
              ))}
              <p className="text-muted text-sm leading-relaxed">
                * Giá tham khảo, chưa gồm VAT. Giá có thể thay đổi theo quy mô, địa điểm và mùa
                cưới; báo giá chính thức gửi sau khi khảo sát.
              </p>
            </div>
          ))}
      </div>

      <CallToAction />
    </>
  )
}

function PriceSection({ section }: { section: PriceListSection }) {
  const { category, services } = section
  const headingId = `${category.slug}-title`

  return (
    <section aria-labelledby={headingId}>
      {/* id = slug để lối tắt #cong-hoa-cuoi nhảy tới đây; scroll-mt chừa chỗ cho header dính */}
      <div
        id={category.slug}
        className="flex scroll-mt-28 flex-wrap items-end justify-between gap-3"
      >
        <h2 id={headingId} className="flex items-center gap-3 text-2xl font-bold md:text-3xl">
          <span className="bg-blush text-primary inline-flex size-11 items-center justify-center rounded-full">
            <CategoryIcon name={category.icon} className="size-5" />
          </span>
          {category.name}
        </h2>
        <Link
          to={`/danh-muc/${category.slug}`}
          className="text-primary inline-flex min-h-11 items-center font-semibold hover:underline"
        >
          Xem ảnh & chi tiết →
        </Link>
      </div>

      <div className="border-line mt-4 overflow-hidden rounded-2xl border bg-white">
        <table className="w-full text-left">
          <caption className="sr-only">Bảng giá {category.name}</caption>
          <thead className="bg-cream text-muted text-xs tracking-wider uppercase">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold md:px-6">
                Dịch vụ
              </th>
              <th
                scope="col"
                className="hidden px-4 py-3 text-right font-semibold sm:table-cell md:px-6"
              >
                Giá tham khảo
              </th>
            </tr>
          </thead>
          <tbody className="divide-line divide-y">
            {services.map((service) => (
              <PriceRow key={service.id} service={service} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

/**
 * Một dòng của bảng. Cả dòng bấm được nhờ link ở tên dịch vụ có lớp phủ
 * `after:absolute after:inset-0` (dòng <tr> là `relative`) – cùng cách với ServiceCard.
 */
function PriceRow({ service }: { service: ServiceSummary }) {
  const { price } = service
  return (
    <tr className="group hover:bg-blush/30 relative">
      <td className="px-4 py-4 align-top md:px-6">
        <Link
          to={`/dich-vu/${service.slug}`}
          className="group-hover:text-primary font-semibold after:absolute after:inset-0 after:content-['']"
        >
          {service.title}
        </Link>
        {/* Điện thoại: bảng chỉ còn 1 cột, giá hiện ngay dưới tên (cột giá bị ẩn) */}
        <PriceDisplay price={price} className="mt-1 sm:hidden" />
        {/* Kiểu "packages": liệt kê luôn từng gói để so nhanh */}
        {price.type === 'packages' && (
          <ul className="text-muted mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {price.packages.map((pkg) => (
              <li key={pkg.id}>
                {pkg.name}: <span className="text-ink tabular-nums">{formatVnd(pkg.amount)}</span>
              </li>
            ))}
          </ul>
        )}
      </td>
      <td className="hidden px-4 py-4 align-top sm:table-cell md:px-6">
        <div className="flex items-start justify-end gap-2">
          <PriceDisplay price={price} className="justify-end text-right" />
          <ChevronRight
            className="text-muted group-hover:text-primary mt-1 size-5 shrink-0"
            aria-hidden="true"
          />
        </div>
      </td>
    </tr>
  )
}
