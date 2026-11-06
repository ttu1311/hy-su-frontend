import { normalizeText } from './normalizeText'

/** Slug hợp lệ: chữ thường không dấu, số, nối bằng một dấu gạch ngang. VD: cong-hoa-tuoi */
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/**
 * Tạo đường dẫn từ tiêu đề tiếng Việt:
 * "Cổng hoa tươi – tông Hồng!" → "cong-hoa-tuoi-tong-hong"
 */
export function slugify(text: string, maxLength = 80): string {
  return normalizeText(text) // bỏ dấu, đ→d, viết thường
    .replace(/[^a-z0-9]+/g, '-') // mọi ký tự khác chữ/số → gạch ngang
    .replace(/^-+|-+$/g, '') // bỏ gạch ở đầu/cuối
    .slice(0, maxLength)
    .replace(/-+$/g, '') // cắt ngắn xong có thể lại dư gạch ở cuối
}
