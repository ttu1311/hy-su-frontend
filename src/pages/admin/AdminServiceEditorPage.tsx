import { useNavigate, useParams } from 'react-router'
import { AdminEditorPage } from '../../components/admin/AdminEditorPage'
import { ServiceForm } from '../../components/admin/service-form/ServiceForm'
import { useToast } from '../../hooks/useToast'
import { adminApi } from '../../services/api'
import type { Service, ServiceInput } from '../../types'
import { EMPTY_SERVICE_FORM, toServiceForm } from '../../validation/serviceSchema'

const LIST_PATH = '/quan-tri/dich-vu'

/**
 * /quan-tri/dich-vu/moi        → thêm mới
 * /quan-tri/dich-vu/:id/sua    → sửa (nạp sẵn dữ liệu hiện có)
 */
export function AdminServiceEditorPage() {
  const { serviceId } = useParams()
  const navigate = useNavigate()
  const toast = useToast()

  return (
    <AdminEditorPage<Service>
      itemId={serviceId}
      itemLabel="dịch vụ"
      listPath={LIST_PATH}
      listLabel="Danh sách dịch vụ"
      loadAll={adminApi.listServices}
      loadItem={adminApi.getService}
      description={{
        create: 'Điền thông tin, giá và ảnh. Có thể bỏ chọn “Hiển thị” để lưu nháp.',
        edit: 'Sửa xong bấm “Lưu thay đổi” – trang công khai cập nhật ngay.',
      }}
    >
      {({ categories, item, takenSlugs }) => {
        async function handleSave(input: ServiceInput) {
          const saved = item
            ? await adminApi.updateService(item.id, input)
            : await adminApi.createService(input)
          toast({
            type: 'success',
            title: item ? 'Đã lưu thay đổi' : 'Đã thêm dịch vụ',
            message: saved.visible
              ? `“${saved.title}” đã hiện trên trang web.`
              : `“${saved.title}” đang ẩn – khách chưa thấy.`,
          })
        }

        return (
          <ServiceForm
            // key: đổi sang dịch vụ khác → dựng lại form với dữ liệu mới
            key={item?.id ?? 'new'}
            mode={item ? 'edit' : 'create'}
            defaultValues={item ? toServiceForm(item) : EMPTY_SERVICE_FORM}
            categories={categories}
            takenSlugs={takenSlugs}
            cancelHref={LIST_PATH}
            onSave={handleSave}
            onSaved={() => navigate(LIST_PATH)}
          />
        )
      }}
    </AdminEditorPage>
  )
}
