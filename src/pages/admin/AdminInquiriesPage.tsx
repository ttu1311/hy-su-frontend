import { CalendarHeart, ChevronRight } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { CustomerContactButtons } from '../../components/admin/CustomerContactButtons'
import { FilterTabs, type FilterTab } from '../../components/admin/FilterTabs'
import { InquiryStatusBadge } from '../../components/admin/InquiryStatusBadge'
import { LoadingRegion, Skeleton } from '../../components/ui/Skeleton'
import { EmptyState, ErrorState } from '../../components/ui/StateMessages'
import { BUSINESS } from '../../constants/business'
import { INQUIRY_STATUS_OPTIONS } from '../../constants/inquiryStatus'
import { useAsync } from '../../hooks/useAsync'
import { adminApi } from '../../services/api'
import { countInquiriesByStatus } from '../../services/adminOps'
import { formatDateTime, formatFullDate } from '../../utils/formatDate'

const STATUS_PARAM = 'trang-thai'

/** /quan-tri/yeu-cau – danh sách yêu cầu tư vấn khách đã gửi */
export function AdminInquiriesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const statusOption = INQUIRY_STATUS_OPTIONS.find(
    (o) => o.param === searchParams.get(STATUS_PARAM),
  )
  // Lấy tất cả rồi lọc ở đây để đếm được số lượng cho từng tab
  const inquiries = useAsync(() => adminApi.listInquiries(), [])

  const all = inquiries.status === 'success' ? inquiries.data : []
  const counts = countInquiriesByStatus(all)
  const list = statusOption ? all.filter((i) => i.status === statusOption.value) : all

  const loaded = inquiries.status === 'success'
  const tabs: FilterTab[] = [
    { value: null, label: 'Tất cả', count: loaded ? all.length : undefined },
    ...INQUIRY_STATUS_OPTIONS.map((o) => ({
      value: o.param,
      label: o.label,
      count: loaded ? counts[o.value] : undefined,
    })),
  ]

  return (
    <>
      <title>{`Yêu cầu tư vấn – Quản trị ${BUSINESS.name}`}</title>
      <AdminPageHeader
        title="Yêu cầu tư vấn"
        description="Khách gửi từ trang Tư vấn. Gọi lại rồi cập nhật trạng thái để không bỏ sót ai."
      />

      <FilterTabs
        label="Lọc theo trạng thái"
        tabs={tabs}
        active={statusOption?.param ?? null}
        onChange={(value) =>
          setSearchParams(value ? { [STATUS_PARAM]: value } : {}, { replace: true })
        }
      />

      {inquiries.status === 'loading' && (
        <LoadingRegion label="Đang tải yêu cầu…" className="space-y-3">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-24 rounded-2xl" />
          ))}
        </LoadingRegion>
      )}

      {inquiries.status === 'error' && (
        <ErrorState description={inquiries.error.message} onRetry={inquiries.retry} />
      )}

      {inquiries.status === 'success' &&
        (list.length === 0 ? (
          <EmptyState
            title={
              all.length === 0 ? 'Chưa có yêu cầu tư vấn nào' : 'Không có yêu cầu ở trạng thái này'
            }
            description={
              all.length === 0
                ? 'Thử gửi một yêu cầu ở trang /tu-van để xem nó xuất hiện ở đây.'
                : undefined
            }
          />
        ) : (
          <ul className="space-y-3">
            {list.map((inquiry) => (
              <li
                key={inquiry.id}
                className="border-line group relative flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border bg-white p-4 hover:shadow-sm"
              >
                <div className="min-w-0 flex-1 basis-60">
                  <div className="flex flex-wrap items-center gap-2">
                    {/* Link phủ kín thẻ (after:inset-0); nút Gọi/Zalo nằm "trên" lớp phủ (relative z-10) */}
                    <Link
                      to={`/quan-tri/yeu-cau/${inquiry.id}`}
                      className="group-hover:text-primary font-semibold after:absolute after:inset-0 after:content-['']"
                    >
                      {inquiry.customerName}
                    </Link>
                    <InquiryStatusBadge status={inquiry.status} />
                  </div>
                  <p className="text-muted mt-1 text-sm">
                    {inquiry.phone} · {inquiry.serviceTitle ?? 'Tư vấn trọn gói'}
                    {inquiry.packageName && ` (${inquiry.packageName})`}
                  </p>
                  <p className="text-muted mt-1 flex flex-wrap items-center gap-x-3 text-xs">
                    <span className="inline-flex items-center gap-1">
                      <CalendarHeart className="size-3.5" aria-hidden="true" />
                      Cưới:{' '}
                      {inquiry.weddingDate ? formatFullDate(inquiry.weddingDate) : 'chưa chốt'}
                    </span>
                    <span>Gửi lúc {formatDateTime(inquiry.createdAt)}</span>
                  </p>
                </div>
                <div className="relative z-10">
                  <CustomerContactButtons
                    name={inquiry.customerName}
                    phone={inquiry.phone}
                    size="sm"
                  />
                </div>
                <ChevronRight className="text-muted hidden size-5 sm:block" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
    </>
  )
}
