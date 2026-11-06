/**
 * Chuẩn hoá chữ tiếng Việt để tìm kiếm không phân biệt dấu và hoa/thường:
 * "Cổng Hoa Đẹp" → "cong hoa dep"
 *
 * normalize('NFD') tách chữ có dấu thành chữ gốc + dấu ("ổ" → "o" + "̂" + "̉"),
 * rồi xoá các dấu (khoảng ký tự U+0300–U+036F). Riêng "đ" không tách được nên đổi tay.
 */
export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}
