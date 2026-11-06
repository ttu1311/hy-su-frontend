import clsx from 'clsx'
import { ImageOff } from 'lucide-react'
import { useState, type ImgHTMLAttributes } from 'react'

/**
 * <img> có phương án dự phòng: ảnh lỗi (link hỏng, mất mạng) thì hiện khối màu + icon
 * thay vì biểu tượng ảnh vỡ của trình duyệt.
 * Mặc định tải lười (loading="lazy"); ảnh đầu trang thì truyền loading="eager".
 */
export function ImageWithFallback({
  className,
  alt,
  loading = 'lazy',
  ...props
}: ImgHTMLAttributes<HTMLImageElement> & { alt: string }) {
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
    <img
      {...props}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
      className={clsx('bg-blush/50', className)}
    />
  )
}
