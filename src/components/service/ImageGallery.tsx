import clsx from 'clsx'
import { Expand, ImageOff } from 'lucide-react'
import { useState } from 'react'
import type { ImageAsset } from '../../types'
import { ImageWithFallback } from '../ui/ImageWithFallback'
import { Lightbox } from '../ui/Lightbox'

/**
 * Ảnh lớn + hàng ảnh nhỏ bên dưới. Bấm ảnh lớn để mở lightbox (xem toàn màn hình).
 * Mọi chỗ bấm được đều là <button> nên dùng được bằng bàn phím (Tab rồi Enter).
 */
export function ImageGallery({ images }: { images: ImageAsset[] }) {
  const [selected, setSelected] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const current = images[selected]

  if (!current) {
    return (
      <div className="bg-blush/60 text-gold flex aspect-[4/3] items-center justify-center rounded-2xl">
        <ImageOff className="size-10" aria-label="Chưa có ảnh" />
      </div>
    )
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setLightboxIndex(selected)}
        // Chứa đúng chữ đang hiện trên nút ("1 / 5") để người dùng điều khiển bằng giọng nói gọi được
        aria-label={`Phóng to ảnh ${selected + 1} / ${images.length}: ${current.alt}`}
        aria-haspopup="dialog"
        className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl"
      >
        <ImageWithFallback
          key={current.url}
          src={current.url}
          alt={current.alt}
          width={1200}
          height={900}
          sizes="(min-width: 1280px) 700px, (min-width: 1024px) 55vw, 100vw"
          priority
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
        <span
          aria-hidden="true"
          className="bg-ink/70 absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-white"
        >
          <Expand className="size-3.5" />
          {selected + 1} / {images.length}
        </span>
      </button>

      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5 md:gap-3">
          {images.map((image, index) => (
            <li key={image.url}>
              <button
                type="button"
                onClick={() => setSelected(index)}
                aria-label={`Xem ảnh ${index + 1}`}
                aria-current={index === selected ? 'true' : undefined}
                className={clsx(
                  'block aspect-[4/3] w-full overflow-hidden rounded-lg ring-offset-2 transition',
                  index === selected ? 'ring-primary ring-2' : 'opacity-75 hover:opacity-100',
                )}
              >
                <ImageWithFallback
                  src={image.url}
                  alt=""
                  width={240}
                  height={180}
                  sizes="(min-width: 1024px) 140px, 25vw"
                  className="size-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Lightbox
        images={images}
        index={lightboxIndex}
        onIndexChange={(index) => {
          setLightboxIndex(index)
          // Đóng lightbox xong, ảnh lớn đang là ảnh vừa xem
          setSelected(index)
        }}
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  )
}
