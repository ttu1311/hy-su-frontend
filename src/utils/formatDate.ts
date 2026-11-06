const monthYearFormatter = new Intl.DateTimeFormat('vi-VN', {
  month: 'numeric',
  year: 'numeric',
  timeZone: 'Asia/Ho_Chi_Minh',
})

/** '2026-09-27' → "tháng 9/2026" */
export function formatMonthYear(isoDate: string): string {
  return `tháng ${monthYearFormatter.format(new Date(isoDate))}`
}

const fullDateFormatter = new Intl.DateTimeFormat('vi-VN', {
  weekday: 'long',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'Asia/Ho_Chi_Minh',
})

/** '2026-12-12' → "Thứ Bảy, 12/12/2026" */
export function formatFullDate(isoDate: string): string {
  // Gắn giờ Việt Nam để ngày không bị lùi 1 ngày khi trình duyệt ở múi giờ khác
  const text = fullDateFormatter.format(new Date(`${isoDate}T12:00:00+07:00`))
  return text.charAt(0).toUpperCase() + text.slice(1)
}

const dateTimeFormatter = new Intl.DateTimeFormat('vi-VN', {
  hour: '2-digit',
  minute: '2-digit',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'Asia/Ho_Chi_Minh',
})

/** '2026-11-06T10:24:30Z' → "17:24 06/11/2026" (giờ Việt Nam) */
export function formatDateTime(isoDateTime: string): string {
  return dateTimeFormatter.format(new Date(isoDateTime))
}
