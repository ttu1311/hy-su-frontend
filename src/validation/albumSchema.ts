import { z } from 'zod'
import type { Album, AlbumInput } from '../types'
import { todayIsoDate } from './inquirySchema'
import { imagesSchema, slugSchema, titleSchema } from './sharedSchemas'

/*
 * Form thêm/sửa album. Tiêu đề, slug, ảnh dùng CHUNG quy tắc với form dịch vụ (sharedSchemas);
 * ở đây chỉ thêm các ô riêng của album: địa điểm, tháng diễn ra, mô tả, danh mục (không bắt buộc).
 */

const MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/

/**
 * Album là sự kiện ĐÃ diễn ra → tháng không được ở tương lai (tháng này vẫn được).
 * 'YYYY-MM' so sánh được như chữ: '2026-10' < '2026-11'.
 */
export function isMonthNotInFuture(month: string, today: string = todayIsoDate()): boolean {
  return MONTH_PATTERN.test(month) && month <= today.slice(0, 7)
}

export function createAlbumFormSchema({ takenSlugs }: { takenSlugs: string[] }) {
  return z.object({
    title: titleSchema('tên album'),
    slug: slugSchema(takenSlugs),
    /** '' = không gắn danh mục */
    categoryId: z.string(),
    location: z.string().trim().max(100, 'Tối đa 100 ký tự.'),
    /** Giá trị của <input type="month">: 'YYYY-MM'; '' = không ghi */
    eventMonth: z
      .string()
      .refine((value) => value === '' || MONTH_PATTERN.test(value), {
        message: 'Chọn tháng/năm hợp lệ.',
        abort: true,
      })
      .refine(
        (value) => value === '' || isMonthNotInFuture(value),
        'Album là sự kiện đã diễn ra – không chọn tháng trong tương lai.',
      ),
    description: z.string().trim().max(2000, 'Mô tả tối đa 2000 ký tự.'),
    images: imagesSchema,
    visible: z.boolean(),
  })
}

export type AlbumFormValues = z.infer<ReturnType<typeof createAlbumFormSchema>>

export const EMPTY_ALBUM_FORM: AlbumFormValues = {
  title: '',
  slug: '',
  categoryId: '',
  location: '',
  eventMonth: '',
  description: '',
  images: [],
  visible: true,
}

/** Album đang lưu → dữ liệu form. Ngày cũ dạng 'YYYY-MM-DD' chỉ lấy phần tháng 'YYYY-MM' */
export function toAlbumForm(album: Album): AlbumFormValues {
  return {
    title: album.title,
    slug: album.slug,
    categoryId: album.categoryId ?? '',
    location: album.location ?? '',
    eventMonth: album.eventDate?.slice(0, 7) ?? '',
    description: album.description ?? '',
    images: album.images.map((image) => ({ url: image.url, alt: image.alt })),
    visible: album.visible,
  }
}

/** Dữ liệu form (đã hợp lệ) → dữ liệu gửi api. Ô để trống thì bỏ hẳn (undefined) */
export function toAlbumInput(values: AlbumFormValues): AlbumInput {
  return {
    title: values.title,
    slug: values.slug,
    categoryId: values.categoryId || undefined,
    location: values.location || undefined,
    eventDate: values.eventMonth || undefined,
    description: values.description || undefined,
    images: values.images,
    visible: values.visible,
  }
}
