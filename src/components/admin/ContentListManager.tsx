import clsx from 'clsx'
import { ExternalLink, Eye, EyeOff, Pencil, Trash2 } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import { useAsync } from '../../hooks/useAsync'
import { useToast } from '../../hooks/useToast'
import { ConfirmDialog } from '../ui/ConfirmDialog'
import { ImageWithFallback } from '../ui/ImageWithFallback'
import { LoadingRegion, Skeleton } from '../ui/Skeleton'
import { EmptyState, ErrorState } from '../ui/StateMessages'
import { FilterTabs } from './FilterTabs'

/** Tối thiểu mỗi phần tử cần có để quản lý được: id, tên, đang hiện hay ẩn */
interface ManageableItem {
  id: string
  title: string
  visible: boolean
}

interface ContentListManagerProps<T extends ManageableItem> {
  /** "dịch vụ", "album" – dùng trong câu chữ */
  itemLabel: string
  load: () => Promise<T[]>
  thumbnail: (item: T) => string | undefined
  /** Dòng phụ dưới tên (danh mục, giá, ngày…) */
  renderDetails: (item: T) => ReactNode
  /** Link xem trên trang công khai (chỉ hiện khi đang hiển thị) */
  publicHref: (item: T) => string
  editHref: (item: T) => string
  setVisibility: (id: string, visible: boolean) => Promise<void>
  remove: (id: string) => Promise<void>
}

const VISIBILITY_PARAM = 'loc'
const FILTERS = [
  { value: null, label: 'Tất cả', match: () => true },
  { value: 'dang-hien', label: 'Đang hiển thị', match: (i: ManageableItem) => i.visible },
  { value: 'dang-an', label: 'Đang ẩn', match: (i: ManageableItem) => !i.visible },
]

/**
 * Danh sách quản trị DÙNG CHUNG cho dịch vụ và album: lọc Tất cả/Đang hiển thị/Đang ẩn (trên URL),
 * mỗi dòng có ảnh + Xem / Sửa / Ẩn-Hiện / Xoá (hỏi lại trước khi xoá), báo kết quả bằng toast.
 * Trang cụ thể chỉ truyền vào: tải dữ liệu bằng hàm nào, hiện thêm thông tin gì, link đi đâu.
 */
export function ContentListManager<T extends ManageableItem>({
  itemLabel,
  load,
  thumbnail,
  renderDetails,
  publicHref,
  editHref,
  setVisibility,
  remove,
}: ContentListManagerProps<T>) {
  const toast = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const filter = FILTERS.find((f) => f.value === searchParams.get(VISIBILITY_PARAM)) ?? FILTERS[0]!

  const [reloadKey, setReloadKey] = useState(0)
  const items = useAsync(load, [reloadKey], { keepPreviousData: true })
  /** id phần tử đang chờ api (để khoá nút của đúng dòng đó) */
  const [pendingId, setPendingId] = useState<string | null>(null)
  const [toDelete, setToDelete] = useState<T | null>(null)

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

  const all = items.status === 'success' ? items.data : []
  const shown = all.filter(filter.match)

  return (
    <>
      <FilterTabs
        label={`Lọc ${itemLabel}`}
        tabs={FILTERS.map((f) => ({
          value: f.value,
          label: f.label,
          count: items.status === 'success' ? all.filter(f.match).length : undefined,
        }))}
        active={filter.value}
        onChange={(value) =>
          setSearchParams(value ? { [VISIBILITY_PARAM]: value } : {}, { replace: true })
        }
      />

      {items.status === 'loading' && (
        <LoadingRegion label={`Đang tải ${itemLabel}…`} className="space-y-3">
          {Array.from({ length: 5 }, (_, i) => (
            <Skeleton key={i} className="h-20 rounded-2xl" />
          ))}
        </LoadingRegion>
      )}

      {items.status === 'error' && (
        <ErrorState description={items.error.message} onRetry={items.retry} />
      )}

      {items.status === 'success' &&
        (shown.length === 0 ? (
          <EmptyState title={`Không có ${itemLabel} nào trong mục này`} />
        ) : (
          <ul
            aria-busy={items.isFetching}
            className="border-line divide-line divide-y overflow-hidden rounded-2xl border bg-white"
          >
            {shown.map((item) => {
              const pending = pendingId === item.id
              const image = thumbnail(item)
              return (
                <li
                  key={item.id}
                  className={clsx(
                    'flex flex-wrap items-center gap-4 p-4 transition-opacity',
                    pending && 'opacity-60',
                    !item.visible && 'bg-cream',
                  )}
                >
                  <div className="bg-blush/50 size-16 shrink-0 overflow-hidden rounded-xl">
                    {image && (
                      <ImageWithFallback
                        src={image}
                        alt=""
                        width={128}
                        height={128}
                        className="size-full object-cover"
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1 basis-56">
                    <p className="font-semibold">{item.title}</p>
                    <div className="text-muted mt-0.5 text-sm">{renderDetails(item)}</div>
                  </div>

                  <span
                    className={clsx(
                      'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
                      item.visible ? 'bg-success/10 text-success' : 'bg-line text-muted',
                    )}
                  >
                    {item.visible ? 'Đang hiển thị' : 'Đang ẩn'}
                  </span>

                  <div className="flex flex-wrap gap-2">
                    {item.visible && (
                      <Link
                        to={publicHref(item)}
                        target="_blank"
                        className={ACTION}
                        aria-label={`Xem “${item.title}” trên trang web (mở tab mới)`}
                      >
                        <ExternalLink className="size-4" aria-hidden="true" />
                        Xem
                      </Link>
                    )}
                    <Link to={editHref(item)} aria-label={`Sửa “${item.title}”`} className={ACTION}>
                      <Pencil className="size-4" aria-hidden="true" />
                      Sửa
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        run(
                          item.id,
                          () => setVisibility(item.id, !item.visible),
                          `${item.visible ? 'Đã ẩn' : 'Đã hiện'} “${item.title}”`,
                        )
                      }
                      disabled={pending}
                      aria-label={`${item.visible ? 'Ẩn' : 'Hiện'} “${item.title}”`}
                      className={ACTION}
                    >
                      {item.visible ? (
                        <EyeOff className="size-4" aria-hidden="true" />
                      ) : (
                        <Eye className="size-4" aria-hidden="true" />
                      )}
                      {item.visible ? 'Ẩn' : 'Hiện'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setToDelete(item)}
                      disabled={pending}
                      aria-label={`Xoá “${item.title}”`}
                      className={clsx(ACTION, 'border-danger/40 text-danger hover:bg-danger/5')}
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                      Xoá
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        ))}

      <ConfirmDialog
        open={toDelete !== null}
        title={`Xoá ${itemLabel} này?`}
        confirmLabel="Xoá vĩnh viễn"
        tone="danger"
        busy={toDelete !== null && pendingId === toDelete.id}
        onCancel={() => setToDelete(null)}
        onConfirm={async () => {
          if (!toDelete) return
          await run(toDelete.id, () => remove(toDelete.id), `Đã xoá “${toDelete.title}”`)
          setToDelete(null)
        }}
      >
        <strong className="text-ink">“{toDelete?.title}”</strong> sẽ bị xoá khỏi trang web. Nếu chỉ
        muốn tạm không cho khách thấy, hãy chọn <strong>Ẩn</strong> thay vì xoá.
      </ConfirmDialog>
    </>
  )
}

const ACTION =
  'border-line hover:border-primary inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3 text-sm disabled:opacity-50'
