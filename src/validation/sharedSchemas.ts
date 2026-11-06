import { z } from 'zod'
import { SLUG_PATTERN } from '../utils/slugify'

/*
 * Các quy tắc kiểm tra DÙNG CHUNG cho form dịch vụ và form album (khu quản trị).
 * Viết một lần ở đây → hai form báo lỗi giống hệt nhau, sửa một chỗ là cả hai đổi theo.
 */

export const MAX_IMAGES = 8

/** Tiêu đề bắt buộc, có độ dài tối thiểu/tối đa. `label` dùng trong câu báo lỗi */
export function titleSchema(label: string, { min = 5, max = 120 } = {}) {
  return z
    .string()
    .trim()
    .min(1, { message: `Nhập ${label}.`, abort: true })
    .min(min, `${label[0]?.toUpperCase()}${label.slice(1)} quá ngắn.`)
    .max(max, `Tối đa ${max} ký tự.`)
}

/** Đường dẫn: đúng định dạng và không trùng với các slug đã có (`takenSlugs`) */
export function slugSchema(takenSlugs: string[]) {
  return z
    .string()
    .trim()
    .min(1, { message: 'Nhập đường dẫn.', abort: true })
    .max(80, 'Đường dẫn tối đa 80 ký tự.')
    .regex(SLUG_PATTERN, 'Chỉ dùng chữ thường không dấu, số và dấu gạch ngang. VD: cong-hoa-tuoi.')
    .refine(
      (slug) => !takenSlugs.includes(slug),
      'Đường dẫn này đã được dùng, hãy chọn đường dẫn khác.',
    )
}

/** Danh sách ảnh: 1–8 ảnh, mỗi ảnh bắt buộc có mô tả (alt) */
export const imagesSchema = z
  .array(
    z.object({
      url: z.string().min(1),
      alt: z
        .string()
        .trim()
        .min(1, 'Nhập mô tả ảnh (cho người khiếm thị và Google).')
        .max(150, 'Tối đa 150 ký tự.'),
    }),
  )
  .min(1, 'Thêm ít nhất 1 ảnh.')
  .max(MAX_IMAGES, `Tối đa ${MAX_IMAGES} ảnh.`)

/** Hình dạng tối thiểu mà ImageUploader / SlugField cần ở form dùng chúng */
export interface TitleSlugImagesForm {
  title: string
  slug: string
  images: { url: string; alt: string }[]
}
