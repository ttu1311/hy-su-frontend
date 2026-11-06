import { useState } from 'react'
import type { ImageAsset } from '../../types'
import { ImageWithFallback } from '../ui/ImageWithFallback'
import { Lightbox } from '../ui/Lightbox'

/**
 * Lưới ảnh của một album. Bấm ảnh nào thì mở Lightbox (component dùng chung với
 * thư viện ảnh dịch vụ) đúng tại ảnh đó; trong Lightbox dùng ←/→/Esc như cũ.
 */
export function PhotoGrid({ images }: { images: ImageAsset[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-3 lg:grid-cols-4">
        {images.map((image, index) => (
          <li key={image.url}>
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`Phóng to ảnh ${index + 1}`}
              aria-haspopup="dialog"
              className="group block aspect-[4/3] w-full overflow-hidden rounded-xl"
            >
              <ImageWithFallback
                src={image.url}
                alt={image.alt}
                width={600}
                height={450}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        images={images}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </>
  )
}
