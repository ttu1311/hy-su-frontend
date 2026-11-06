import { z } from 'zod'
import { PRICE_UNIT_LABELS } from '../constants/priceUnits'
import type { PriceOption, PriceUnit, Service, ServiceInput } from '../types'
import { parseMoney } from '../utils/money'
import { SLUG_PATTERN } from '../utils/slugify'

/*
 * Form thêm/sửa dịch vụ.
 *
 * Giá trong FORM được giữ ở dạng "phẳng": có đủ ô của cả 5 kiểu giá cùng lúc (amount, min, max,
 * packages…), `type` cho biết đang dùng kiểu nào. Nhờ vậy đổi qua lại giữa các kiểu không làm
 * mất số đã gõ. Khi LƯU mới đổi sang PriceOption (discriminated union) bằng toPriceOption().
 */

const PRICE_UNITS = Object.keys(PRICE_UNIT_LABELS) as [PriceUnit, ...PriceUnit[]]
export const PRICE_TYPES = ['fixed', 'from', 'range', 'packages', 'contact'] as const
export const MAX_PACKAGES = 6
export const MAX_IMAGES = 8
/** Giá tối đa hợp lý cho một dịch vụ cưới – chặn gõ nhầm thừa số 0 */
const MAX_AMOUNT = 10_000_000_000

const packageFormSchema = z.object({
  /** id riêng của gói (không đặt tên `id` vì useFieldArray dùng sẵn tên đó) */
  pkgId: z.string(),
  name: z.string(),
  amount: z.string(),
  unit: z.enum(PRICE_UNITS),
  /** Mỗi dòng một tính năng */
  featuresText: z.string().max(1000, 'Tối đa 1000 ký tự.'),
})

export const priceFormSchema = z
  .object({
    type: z.enum(PRICE_TYPES),
    amount: z.string(),
    min: z.string(),
    max: z.string(),
    unit: z.enum(PRICE_UNITS),
    note: z.string().trim().max(200, 'Ghi chú tối đa 200 ký tự.'),
    packages: z.array(packageFormSchema),
    /** pkgId của gói nổi bật; '' = không có. Một ô radio duy nhất → chắc chắn chỉ một gói */
    highlightedId: z.string(),
  })
  // superRefine: kiểm tra phụ thuộc vào `type` – chỉ kiểm tra các ô của kiểu đang chọn
  .superRefine((price, ctx) => {
    const money = (value: string, path: (string | number)[], label: string) => {
      const amount = parseMoney(value)
      if (amount === null) ctx.addIssue({ code: 'custom', path, message: `Nhập ${label}.` })
      else if (amount <= 0) ctx.addIssue({ code: 'custom', path, message: 'Giá phải lớn hơn 0.' })
      else if (amount > MAX_AMOUNT) ctx.addIssue({ code: 'custom', path, message: 'Giá quá lớn.' })
      else return amount
      return null
    }

    switch (price.type) {
      case 'fixed':
      case 'from':
        money(price.amount, ['amount'], 'giá')
        break
      case 'range': {
        const min = money(price.min, ['min'], 'giá thấp nhất')
        const max = money(price.max, ['max'], 'giá cao nhất')
        if (min !== null && max !== null && max < min) {
          ctx.addIssue({
            code: 'custom',
            path: ['max'],
            message: 'Giá cao nhất phải lớn hơn hoặc bằng giá thấp nhất.',
          })
        }
        break
      }
      case 'packages':
        if (price.packages.length === 0) {
          ctx.addIssue({ code: 'custom', path: ['packages'], message: 'Thêm ít nhất 1 gói.' })
        }
        if (price.packages.length > MAX_PACKAGES) {
          ctx.addIssue({
            code: 'custom',
            path: ['packages'],
            message: `Tối đa ${MAX_PACKAGES} gói.`,
          })
        }
        price.packages.forEach((pkg, index) => {
          if (!pkg.name.trim()) {
            ctx.addIssue({
              code: 'custom',
              path: ['packages', index, 'name'],
              message: 'Nhập tên gói.',
            })
          }
          money(pkg.amount, ['packages', index, 'amount'], 'giá gói')
        })
        break
      case 'contact':
        break
    }
  })

export function createServiceFormSchema({ takenSlugs }: { takenSlugs: string[] }) {
  return z.object({
    title: z
      .string()
      .trim()
      .min(1, { message: 'Nhập tên dịch vụ.', abort: true })
      .min(5, 'Tên dịch vụ quá ngắn.')
      .max(120, 'Tên dịch vụ tối đa 120 ký tự.'),
    slug: z
      .string()
      .trim()
      .min(1, { message: 'Nhập đường dẫn.', abort: true })
      .max(80, 'Đường dẫn tối đa 80 ký tự.')
      .regex(
        SLUG_PATTERN,
        'Chỉ dùng chữ thường không dấu, số và dấu gạch ngang. VD: cong-hoa-tuoi.',
      )
      .refine((slug) => !takenSlugs.includes(slug), 'Đường dẫn này đã dùng cho dịch vụ khác.'),
    categoryId: z.string().min(1, 'Chọn danh mục.'),
    shortDescription: z
      .string()
      .trim()
      .min(1, { message: 'Nhập mô tả ngắn.', abort: true })
      .max(200, 'Mô tả ngắn tối đa 200 ký tự.'),
    description: z
      .string()
      .trim()
      .min(1, { message: 'Nhập mô tả đầy đủ.', abort: true })
      .max(5000, 'Mô tả tối đa 5000 ký tự.'),
    /** Các tag cách nhau bằng dấu phẩy */
    tagsText: z.string().max(300, 'Tối đa 300 ký tự.'),
    featured: z.boolean(),
    visible: z.boolean(),
    images: z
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
      .max(MAX_IMAGES, `Tối đa ${MAX_IMAGES} ảnh.`),
    price: priceFormSchema,
  })
}

export type ServiceFormValues = z.infer<ReturnType<typeof createServiceFormSchema>>
export type PriceFormValues = z.infer<typeof priceFormSchema>

export function newPackageId(): string {
  return `pkg-${crypto.randomUUID().slice(0, 8)}`
}

export const EMPTY_PRICE_FORM: PriceFormValues = {
  type: 'fixed',
  amount: '',
  min: '',
  max: '',
  unit: 'event',
  note: '',
  packages: [],
  highlightedId: '',
}

export const EMPTY_SERVICE_FORM: ServiceFormValues = {
  title: '',
  slug: '',
  categoryId: '',
  shortDescription: '',
  description: '',
  tagsText: '',
  featured: false,
  visible: true,
  images: [],
  price: EMPTY_PRICE_FORM,
}

// ---------- Đổi qua lại giữa dữ liệu thật và dữ liệu form ----------

/** Form (đã kiểm tra hợp lệ) → PriceOption để lưu */
export function toPriceOption(price: PriceFormValues): PriceOption {
  const money = (value: string) => parseMoney(value) ?? 0
  switch (price.type) {
    case 'fixed':
    case 'from':
      return { type: price.type, amount: money(price.amount), unit: price.unit }
    case 'range':
      return { type: 'range', min: money(price.min), max: money(price.max), unit: price.unit }
    case 'packages':
      return {
        type: 'packages',
        packages: price.packages.map((pkg) => ({
          id: pkg.pkgId,
          name: pkg.name.trim(),
          amount: money(pkg.amount),
          unit: pkg.unit,
          features: pkg.featuresText
            .split('\n')
            .map((line) => line.trim())
            .filter(Boolean),
          ...(pkg.pkgId === price.highlightedId && { highlighted: true }),
        })),
      }
    case 'contact':
      return price.note ? { type: 'contact', note: price.note } : { type: 'contact' }
  }
}

/** PriceOption đang lưu → dữ liệu form (để sửa) */
export function toPriceForm(price: PriceOption): PriceFormValues {
  const text = (n: number) => n.toLocaleString('vi-VN')
  const base = { ...EMPTY_PRICE_FORM, type: price.type }
  switch (price.type) {
    case 'fixed':
    case 'from':
      return { ...base, amount: text(price.amount), unit: price.unit }
    case 'range':
      return { ...base, min: text(price.min), max: text(price.max), unit: price.unit }
    case 'packages':
      return {
        ...base,
        unit: price.packages[0]?.unit ?? base.unit,
        packages: price.packages.map((pkg) => ({
          pkgId: pkg.id,
          name: pkg.name,
          amount: text(pkg.amount),
          unit: pkg.unit,
          featuresText: pkg.features.join('\n'),
        })),
        highlightedId: price.packages.find((pkg) => pkg.highlighted)?.id ?? '',
      }
    case 'contact':
      return { ...base, note: price.note ?? '' }
  }
}

export function toServiceForm(service: Service): ServiceFormValues {
  return {
    title: service.title,
    slug: service.slug,
    categoryId: service.categoryId,
    shortDescription: service.shortDescription,
    description: service.description,
    tagsText: service.tags.join(', '),
    featured: service.featured,
    visible: service.visible,
    images: service.images.map((image) => ({ url: image.url, alt: image.alt })),
    price: toPriceForm(service.price),
  }
}

export function toServiceInput(values: ServiceFormValues): ServiceInput {
  return {
    title: values.title,
    slug: values.slug,
    categoryId: values.categoryId,
    shortDescription: values.shortDescription,
    description: values.description,
    tags: values.tagsText
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean),
    featured: values.featured,
    visible: values.visible,
    images: values.images,
    price: toPriceOption(values.price),
  }
}
