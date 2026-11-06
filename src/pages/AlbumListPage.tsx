import { AlbumCard } from '../components/album/AlbumCard'
import { CallToAction } from '../components/home/CallToAction'
import { PageHeader } from '../components/ui/PageHeader'
import { LoadingRegion, Skeleton } from '../components/ui/Skeleton'
import { EmptyState, ErrorState } from '../components/ui/StateMessages'
import { BUSINESS } from '../constants/business'
import { useAsync } from '../hooks/useAsync'
import { api } from '../services/api'

const GRID = 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3'
const DESCRIPTION = `Hình ảnh thật từ những lễ ăn hỏi, lễ cưới ${BUSINESS.name} đã thực hiện.`

/** /album – tất cả album sự kiện đã thực hiện */
export function AlbumListPage() {
  const albums = useAsync(() => api.getAlbums(), [])

  return (
    <>
      <title>{`Album lễ cưới đã thực hiện – ${BUSINESS.name}`}</title>
      <meta name="description" content={DESCRIPTION} />

      <PageHeader
        breadcrumb={[{ label: 'Trang chủ', to: '/' }, { label: 'Album' }]}
        title="Album lễ cưới"
        description={DESCRIPTION}
      />

      <div className="container-page py-10">
        {albums.status === 'loading' && (
          <LoadingRegion label="Đang tải album…" className={GRID}>
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="aspect-[4/3] rounded-2xl" />
            ))}
          </LoadingRegion>
        )}

        {albums.status === 'error' && (
          <ErrorState description={albums.error.message} onRetry={albums.retry} />
        )}

        {albums.status === 'success' &&
          (albums.data.length === 0 ? (
            <EmptyState title="Chưa có album nào" description="Album mới sẽ sớm được cập nhật." />
          ) : (
            <ul className={GRID}>
              {albums.data.map((album) => (
                <li key={album.id} className="aspect-[4/3]">
                  <AlbumCard album={album} size="large" />
                </li>
              ))}
            </ul>
          ))}
      </div>

      <CallToAction />
    </>
  )
}
