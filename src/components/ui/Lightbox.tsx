import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef, type KeyboardEvent, type TouchEvent } from 'react'
import type { ImageAsset } from '../../types'

interface LightboxProps {
  images: ImageAsset[]
  /** Vị trí ảnh đang xem; null = đóng */
  index: number | null
  onIndexChange: (index: number) => void
  onClose: () => void
}

/** Vuốt ngang tối thiểu bao nhiêu px thì tính là chuyển ảnh */
const SWIPE_THRESHOLD = 50

/**
 * Xem ảnh phóng to toàn màn hình.
 *
 * Dùng thẻ <dialog> + showModal() nên trình duyệt tự lo:
 *  - phần trang phía sau bị "khoá" (không bấm/Tab vào được), focus nằm gọn trong hộp thoại;
 *  - phím Esc đóng hộp thoại (bắn sự kiện `close`);
 *  - đóng xong, focus quay lại nút đã mở nó;
 *  - hộp thoại nằm trên cùng (top layer), không cần z-index.
 * Ta chỉ tự xử lý phím ← → và thao tác vuốt.
 */
export function Lightbox({ images, index, onIndexChange, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchStartX = useRef<number | null>(null)
  const isOpen = index !== null
  const count = images.length

  // Đồng bộ state React (index có/không) với trạng thái mở/đóng của <dialog>
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  // Tải trước ảnh kế bên để bấm → / ← hiện ngay, không phải chờ
  useEffect(() => {
    if (index === null || count < 2) return
    for (const offset of [1, -1]) {
      const neighbor = images[(index + offset + count) % count]
      if (neighbor) new Image().src = neighbor.url
    }
  }, [index, images, count])

  /** Chuyển ảnh, quay vòng: ảnh cuối → → ảnh đầu */
  function go(delta: number) {
    if (index === null || count === 0) return
    onIndexChange((index + delta + count) % count)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
    }
    // Esc: không cần tự xử lý – <dialog> tự đóng và gọi onClose qua sự kiện `close`
  }

  function handleTouchStart(event: TouchEvent) {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  function handleTouchEnd(event: TouchEvent) {
    const startX = touchStartX.current
    const endX = event.changedTouches[0]?.clientX
    touchStartX.current = null
    if (startX === null || endX === undefined) return
    const deltaX = endX - startX
    if (Math.abs(deltaX) > SWIPE_THRESHOLD) go(deltaX < 0 ? 1 : -1)
  }

  const image = index === null ? undefined : images[index]

  return (
    <dialog
      ref={dialogRef}
      aria-label="Xem ảnh phóng to"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      // Bấm vào vùng tối (không phải ảnh/nút) thì đóng
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="lightbox surface-dark m-0 h-dvh max-h-none w-screen max-w-none bg-black/92 p-0 text-white backdrop:bg-black/80"
    >
      {image && (
        <div
          className="flex h-full flex-col"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            {/* aria-live: trình đọc màn hình đọc "Ảnh 2 / 4" mỗi lần chuyển ảnh */}
            <p className="text-sm text-white/80 tabular-nums" aria-live="polite">
              Ảnh {(index ?? 0) + 1} / {count}
            </p>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              className="inline-flex size-11 items-center justify-center rounded-full hover:bg-white/10"
              aria-label="Đóng (Esc)"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>

          <figure
            className="relative flex min-h-0 flex-1 flex-col items-center justify-center px-4 pb-6 md:px-20"
            onClick={(event) => {
              if (event.target === event.currentTarget) onClose()
            }}
          >
            <img
              key={image.url}
              src={image.url}
              alt={image.alt}
              className="max-h-full max-w-full rounded-lg object-contain select-none"
              draggable={false}
            />
            <figcaption className="mt-3 text-center text-sm text-white/80">{image.alt}</figcaption>

            {count > 1 && (
              <>
                <NavButton direction="prev" onClick={() => go(-1)} />
                <NavButton direction="next" onClick={() => go(1)} />
              </>
            )}
          </figure>
        </div>
      )}
    </dialog>
  )
}

function NavButton({ direction, onClick }: { direction: 'prev' | 'next'; onClick: () => void }) {
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 'prev' ? 'Ảnh trước (←)' : 'Ảnh tiếp theo (→)'}
      className={`absolute top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 hover:bg-white/15 ${
        direction === 'prev' ? 'left-2 md:left-6' : 'right-2 md:right-6'
      }`}
    >
      <Icon className="size-7" aria-hidden="true" />
    </button>
  )
}
