import clsx from 'clsx'
import { ArrowLeft, Check } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { CustomerContactButtons } from '../../components/admin/CustomerContactButtons'
import { InquiryStatusBadge } from '../../components/admin/InquiryStatusBadge'
import { LoadingRegion, Skeleton } from '../../components/ui/Skeleton'
import { EmptyState, ErrorState } from '../../components/ui/StateMessages'
import { BUSINESS } from '../../constants/business'
import { INQUIRY_STATUS_OPTIONS } from '../../constants/inquiryStatus'
import { useAsync } from '../../hooks/useAsync'
import { useToast } from '../../hooks/useToast'
import { adminApi } from '../../services/api'
import type { Inquiry, InquiryStatus } from '../../types'
import { formatDateTime, formatFullDate } from '../../utils/formatDate'

const BACK_LINK = (
  <Link
    to="/quan-tri/yeu-cau"
    className="text-muted hover:text-primary mb-4 inline-flex min-h-10 items-center gap-1.5 text-sm"
  >
    <ArrowLeft className="size-4" aria-hidden="true" />
    Tất cả yêu cầu
  </Link>
)

/** /quan-tri/yeu-cau/:inquiryId */
export function AdminInquiryDetailPage() {
  const { inquiryId = '' } = useParams()
  const inquiry = useAsync(() => adminApi.getInquiry(inquiryId), [inquiryId])

  if (inquiry.status === 'loading') {
    return (
      <LoadingRegion label="Đang tải yêu cầu…" className="space-y-4">
        <Skeleton className="h-8 w-60" />
        <Skeleton className="h-64 rounded-2xl" />
      </LoadingRegion>
    )
  }
  if (inquiry.status === 'error') {
    return <ErrorState description={inquiry.error.message} onRetry={inquiry.retry} />
  }
  if (!inquiry.data) {
    return (
      <>
        {BACK_LINK}
        <EmptyState
          title="Không tìm thấy yêu cầu"
          description="Có thể đường dẫn sai hoặc yêu cầu đã bị xoá."
        />
      </>
    )
  }
  return <InquiryDetail key={inquiry.data.id} initial={inquiry.data} />
}

function InquiryDetail({ initial }: { initial: Inquiry }) {
  const toast = useToast()
  // Giữ bản mới nhất sau khi đổi trạng thái (api trả về bản đã cập nhật)
  const [inquiry, setInquiry] = useState(initial)
  const [savingStatus, setSavingStatus] = useState<InquiryStatus | null>(null)

  async function changeStatus(status: InquiryStatus) {
    if (status === inquiry.status || savingStatus) return
    setSavingStatus(status)
    try {
      setInquiry(await adminApi.updateInquiryStatus(inquiry.id, status))
      toast({ type: 'success', title: 'Đã cập nhật trạng thái' })
    } catch (error) {
      toast({ type: 'error', title: 'Không cập nhật được', message: (error as Error).message })
    } finally {
      setSavingStatus(null)
    }
  }

  return (
    <>
      <title>{`${inquiry.customerName} – Yêu cầu tư vấn – Quản trị ${BUSINESS.name}`}</title>
      {BACK_LINK}
      <AdminPageHeader
        title={inquiry.customerName}
        description={`Gửi lúc ${formatDateTime(inquiry.createdAt)} · mã ${inquiry.id.slice(0, 8).toUpperCase()}`}
        actions={<CustomerContactButtons name={inquiry.customerName} phone={inquiry.phone} />}
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
        <dl className="border-line grid gap-x-6 gap-y-4 rounded-2xl border bg-white p-5 text-sm sm:grid-cols-[10rem_1fr] md:p-6">
          <Row label="Số điện thoại">
            <a href={`tel:${inquiry.phone}`} className="text-primary font-semibold hover:underline">
              {inquiry.phone}
            </a>
          </Row>
          <Row label="Email">{inquiry.email ?? '—'}</Row>
          <Row label="Ngày cưới">
            {inquiry.weddingDate ? formatFullDate(inquiry.weddingDate) : 'Chưa chốt'}
          </Row>
          <Row label="Dịch vụ quan tâm">
            {inquiry.serviceTitle ?? 'Tư vấn trọn gói'}
            {inquiry.packageName && ` – gói ${inquiry.packageName}`}
          </Row>
          <Row label="Ghi chú">
            <span className="whitespace-pre-line">{inquiry.note || '—'}</span>
          </Row>
          <Row label="Đồng ý liên hệ">{inquiry.consent ? 'Có' : 'Không'}</Row>
          <Row label="Trạng thái">
            <InquiryStatusBadge status={inquiry.status} />
            {inquiry.updatedAt && (
              <span className="text-muted ml-2 text-xs">
                cập nhật {formatDateTime(inquiry.updatedAt)}
              </span>
            )}
          </Row>
        </dl>

        {/* Nhóm nút chọn trạng thái – aria-pressed cho biết nút nào đang được chọn */}
        <section
          aria-labelledby="status-title"
          className="border-line h-fit rounded-2xl border bg-white p-5"
        >
          <h2 id="status-title" className="font-sans font-semibold">
            Đổi trạng thái
          </h2>
          <div role="group" aria-labelledby="status-title" className="mt-3 grid gap-2">
            {INQUIRY_STATUS_OPTIONS.map((option) => {
              const active = option.value === inquiry.status
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  disabled={savingStatus !== null}
                  onClick={() => changeStatus(option.value)}
                  className={clsx(
                    'flex min-h-11 items-center justify-between rounded-xl border px-4 text-sm font-medium disabled:cursor-wait',
                    active
                      ? 'border-primary bg-blush/60 text-primary'
                      : 'border-line hover:border-primary',
                  )}
                >
                  {savingStatus === option.value ? 'Đang lưu…' : option.label}
                  {active && <Check className="size-4" aria-hidden="true" />}
                </button>
              )
            })}
          </div>
        </section>
      </div>
    </>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <dt className="text-muted">{label}</dt>
      <dd className="font-medium">{children}</dd>
    </>
  )
}
