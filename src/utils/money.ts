/**
 * Đọc số tiền người dùng gõ: "3.500.000", "3 500 000", "3500000đ" → 3500000.
 * Chỉ giữ chữ số (tiền Việt không có phần lẻ). Không có chữ số nào → null.
 */
export function parseMoney(input: string): number | null {
  const digits = input.replace(/\D/g, '')
  if (digits === '') return null
  return Number(digits)
}
