import clsx from 'clsx'
import { Images, MapPin } from 'lucide-react'
import { Link } from 'react-router'
import { useAsync } from '../../hooks/useAsync'
import { api } from '../../services/api'
import { ImageWithFallback } from '../ui/ImageWithFallback'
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
    <section aria-labelledby="albums-title" className="bg-ink text-cream py-14 md:py-20">
      <div className="container-page">
        <SectionHeading
          id="albums-title"
          tone="light"
          eyebrow="Cảm hứng"
          title="Album cưới thực tế"
          description="Khoảnh khắc thật từ các lễ cưới mà nhà cung cấp trên sàn đã thực hiện."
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
                <li key={album.id} className={clsx('relative', TILE_SIZE(index))}>
                  <Link
                    to={`/nha-cung-cap/${album.provider.slug}`}
                    className="group relative block size-full overflow-hidden rounded-2xl"
                  >
                    <ImageWithFallback
                      src={album.coverImage}
                      alt=""
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                    />
                    <div
                      aria-hidden="true"
                      className="from-ink/90 via-ink/35 absolute inset-0 bg-gradient-to-t to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3 md:p-4">
                      <p
                        className={clsx(
                          'font-heading leading-snug font-semibold text-white',
                          index === 0 ? 'text-xl md:text-2xl' : 'text-sm md:text-base',
                        )}
                      >
                        {album.title}
                      </p>
                      <p className="text-cream/80 mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="size-3.5" aria-hidden="true" />
                          {album.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Images className="size-3.5" aria-hidden="true" />
                          {album.imageCount} ảnh
                        </span>
                      </p>
                      <p className="text-gold-light mt-1 hidden text-xs md:block">
                        {album.provider.name}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ))}
      </div>
    </section>
  )
}
