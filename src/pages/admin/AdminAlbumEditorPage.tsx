import { useNavigate, useParams } from 'react-router'
import { AlbumForm } from '../../components/admin/album-form/AlbumForm'
import { AdminEditorPage } from '../../components/admin/AdminEditorPage'
import { useToast } from '../../hooks/useToast'
import { adminApi } from '../../services/api'
import type { Album, AlbumInput } from '../../types'
import { EMPTY_ALBUM_FORM, toAlbumForm } from '../../validation/albumSchema'

const LIST_PATH = '/quan-tri/album'

/**
 * /quan-tri/album/moi        → thêm mới
 * /quan-tri/album/:id/sua    → sửa
 * Cùng khung AdminEditorPage với trang dịch vụ – chỉ khác hàm api và form bên trong.
 */
export function AdminAlbumEditorPage() {
  const { albumId } = useParams()
  const navigate = useNavigate()
  const toast = useToast()

  return (
    <AdminEditorPage<Album>
      itemId={albumId}
      itemLabel="album"
      listPath={LIST_PATH}
      listLabel="Danh sách album"
      loadAll={adminApi.listAlbums}
      loadItem={adminApi.getAlbum}
      description={{
        create: 'Thêm ảnh thật của một lễ cưới đã làm. Ảnh đầu tiên là ảnh bìa.',
        edit: 'Sửa xong bấm “Lưu thay đổi” – trang Album cập nhật ngay.',
      }}
    >
      {({ categories, item, takenSlugs }) => {
        async function handleSave(input: AlbumInput) {
          const saved = item
            ? await adminApi.updateAlbum(item.id, input)
            : await adminApi.createAlbum(input)
          toast({
            type: 'success',
            title: item ? 'Đã lưu album' : 'Đã thêm album',
            message: saved.visible
              ? `“${saved.title}” đã hiện ở trang Album.`
              : `“${saved.title}” đang ẩn – khách chưa thấy.`,
          })
        }

        return (
          <AlbumForm
            key={item?.id ?? 'new'}
            mode={item ? 'edit' : 'create'}
            defaultValues={item ? toAlbumForm(item) : EMPTY_ALBUM_FORM}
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
