import { CalendarDays, Images, MapPin } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { AlbumCard } from '../components/album/AlbumCard'
import { PhotoGrid } from '../components/album/PhotoGrid'
import { CallToAction } from '../components/home/CallToAction'
import { PageHeader } from '../components/ui/PageHeader'
import { LoadingRegion, Skeleton } from '../components/ui/Skeleton'
import { EmptyState, ErrorState } from '../components/ui/StateMessages'
import { BUSINESS } from '../constants/business'
import { useAsync } from '../hooks/useAsync'
import { api } from '../services/api'
import type { AlbumDetail } from '../types'
import { formatMonthYear } from '../utils/formatDate'
import { NotFoundPage } from './NotFoundPage'

/** /album/:albumSlug */
export function AlbumDetailPage() {
  const { albumSlug = '' } = useParams()
  const detail = useAsync(() => api.getAlbumDetail(albumSlug), [albumSlug])

  if (detail.status === 'loading') {
    return (
      <LoadingRegion label="Đang tải album…" className="container-page space-y-6 py-10">
        <Skeleton className="h-10 w-2/3" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }, (_, i) => (
            <Skeleton key={i} className="aspect-[4/3] rounded-xl" />
          ))}
        </div>
      </LoadingRegion>
    )
  }
  if (detail.status === 'error') {
    return (
      <div className="container-page py-16">
        <ErrorState description={detail.error.message} onRetry={detail.retry} />
      </div>
    )
  }
  if (!detail.data) return <NotFoundPage />

  return <AlbumDetailContent key={detail.data.album.id} detail={detail.data} />
}

function AlbumDetailContent({ detail }: { detail: AlbumDetail }) {
  const { album, category, otherAlbums } = detail

  return (
    <>
      <title>{`${album.title} – Album – ${BUSINESS.name}`}</title>
      <meta
        name="description"
        content={`${album.title}${album.location ? ` tại ${album.location}` : ''} – ${album.images.length} ảnh thực tế do ${BUSINESS.name} thực hiện.`}
      />

      <PageHeader
        breadcrumb={[
          { label: 'Trang chủ', to: '/' },
          { label: 'Album', to: '/album' },
          { label: album.title },
        ]}
        title={album.title}
        description={
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {album.location && (
              <li className="inline-flex items-center gap-1.5">
                <MapPin className="size-4" aria-hidden="true" />
                {album.location}
              </li>
            )}
            {album.eventDate && (
              <li className="inline-flex items-center gap-1.5">
                <CalendarDays className="size-4" aria-hidden="true" />
                Thực hiện {formatMonthYear(album.eventDate)}
              </li>
            )}
            <li className="inline-flex items-center gap-1.5">
              <Images className="size-4" aria-hidden="true" />
              {album.images.length} ảnh
            </li>
          </ul>
        }
      >
        {category && (
          <Link
            to={`/danh-muc/${category.slug}`}
            className="bg-primary hover:bg-primary-dark mt-5 inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold text-white"
          >
            Xem dịch vụ {category.name.toLowerCase()} →
          </Link>
        )}
      </PageHeader>

      <div className="container-page py-10">
        {album.description && (
          <div className="mb-8 max-w-3xl space-y-3 leading-relaxed">
            {album.description.split(/\n{2,}/).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        )}
        {album.images.length === 0 ? (
          <EmptyState title="Album chưa có ảnh" />
        ) : (
          <PhotoGrid images={album.images} />
        )}

        {otherAlbums.length > 0 && (
          <section aria-labelledby="other-albums-title" className="mt-16">
            <h2 id="other-albums-title" className="text-2xl font-bold md:text-3xl">
              Album khác
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {otherAlbums.map((item) => (
                <li key={item.id} className="aspect-[4/3]">
                  <AlbumCard album={item} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <CallToAction />
    </>
  )
}
