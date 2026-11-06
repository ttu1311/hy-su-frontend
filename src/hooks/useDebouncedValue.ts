import { useEffect, useState } from 'react'

/**
 * Trả về `value` nhưng chậm `delayMs` mili-giây: chỉ cập nhật khi người dùng
 * ngừng gõ đủ lâu. Dùng cho ô tìm kiếm để không lọc lại sau MỖI phím bấm.
 */
export function useDebouncedValue<T>(value: T, delayMs = 400): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs)
    // Gõ phím mới trước khi hết giờ → huỷ hẹn giờ cũ, đếm lại từ đầu
    return () => clearTimeout(timer)
  }, [value, delayMs])

  return debounced
}
