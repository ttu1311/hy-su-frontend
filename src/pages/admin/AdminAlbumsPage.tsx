import { AddButton, AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { ContentListManager } from '../../components/admin/ContentListManager'
import { BUSINESS } from '../../constants/business'
import { adminApi } from '../../services/api'
import { formatMonthYear } from '../../utils/formatDate'

/** /quan-tri/album – danh sách album: thêm, sửa, ẩn/hiện, xoá (cùng component với trang dịch vụ) */
export function AdminAlbumsPage() {
  return (
    <>
      <title>{`Album – Quản trị ${BUSINESS.name}`}</title>
      <AdminPageHeader
        title="Album"
        description="Ảnh thật các lễ cưới đã làm – hiện ở trang Album và trang chủ."
        actions={<AddButton to="/quan-tri/album/moi" label="Thêm album" />}
      />
      <ContentListManager
        itemLabel="album"
        load={adminApi.listAlbums}
        thumbnail={(album) => album.coverImage}
        renderDetails={(album) => (
          <p>
            {[
              `${album.images.length} ảnh`,
              album.location,
              album.eventDate && formatMonthYear(album.eventDate),
            ]
              .filter(Boolean)
              .join(' · ')}
          </p>
        )}
        publicHref={(album) => `/album/${album.slug}`}
        editHref={(album) => `/quan-tri/album/${album.id}/sua`}
        setVisibility={adminApi.setAlbumVisibility}
        remove={adminApi.deleteAlbum}
      />
    </>
  )
}
