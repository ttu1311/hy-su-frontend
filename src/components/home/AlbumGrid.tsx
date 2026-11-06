import clsx from 'clsx'
import { useAsync } from '../../hooks/useAsync'
import { api } from '../../services/api'
import { AlbumCard } from '../album/AlbumCard'
import { SectionHeading } from '../ui/SectionHeading'
import { LoadingRegion, Skeleton } from '../ui/Skeleton'
import { EmptyState, ErrorState } from '../ui/StateMessages'

// Bố cục kiểu "tạp chí": ảnh đầu tiên chiếm cả hàng trên điện thoại, ô 2×2 trên máy tính
const GRID = 'grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4'
const TILE_SIZE = (index: number) =>
  index === 0 ? 'col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto' : 'aspect-square'

export function AlbumGrid() {
  const albums = useAsync(() => api.getAlbums(5), [])

  return (
    <section
      aria-labelledby="albums-title"
      className="bg-ink surface-dark text-cream py-14 md:py-20"
    >
      <div className="container-page">
        <SectionHeading
          id="albums-title"
          tone="light"
          eyebrow="Cảm hứng"
          title="Album cưới thực tế"
          description="Khoảnh khắc thật từ những lễ cưới chúng tôi đã thực hiện."
          link={{ to: '/album', label: 'Xem tất cả album' }}
        />

        {albums.status === 'loading' && (
          <LoadingRegion label="Đang tải album…" className={GRID}>
            {Array.from({ length: 5 }, (_, i) => (
              <Skeleton key={i} className={clsx('bg-cream/10 rounded-2xl', TILE_SIZE(i))} />
            ))}
          </LoadingRegion>
        )}

        {albums.status === 'error' && (
          <ErrorState
            className="text-ink"
            description={albums.error.message}
            onRetry={albums.retry}
          />
        )}

        {albums.status === 'success' &&
          (albums.data.length === 0 ? (
            <EmptyState className="text-ink" title="Chưa có album nào" />
          ) : (
            <ul className={GRID}>
              {albums.data.map((album, index) => (
                <li key={album.id} className={TILE_SIZE(index)}>
                  <AlbumCard
                    album={album}
                    size={index === 0 ? 'large' : 'normal'}
                    sizes={
                      index === 0
                        ? '(min-width: 768px) 50vw, 100vw'
                        : '(min-width: 768px) 25vw, 50vw'
                    }
                  />
                </li>
              ))}
            </ul>
          ))}
      </div>
    </section>
  )
}
