import clsx from 'clsx'
import { ImageOff } from 'lucide-react'
import { useState, type ImgHTMLAttributes } from 'react'
import { buildSrcSet } from '../../utils/responsiveImage'

type ImageWithFallbackProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: string
  alt: string
  /**
   * Ảnh quan trọng nhất ở đầu trang (thường là ảnh LCP): tải ngay + ưu tiên cao.
   * Mặc định: tải lười (loading="lazy") – chỉ tải khi sắp cuộn tới.
   */
  priority?: boolean
}

/**
 * <img> có phương án dự phòng: ảnh lỗi (link hỏng, mất mạng) thì hiện khối màu + icon
 * thay vì biểu tượng ảnh vỡ của trình duyệt.
 *  - Truyền `sizes` (khung ảnh rộng bao nhiêu trên từng màn hình) → tự tạo `srcset`
 *    để trình duyệt chọn cỡ ảnh vừa đủ (xem utils/responsiveImage.ts).
 *  - Nên truyền `width`/`height` (hoặc đặt aspect-ratio bằng class) để giữ chỗ trước khi ảnh
 *    tải xong → trang không bị nhảy.
 */
export function ImageWithFallback({
  src,
  alt,
  className,
  priority = false,
  loading,
  sizes,
  srcSet,
  ...props
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={clsx('bg-blush/70 text-gold flex items-center justify-center', className)}
      >
        <ImageOff className="size-8" aria-hidden="true" />
      </div>
    )
  }

  return (
    // `src` đặt CUỐI: các thuộc tính loading/fetchPriority/srcset phải có trước khi ảnh bắt đầu tải
    <img
      {...props}
      alt={alt}
      loading={loading ?? (priority ? 'eager' : 'lazy')}
      fetchPriority={priority ? 'high' : props.fetchPriority}
      decoding={priority ? 'auto' : 'async'}
      sizes={sizes}
      srcSet={srcSet ?? (sizes ? buildSrcSet(src) : undefined)}
      onError={() => setFailed(true)}
      className={clsx('bg-blush/50', className)}
      src={src}
    />
  )
}
