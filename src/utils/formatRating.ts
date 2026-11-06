const ratingFormatter = new Intl.NumberFormat('vi-VN', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

/** 4.666 → "4,7" (tiếng Việt dùng dấu phẩy cho phần thập phân) */
export function formatRating(value: number): string {
  return ratingFormatter.format(value)
}
