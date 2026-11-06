import clsx from 'clsx'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

interface HorizontalScrollerProps {
  /** Tên vùng cho trình đọc màn hình, ví dụ "Dịch vụ nổi bật" */
  label: string
  /** Mỗi phần tử là một "slide" */
  items: ReactNode[]
  /** Class đặt độ rộng từng slide, ví dụ 'w-[78%] sm:w-[45%] lg:w-[23.5%]' */
  itemClassName: string
}

/**
 * Carousel bằng CSS scroll-snap – không cần thư viện.
 * Điện thoại: vuốt ngang. Máy tính: thêm nút ← → (cuộn khoảng một màn hình).
 */
export function HorizontalScroller({ label, items, itemClassName }: HorizontalScrollerProps) {
  const listRef = useRef<HTMLUListElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  // Bật/tắt nút theo vị trí cuộn hiện tại
  const updateButtons = useCallback(() => {
    const list = listRef.current
    if (!list) return
    setCanPrev(list.scrollLeft > 4)
    setCanNext(list.scrollLeft + list.clientWidth < list.scrollWidth - 4)
  }, [])

  useEffect(() => {
    updateButtons()
    window.addEventListener('resize', updateButtons)
    return () => window.removeEventListener('resize', updateButtons)
  }, [updateButtons, items.length])

  function scrollByPage(direction: 1 | -1) {
    const list = listRef.current
    if (!list) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollBy({
      left: direction * list.clientWidth * 0.9,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={listRef}
        onScroll={updateButtons}
        // `relative`: để phần tử position:absolute bên trong (vd. chữ sr-only) bị cắt theo
        // vùng cuộn, không lòi ra ngoài làm trang bị cuộn ngang
        className="relative -mx-4 flex snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] gap-4 overflow-x-auto px-4 pb-4 md:-mx-6 md:scroll-px-6 md:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => (
          <li key={index} className={clsx('shrink-0 snap-start', itemClassName)}>
            {item}
          </li>
        ))}
      </ul>

      <ScrollButton direction="prev" disabled={!canPrev} onClick={() => scrollByPage(-1)} />
      <ScrollButton direction="next" disabled={!canNext} onClick={() => scrollByPage(1)} />
    </div>
  )
}

function ScrollButton({
  direction,
  disabled,
  onClick,
}: {
  direction: 'prev' | 'next'
  disabled: boolean
  onClick: () => void
}) {
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === 'prev' ? 'Xem các mục trước' : 'Xem các mục tiếp theo'}
      className={clsx(
        'border-line text-ink hover:text-primary absolute top-1/2 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border bg-white shadow-md transition-opacity disabled:pointer-events-none disabled:opacity-0 lg:flex',
        direction === 'prev' ? '-left-5' : '-right-5',
      )}
    >
      <Icon className="size-5" aria-hidden="true" />
    </button>
  )
}
