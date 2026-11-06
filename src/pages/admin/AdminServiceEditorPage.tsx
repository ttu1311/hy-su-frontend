import { ArrowLeft } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { ServiceForm } from '../../components/admin/service-form/ServiceForm'
import { LoadingRegion, Skeleton } from '../../components/ui/Skeleton'
import { EmptyState, ErrorState } from '../../components/ui/StateMessages'
import { BUSINESS } from '../../constants/business'
import { useAsync } from '../../hooks/useAsync'
import { useToast } from '../../hooks/useToast'
import { adminApi, api } from '../../services/api'
import type { Category, Service, ServiceInput } from '../../types'
import { EMPTY_SERVICE_FORM, toServiceForm } from '../../validation/serviceSchema'

const LIST_PATH = '/quan-tri/dich-vu'

interface EditorData {
  categories: Category[]
  /** Dịch vụ đang sửa; null khi thêm mới */
  service: Service | null
  takenSlugs: string[]
}

/**
 * /quan-tri/dich-vu/moi        → thêm mới
 * /quan-tri/dich-vu/:id/sua    → sửa (nạp sẵn dữ liệu hiện có)
 */
export function AdminServiceEditorPage() {
  const { serviceId } = useParams()
  const mode = serviceId ? 'edit' : 'create'
  const navigate = useNavigate()
  const toast = useToast()

  // Tải song song: danh mục, toàn bộ dịch vụ (để biết slug nào đã dùng), dịch vụ đang sửa
  const data = useAsync<EditorData>(async () => {
    const [categories, services, service] = await Promise.all([
      api.getCategories(),
      adminApi.listServices(),
      serviceId ? adminApi.getService(serviceId) : Promise.resolve(null),
    ])
    return {
      categories,
      service,
      takenSlugs: services.filter((s) => s.id !== serviceId).map((s) => s.slug),
    }
  }, [serviceId])

  const title = mode === 'create' ? 'Thêm dịch vụ' : 'Sửa dịch vụ'
  const backLink = (
    <Link
      to={LIST_PATH}
      className="text-muted hover:text-primary mb-4 inline-flex min-h-10 items-center gap-1.5 text-sm"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      Danh sách dịch vụ
    </Link>
  )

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
  if (mode === 'edit' && !data.data.service) {
    return (
      <>
        {backLink}
        <EmptyState title="Không tìm thấy dịch vụ" description="Có thể dịch vụ đã bị xoá." />
      </>
    )
  }

  const { categories, service, takenSlugs } = data.data

  async function handleSave(input: ServiceInput) {
    const saved = service
      ? await adminApi.updateService(service.id, input)
      : await adminApi.createService(input)
    toast({
      type: 'success',
      title: service ? 'Đã lưu thay đổi' : 'Đã thêm dịch vụ',
      message: saved.visible
        ? `“${saved.title}” đã hiện trên trang web.`
        : `“${saved.title}” đang ẩn – khách chưa thấy.`,
    })
  }

  return (
    <>
      <title>{`${service ? `Sửa: ${service.title}` : title} – Quản trị ${BUSINESS.name}`}</title>
      {backLink}
      <AdminPageHeader
        title={service ? `Sửa: ${service.title}` : title}
        description={
          service
            ? 'Sửa xong bấm “Lưu thay đổi” – trang công khai cập nhật ngay.'
            : 'Điền thông tin, giá và ảnh. Có thể bỏ chọn “Hiển thị” để lưu nháp.'
        }
      />
      <ServiceForm
        // key: đổi sang dịch vụ khác → dựng lại form với dữ liệu mới
        key={service?.id ?? 'new'}
        mode={mode}
        defaultValues={service ? toServiceForm(service) : EMPTY_SERVICE_FORM}
        categories={categories}
        takenSlugs={takenSlugs}
        cancelHref={LIST_PATH}
        onSave={handleSave}
        onSaved={() => navigate(LIST_PATH)}
      />
    </>
  )
}
