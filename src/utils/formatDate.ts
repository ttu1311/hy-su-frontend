const monthYearFormatter = new Intl.DateTimeFormat('vi-VN', {
  month: 'numeric',
  year: 'numeric',
  timeZone: 'Asia/Ho_Chi_Minh',
})

/** '2026-09-27' → "tháng 9, 2026" */
export function formatDate(isoDate: string): string {
  return monthYearFormatter.format(new Date(isoDate))
}
