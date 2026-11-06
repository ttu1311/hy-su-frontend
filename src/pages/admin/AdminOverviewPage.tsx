import {
  ArrowRight,
  Eye,
  EyeOff,
  Images,
  MessageSquareDot,
  MessagesSquare,
  RotateCcw,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { InquiryStatusBadge } from '../../components/admin/InquiryStatusBadge'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { LoadingRegion, Skeleton } from '../../components/ui/Skeleton'
import { EmptyState, ErrorState } from '../../components/ui/StateMessages'
import { BUSINESS } from '../../constants/business'
import { useAsync } from '../../hooks/useAsync'
import { useAuth } from '../../hooks/useAuth'
import { useToast } from '../../hooks/useToast'
import { adminApi } from '../../services/api'
import { formatDateTime } from '../../utils/formatDate'

/** /quan-tri – tổng quan */
export function AdminOverviewPage() {
  const { session } = useAuth()
  const toast = useToast()
  const [reloadKey, setReloadKey] = useState(0)
  const stats = useAsync(() => adminApi.getDashboardStats(), [reloadKey])
  const [confirmReset, setConfirmReset] = useState(false)
  const [resetting, setResetting] = useState(false)

  async function handleReset() {
    setResetting(true)
    try {
      await adminApi.resetDemoData()
      toast({ type: 'success', title: 'Đã khôi phục dữ liệu mẫu' })
      setReloadKey((k) => k + 1)
    } catch (error) {
      toast({ type: 'error', title: 'Không khôi phục được', message: (error as Error).message })
    } finally {
      setResetting(false)
      setConfirmReset(false)
    }
  }

  return (
    <>
      <title>{`Tổng quan – Quản trị ${BUSINESS.name}`}</title>
      <AdminPageHeader
        title={`Xin chào, ${session?.name ?? 'bạn'}`}
        description="Tình hình dịch vụ và yêu cầu tư vấn hôm nay."
      />

      {stats.status === 'loading' && (
        <LoadingRegion
          label="Đang tải số liệu…"
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5"
        >
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-28 rounded-2xl" />
          ))}
        </LoadingRegion>
      )}

      {stats.status === 'error' && (
        <ErrorState description={stats.error.message} onRetry={stats.retry} />
      )}

      {stats.status === 'success' && (
        <>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <StatCard
              icon={<MessageSquareDot className="size-5" />}
              label="Yêu cầu mới"
              value={stats.data.inquiriesByStatus.new}
              to="/quan-tri/yeu-cau?trang-thai=moi"
              highlight={stats.data.inquiriesByStatus.new > 0}
            />
            <StatCard
              icon={<MessagesSquare className="size-5" />}
              label="Tổng yêu cầu tư vấn"
              value={stats.data.totalInquiries}
              to="/quan-tri/yeu-cau"
            />
            <StatCard
              icon={<Eye className="size-5" />}
              label="Dịch vụ đang hiển thị"
              value={stats.data.visibleServices}
              to="/quan-tri/dich-vu?loc=dang-hien"
            />
            <StatCard
              icon={<EyeOff className="size-5" />}
              label="Dịch vụ đang ẩn"
              value={stats.data.hiddenServices}
              to="/quan-tri/dich-vu?loc=dang-an"
            />
            <StatCard
              icon={<Images className="size-5" />}
              label="Album đang hiển thị"
              value={stats.data.visibleAlbums}
              to="/quan-tri/album"
            />
          </ul>

          <section aria-labelledby="latest-title" className="mt-10">
            <div className="flex items-end justify-between gap-3">
              <h2 id="latest-title" className="font-sans text-lg font-semibold">
                Yêu cầu mới cần gọi lại
              </h2>
              <Link
                to="/quan-tri/yeu-cau"
                className="text-primary inline-flex min-h-10 items-center text-sm font-semibold hover:underline"
              >
                Xem tất cả →
              </Link>
            </div>
            {stats.data.latestNewInquiries.length === 0 ? (
              <EmptyState
                className="mt-4"
                title="Không có yêu cầu mới"
                description="Yêu cầu khách gửi từ trang Tư vấn sẽ hiện ở đây."
              />
            ) : (
              <ul className="border-line divide-line mt-4 divide-y rounded-2xl border bg-white">
                {stats.data.latestNewInquiries.map((inquiry) => (
                  <li key={inquiry.id}>
                    <Link
                      to={`/quan-tri/yeu-cau/${inquiry.id}`}
                      className="hover:bg-blush/30 flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3"
                    >
                      <span className="font-semibold">{inquiry.customerName}</span>
                      <span className="text-muted text-sm">{inquiry.phone}</span>
                      <span className="text-muted flex-1 truncate text-sm">
                        {inquiry.serviceTitle ?? 'Tư vấn trọn gói'}
                      </span>
                      <span className="text-muted text-xs">
                        {formatDateTime(inquiry.createdAt)}
                      </span>
                      <InquiryStatusBadge status={inquiry.status} />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section
            aria-labelledby="demo-title"
            className="border-line mt-10 rounded-2xl border border-dashed p-5"
          >
            <h2 id="demo-title" className="font-sans font-semibold">
              Dữ liệu demo
            </h2>
            <p className="text-muted mt-1 text-sm">
              {stats.data.demoDataModified
                ? 'Dịch vụ/album đã được chỉnh sửa (lưu trong trình duyệt này).'
                : 'Đang dùng dữ liệu mẫu trong src/data (dịch vụ, album).'}
            </p>
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              disabled={!stats.data.demoDataModified}
              className="border-line hover:border-primary hover:text-primary mt-3 inline-flex min-h-10 items-center gap-2 rounded-full border bg-white px-4 text-sm font-medium disabled:opacity-50"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Khôi phục dữ liệu mẫu
            </button>
          </section>
        </>
      )}

      <ConfirmDialog
        open={confirmReset}
        title="Khôi phục dữ liệu mẫu?"
        confirmLabel="Khôi phục"
        tone="danger"
        busy={resetting}
        onConfirm={handleReset}
        onCancel={() => setConfirmReset(false)}
      >
        Mọi thay đổi thêm/sửa/ẩn/xoá dịch vụ và album sẽ mất, quay về dữ liệu mẫu ban đầu. Yêu cầu
        tư vấn của khách không bị ảnh hưởng.
      </ConfirmDialog>
    </>
  )
}

function StatCard({
  icon,
  label,
  value,
  to,
  highlight = false,
}: {
  icon: ReactNode
  label: string
  value: number
  to: string
  highlight?: boolean
}) {
  return (
    <li>
      <Link
        to={to}
        className={
          highlight
            ? 'bg-primary group flex h-full flex-col rounded-2xl p-5 text-white shadow-sm'
            : 'border-line hover:border-primary/40 group flex h-full flex-col rounded-2xl border bg-white p-5 shadow-sm'
        }
      >
        <span className="flex items-center justify-between text-sm font-medium opacity-80">
          {label}
          <span aria-hidden="true">{icon}</span>
        </span>
        <span className="font-heading mt-3 text-4xl font-bold">{value}</span>
        <span className="mt-auto inline-flex items-center gap-1 pt-2 text-xs opacity-70 group-hover:opacity-100">
          Xem <ArrowRight className="size-3" aria-hidden="true" />
        </span>
      </Link>
    </li>
  )
}
