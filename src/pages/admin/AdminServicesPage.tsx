import { AddButton, AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { ContentListManager } from '../../components/admin/ContentListManager'
import { PriceDisplay } from '../../components/service/PriceDisplay'
import { BUSINESS } from '../../constants/business'
import { adminApi } from '../../services/api'
import { formatDateTime } from '../../utils/formatDate'

/** /quan-tri/dich-vu – danh sách dịch vụ: thêm, sửa, ẩn/hiện, xoá */
export function AdminServicesPage() {
  return (
    <>
      <title>{`Dịch vụ – Quản trị ${BUSINESS.name}`}</title>
      <AdminPageHeader
        title="Dịch vụ"
        description="Ẩn dịch vụ để tạm không cho khách thấy; xoá là xoá hẳn."
        actions={<AddButton to="/quan-tri/dich-vu/moi" label="Thêm dịch vụ" />}
      />
      <ContentListManager
        itemLabel="dịch vụ"
        load={adminApi.listServices}
        thumbnail={(service) => service.images[0]?.url}
        renderDetails={(service) => (
          <>
            <p>
              {service.category.name} · cập nhật {formatDateTime(service.updatedAt)}
            </p>
            <PriceDisplay price={service.price} className="mt-1 [&_span]:text-sm" />
          </>
        )}
        publicHref={(service) => `/dich-vu/${service.slug}`}
        editHref={(service) => `/quan-tri/dich-vu/${service.id}/sua`}
        setVisibility={adminApi.setServiceVisibility}
        remove={adminApi.deleteService}
      />
    </>
  )
}
