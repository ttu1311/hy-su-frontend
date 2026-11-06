import clsx from 'clsx'
import { ExternalLink, Eye, EyeOff, Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { PriceDisplay } from '../../components/service/PriceDisplay'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { ImageWithFallback } from '../../components/ui/ImageWithFallback'
import { LoadingRegion, Skeleton } from '../../components/ui/Skeleton'
import { EmptyState, ErrorState } from '../../components/ui/StateMessages'
import { BUSINESS } from '../../constants/business'
import { useAsync } from '../../hooks/useAsync'
import { useToast } from '../../hooks/useToast'
import { adminApi } from '../../services/api'
import type { ServiceSummary } from '../../types'
import { formatDateTime } from '../../utils/formatDate'

const FILTERS = [
  { param: 'tat-ca', label: 'Tất cả', match: () => true },
  { param: 'dang-hien', label: 'Đang hiển thị', match: (s: ServiceSummary) => s.visible },
  { param: 'dang-an', label: 'Đang ẩn', match: (s: ServiceSummary) => !s.visible },
] as const

/** /quan-tri/dich-vu – danh sách dịch vụ: ẩn/hiện, xoá */
export function AdminServicesPage() {
  const toast = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const filter = FILTERS.find((f) => f.param === searchParams.get('loc')) ?? FILTERS[0]

  const [reloadKey, setReloadKey] = useState(0)
  const services = useAsync(() => adminApi.listServices(), [reloadKey], { keepPreviousData: true })
  /** id dịch vụ đang chờ api (để khoá nút của đúng dòng đó) */
  const [pendingId, setPendingId] = useState<string | null>(null)
  const [toDelete, setToDelete] = useState<ServiceSummary | null>(null)

  /** Chạy một thao tác rồi tải lại danh sách; báo kết quả bằng toast */
  async function run(id: string, action: () => Promise<void>, successTitle: string) {
    setPendingId(id)
    try {
      await action()
      toast({ type: 'success', title: successTitle })
      setReloadKey((k) => k + 1)
    } catch (error) {
      toast({
        type: 'error',
        title: 'Thao tác không thành công',
        message: (error as Error).message,
      })
    } finally {
      setPendingId(null)
    }
  }

  const all = services.status === 'success' ? services.data : []
  const visibleList = all.filter(filter.match)

  return (
    <>
      <title>{`Dịch vụ – Quản trị ${BUSINESS.name}`}</title>
      <AdminPageHeader
        title="Dịch vụ"
        description="Ẩn dịch vụ để tạm không cho khách thấy; xoá là xoá hẳn."
        actions={
          <Link
            to="/quan-tri/dich-vu/moi"
            className="bg-primary hover:bg-primary-dark inline-flex min-h-11 items-center gap-2 rounded-full px-5 font-semibold text-white"
          >
            <Plus className="size-4" aria-hidden="true" />
            Thêm dịch vụ
          </Link>
        }
      />

      {/* Bộ lọc dạng tab, lưu trên URL (?loc=dang-an) */}
      <div role="group" aria-label="Lọc dịch vụ" className="mb-5 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const count = all.filter(f.match).length
          const active = f === filter
          return (
            <button
              key={f.param}
              type="button"
              aria-pressed={active}
              onClick={() =>
                setSearchParams(f.param === 'tat-ca' ? {} : { loc: f.param }, { replace: true })
              }
              className={clsx(
                'inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium',
                active
                  ? 'bg-primary border-primary text-white'
                  : 'border-line hover:border-primary bg-white',
              )}
            >
              {f.label}
              {services.status === 'success' && (
                <span className={clsx('text-xs', active ? 'text-white/80' : 'text-muted')}>
                  {count}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {services.status === 'loading' && (
        <LoadingRegion label="Đang tải dịch vụ…" className="space-y-3">
          {Array.from({ length: 5 }, (_, i) => (
            <Skeleton key={i} className="h-20 rounded-2xl" />
          ))}
        </LoadingRegion>
      )}

      {services.status === 'error' && (
        <ErrorState description={services.error.message} onRetry={services.retry} />
      )}

      {services.status === 'success' &&
        (visibleList.length === 0 ? (
          <EmptyState title="Không có dịch vụ nào trong mục này" />
        ) : (
          <ul
            aria-busy={services.isFetching}
            className="border-line divide-line divide-y overflow-hidden rounded-2xl border bg-white"
          >
            {visibleList.map((service) => (
              <ServiceRow
                key={service.id}
                service={service}
                pending={pendingId === service.id}
                onToggle={() =>
                  run(
                    service.id,
                    () => adminApi.setServiceVisibility(service.id, !service.visible),
                    service.visible ? `Đã ẩn “${service.title}”` : `Đã hiện “${service.title}”`,
                  )
                }
                onDelete={() => setToDelete(service)}
              />
            ))}
          </ul>
        ))}

      <ConfirmDialog
        open={toDelete !== null}
        title="Xoá dịch vụ này?"
        confirmLabel="Xoá vĩnh viễn"
        tone="danger"
        busy={toDelete !== null && pendingId === toDelete.id}
        onCancel={() => setToDelete(null)}
        onConfirm={async () => {
          if (!toDelete) return
          await run(
            toDelete.id,
            () => adminApi.deleteService(toDelete.id),
            `Đã xoá “${toDelete.title}”`,
          )
          setToDelete(null)
        }}
      >
        <strong className="text-ink">“{toDelete?.title}”</strong> sẽ bị xoá khỏi trang web. Nếu chỉ
        muốn tạm ngừng nhận khách, hãy chọn <strong>Ẩn</strong> thay vì xoá.
      </ConfirmDialog>
    </>
  )
}

function ServiceRow({
  service,
  pending,
  onToggle,
  onDelete,
}: {
  service: ServiceSummary
  pending: boolean
  onToggle: () => void
  onDelete: () => void
}) {
  const [cover] = service.images
  return (
    <li
      className={clsx(
        'flex flex-wrap items-center gap-4 p-4 transition-opacity',
        pending && 'opacity-60',
        !service.visible && 'bg-cream',
      )}
    >
      <div className="size-16 shrink-0 overflow-hidden rounded-xl">
        {cover && (
          <ImageWithFallback
            src={cover.url}
            alt=""
            width={128}
            height={128}
            className="size-full object-cover"
          />
        )}
      </div>

      <div className="min-w-0 flex-1 basis-56">
        <p className="font-semibold">{service.title}</p>
        <p className="text-muted mt-0.5 text-sm">
          {service.category.name} · cập nhật {formatDateTime(service.updatedAt)}
        </p>
        <PriceDisplay price={service.price} className="mt-1 [&_span]:text-sm" />
      </div>

      <span
        className={clsx(
          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold',
          service.visible ? 'bg-success/10 text-success' : 'bg-line text-muted',
        )}
      >
        {service.visible ? 'Đang hiển thị' : 'Đang ẩn'}
      </span>

      <div className="flex flex-wrap gap-2">
        {service.visible && (
          <Link
            to={`/dich-vu/${service.slug}`}
            target="_blank"
            className="border-line hover:border-primary inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3 text-sm"
            aria-label={`Xem “${service.title}” trên trang web (mở tab mới)`}
          >
            <ExternalLink className="size-4" aria-hidden="true" />
            Xem
          </Link>
        )}
        <Link
          to={`/quan-tri/dich-vu/${service.id}/sua`}
          aria-label={`Sửa “${service.title}”`}
          className="border-line hover:border-primary inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3 text-sm"
        >
          <Pencil className="size-4" aria-hidden="true" />
          Sửa
        </Link>
        <button
          type="button"
          onClick={onToggle}
          disabled={pending}
          aria-label={`${service.visible ? 'Ẩn' : 'Hiện'} “${service.title}”`}
          className="border-line hover:border-primary inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3 text-sm disabled:opacity-50"
        >
          {service.visible ? (
            <EyeOff className="size-4" aria-hidden="true" />
          ) : (
            <Eye className="size-4" aria-hidden="true" />
          )}
          {service.visible ? 'Ẩn' : 'Hiện'}
        </button>
        <button
          type="button"
          onClick={onDelete}
          disabled={pending}
          aria-label={`Xoá “${service.title}”`}
          className="border-danger/40 text-danger hover:bg-danger/5 inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3 text-sm disabled:opacity-50"
        >
          <Trash2 className="size-4" aria-hidden="true" />
          Xoá
        </button>
      </div>
    </li>
  )
}
