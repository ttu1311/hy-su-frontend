import clsx from 'clsx'
import { Images, MapPin } from 'lucide-react'
import { Link } from 'react-router'
import type { Album } from '../../types'
import { ImageWithFallback } from '../ui/ImageWithFallback'

interface AlbumCardProps {
  album: Album
  /** 'large': chữ to hơn, dùng cho ô lớn ở trang chủ */
  size?: 'normal' | 'large'
  className?: string
  /** Khung ảnh rộng bao nhiêu trên từng màn hình – để chọn cỡ ảnh (mặc định: lưới 2 cột) */
  sizes?: string
}

/**
 * Ô album: ảnh bìa phủ kín, tên + địa điểm + số ảnh đè lên phía dưới.
 * Ô tự giãn theo khung cha (size-full) – nơi dùng tự quyết định tỉ lệ khung.
 */
export function AlbumCard({
  album,
  size = 'normal',
  className,
  sizes = '(min-width: 640px) 50vw, 100vw',
}: AlbumCardProps) {
  return (
    <Link
      to={`/album/${album.slug}`}
      className={clsx('group relative block size-full overflow-hidden rounded-2xl', className)}
    >
      <ImageWithFallback
        src={album.coverImage}
        alt=""
        width={1200}
        height={900}
        sizes={sizes}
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
            size === 'large' ? 'text-xl md:text-2xl' : 'text-sm md:text-base',
          )}
        >
          {album.title}
        </p>
        <p className="text-cream/80 mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs">
          {album.location && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5" aria-hidden="true" />
              {album.location}
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Images className="size-3.5" aria-hidden="true" />
            {album.images.length} ảnh
          </span>
        </p>
      </div>
    </Link>
  )
}
