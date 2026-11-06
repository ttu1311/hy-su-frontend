import { z } from 'zod'

/*
 * Quy tắc kiểm tra form tư vấn – viết bằng zod.
 * `abort: true`: ô trống thì chỉ báo "Vui lòng nhập…", không báo thêm "quá ngắn"/"chưa đúng".
 * Mỗi quy tắc đi kèm câu báo lỗi tiếng Việt; react-hook-form sẽ hiện câu này dưới ô tương ứng.
 * Các hàm nhỏ (normalizePhone, isValidVietnamesePhone, isDateNotInPast) tách riêng để test.
 */

/** Bỏ khoảng trắng/dấu chấm/gạch/ngoặc, đổi +84 / 84 ở đầu thành 0: "+84 912.345.678" → "0912345678" */
export function normalizePhone(raw: string): string {
  const digits = raw.trim().replace(/[\s.\-()]/g, '')
  if (digits.startsWith('+84')) return `0${digits.slice(3)}`
  // "84912345678" (11 số, bắt đầu bằng 84) cũng là số Việt Nam viết theo mã quốc gia
  if (digits.startsWith('84') && digits.length === 11) return `0${digits.slice(2)}`
  return digits
}

/**
 * Số điện thoại Việt Nam hợp lệ (sau khi chuẩn hoá):
 *  - Di động: 10 số, đầu 03, 05, 07, 08, 09 (VD: 0912 345 678)
 *  - Cố định: 11 số, đầu 02 (VD: 024 3825 1234)
 */
export function isValidVietnamesePhone(raw: string): boolean {
  const phone = normalizePhone(raw)
  return /^0[35789]\d{8}$/.test(phone) || /^02\d{9}$/.test(phone)
}

/** Ngày hôm nay theo giờ Việt Nam, dạng 'YYYY-MM-DD' (giống giá trị của <input type="date">) */
export function todayIsoDate(now: Date = new Date()): string {
  // Định dạng en-CA cho ra đúng kiểu 2026-11-06
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(now)
}

/**
 * Ngày cưới không được ở quá khứ (hôm nay vẫn hợp lệ).
 * Hai chuỗi 'YYYY-MM-DD' so sánh được trực tiếp như chữ: '2026-12-01' > '2026-11-06'.
 */
export function isDateNotInPast(isoDate: string, today: string = todayIsoDate()): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(isoDate) && isoDate >= today
}

export const inquirySchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(1, { message: 'Vui lòng nhập họ tên.', abort: true })
    .min(2, 'Họ tên quá ngắn.')
    .max(80, 'Họ tên tối đa 80 ký tự.'),

  phone: z
    .string()
    .trim()
    .min(1, { message: 'Vui lòng nhập số điện thoại.', abort: true })
    .refine(isValidVietnamesePhone, 'Số điện thoại chưa đúng. VD: 0912 345 678.'),

  // Để trống = chưa chốt ngày; có nhập thì không được ở quá khứ
  weddingDate: z
    .string()
    .refine((value) => value === '' || isDateNotInPast(value), 'Ngày cưới không được ở quá khứ.'),

  email: z
    .string()
    .trim()
    .refine(
      (value) => value === '' || z.email().safeParse(value).success,
      'Email chưa đúng định dạng. VD: ten@gmail.com.',
    ),

  /** '' = chưa chọn dịch vụ */
  serviceId: z.string(),
  /** '' = chưa chọn gói (hoặc dịch vụ không chia gói) */
  packageId: z.string(),

  note: z.string().trim().max(1000, 'Ghi chú tối đa 1000 ký tự.'),

  consent: z.boolean().refine((checked) => checked, 'Vui lòng đồng ý để chúng tôi liên hệ lại.'),
})

/** Kiểu dữ liệu của form – TỰ SINH từ schema, không phải khai báo tay lần hai */
export type InquiryFormValues = z.infer<typeof inquirySchema>

export const EMPTY_INQUIRY_FORM: InquiryFormValues = {
  customerName: '',
  phone: '',
  weddingDate: '',
  email: '',
  serviceId: '',
  packageId: '',
  note: '',
  consent: false,
}
