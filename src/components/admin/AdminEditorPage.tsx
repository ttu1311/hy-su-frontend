import type { ReactNode } from 'react'
import { BUSINESS } from '../../constants/business'
import { useAsync } from '../../hooks/useAsync'
import { api } from '../../services/api'
import type { Category } from '../../types'
import { LoadingRegion, Skeleton } from '../ui/Skeleton'
import { EmptyState, ErrorState } from '../ui/StateMessages'
import { AdminBackLink } from './AdminBackLink'
import { AdminPageHeader } from './AdminPageHeader'

interface EditableItem {
  id: string
  title: string
  slug: string
}

export interface EditorData<T> {
  categories: Category[]
  /** Phần tử đang sửa; null khi thêm mới */
  item: T | null
  /** Slug của các phần tử KHÁC – để form báo trùng ngay khi gõ */
  takenSlugs: string[]
}

interface AdminEditorPageProps<T extends EditableItem> {
  /** undefined = thêm mới; có id = sửa */
  itemId?: string
  /** "dịch vụ", "album" */
  itemLabel: string
  listPath: string
  listLabel: string
  /** Toàn bộ danh sách – chỉ cần id + slug để biết slug nào đã dùng */
  loadAll: () => Promise<{ id: string; slug: string }[]>
  loadItem: (id: string) => Promise<T | null>
  description: { create: string; edit: string }
  /** Vẽ form khi dữ liệu đã sẵn sàng */
  children: (data: EditorData<T>) => ReactNode
}

/**
 * Khung DÙNG CHUNG cho trang thêm/sửa trong khu quản trị (dịch vụ, album):
 * tải song song danh mục + toàn bộ danh sách (để biết slug đã dùng) + phần tử đang sửa,
 * lo trạng thái đang tải / lỗi / không tìm thấy, link quay lại, tiêu đề tab và tiêu đề trang.
 */
export function AdminEditorPage<T extends EditableItem>({
  itemId,
  itemLabel,
  listPath,
  listLabel,
  loadAll,
  loadItem,
  description,
  children,
}: AdminEditorPageProps<T>) {
  const data = useAsync<EditorData<T>>(async () => {
    const [categories, all, item] = await Promise.all([
      api.getCategories(),
      loadAll(),
      itemId ? loadItem(itemId) : Promise.resolve(null),
    ])
    return {
      categories,
      item,
      takenSlugs: all.filter((other) => other.id !== itemId).map((other) => other.slug),
    }
  }, [itemId])

  const backLink = <AdminBackLink to={listPath} label={listLabel} />

  if (data.status === 'loading') {
    return (
      <LoadingRegion label="Đang tải form…" className="space-y-4">
        <Skeleton className="h-8 w-60" />
        <Skeleton className="h-96 rounded-2xl" />
      </LoadingRegion>
    )
  }
  if (data.status === 'error') {
    return <ErrorState description={data.error.message} onRetry={data.retry} />
  }
  if (itemId && !data.data.item) {
    return (
      <>
        {backLink}
        <EmptyState
          title={`Không tìm thấy ${itemLabel}`}
          description={`Có thể ${itemLabel} đã bị xoá.`}
        />
      </>
    )
  }

  const { item } = data.data
  const title = item ? `Sửa: ${item.title}` : `Thêm ${itemLabel}`
  return (
    <>
      <title>{`${title} – Quản trị ${BUSINESS.name}`}</title>
      {backLink}
      <AdminPageHeader title={title} description={item ? description.edit : description.create} />
      {children(data.data)}
    </>
  )
}
