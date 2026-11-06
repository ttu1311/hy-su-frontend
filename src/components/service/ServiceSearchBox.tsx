import { Search, X } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { useDebouncedValue } from '../../hooks/useDebouncedValue'

interface ServiceSearchBoxProps {
  /** Từ khoá đang có trên URL */
  value: string
  /** Gọi khi người dùng ngừng gõ 400ms, bấm Enter hoặc bấm nút xoá */
  onSearch: (q: string) => void
}

/**
 * Ô tìm kiếm có độ trễ: gõ đến đâu lọc đến đó nhưng chỉ cập nhật URL khi ngừng gõ.
 * Chữ trong ô (`text`) là state riêng để gõ mượt; URL chỉ đổi theo bản "trễ" của nó.
 */
export function ServiceSearchBox({ value, onSearch }: ServiceSearchBoxProps) {
  const [text, setText] = useState(value)

  // URL đổi từ bên ngoài (bấm Back, xoá bộ lọc) → cập nhật lại ô nhập.
  // Đây là cách React khuyên: so sánh với giá trị trước NGAY khi render, không cần useEffect.
  const [lastValue, setLastValue] = useState(value)
  if (value !== lastValue) {
    setLastValue(value)
    setText(value)
  }

  const debouncedText = useDebouncedValue(text, 400)
  useEffect(() => {
    if (debouncedText.trim() !== value) onSearch(debouncedText)
    // Chỉ chạy khi chữ "trễ" đổi; không chạy lại khi `value`/`onSearch` đổi.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedText])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearch(text)
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="relative flex-1">
      <label htmlFor="service-search" className="sr-only">
        Tìm dịch vụ
      </label>
      <Search
        className="text-muted pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2"
        aria-hidden="true"
      />
      <input
        id="service-search"
        type="search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Tìm dịch vụ, VD: cổng hoa, tráp…"
        className="border-line focus:border-primary focus:ring-primary min-h-12 w-full rounded-full border bg-white pr-12 pl-12 outline-none focus:ring-1 [&::-webkit-search-cancel-button]:hidden"
      />
      {text && (
        <button
          type="button"
          onClick={() => {
            setText('')
            onSearch('')
          }}
          className="text-muted hover:text-ink absolute top-1/2 right-1 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full"
          aria-label="Xoá từ khoá"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      )}
    </form>
  )
}
