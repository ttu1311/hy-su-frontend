import { describe, expect, it } from 'vitest'
import type { PriceOption } from '../types'
import {
  createServiceFormSchema,
  EMPTY_PRICE_FORM,
  EMPTY_SERVICE_FORM,
  priceFormSchema,
  toPriceForm,
  toPriceOption,
  type PriceFormValues,
} from './serviceSchema'

/** Danh sách (đường dẫn ô → câu lỗi) khi kiểm tra phần giá */
function priceErrors(price: Partial<PriceFormValues>) {
  const result = priceFormSchema.safeParse({ ...EMPTY_PRICE_FORM, ...price })
  return result.success
    ? {}
    : Object.fromEntries(result.error.issues.map((i) => [i.path.join('.'), i.message]))
}

const pkg = (pkgId: string, name: string, amount: string) => ({
  pkgId,
  name,
  amount,
  unit: 'gate' as const,
  featuresText: '',
})

describe('priceFormSchema – chỉ kiểm tra ô của kiểu giá đang chọn', () => {
  it('cố định / từ: bắt buộc giá > 0', () => {
    expect(priceErrors({ type: 'fixed', amount: '' })).toEqual({ amount: 'Nhập giá.' })
    expect(priceErrors({ type: 'from', amount: '0' })).toEqual({ amount: 'Giá phải lớn hơn 0.' })
    expect(priceErrors({ type: 'fixed', amount: '2.500.000' })).toEqual({})
  })

  it('khoảng giá: max phải ≥ min', () => {
    expect(priceErrors({ type: 'range', min: '5.000.000', max: '3.000.000' })).toEqual({
      max: 'Giá cao nhất phải lớn hơn hoặc bằng giá thấp nhất.',
    })
    expect(priceErrors({ type: 'range', min: '3.000.000', max: '3.000.000' })).toEqual({})
    expect(priceErrors({ type: 'range', min: '', max: '1' })).toEqual({
      min: 'Nhập giá thấp nhất.',
    })
  })

  it('theo gói: cần ít nhất 1 gói, mỗi gói có tên và giá > 0', () => {
    expect(priceErrors({ type: 'packages', packages: [] })).toEqual({
      packages: 'Thêm ít nhất 1 gói.',
    })
    expect(priceErrors({ type: 'packages', packages: [pkg('a', '', '0')] })).toEqual({
      'packages.0.name': 'Nhập tên gói.',
      'packages.0.amount': 'Giá phải lớn hơn 0.',
    })
    expect(priceErrors({ type: 'packages', packages: [pkg('a', 'Cơ bản', '4.500.000')] })).toEqual(
      {},
    )
  })

  it('liên hệ: không cần giá; ô của kiểu khác (dù sai) bị bỏ qua', () => {
    expect(priceErrors({ type: 'contact', amount: 'abc', min: '9', max: '1' })).toEqual({})
  })
})

describe('đổi qua lại form ↔ PriceOption', () => {
  const cases: PriceOption[] = [
    { type: 'fixed', amount: 2500000, unit: 'gate' },
    { type: 'from', amount: 45000, unit: 'sqm' },
    { type: 'range', min: 1500000, max: 3000000, unit: 'hour' },
    { type: 'contact', note: 'Tuỳ lộ trình' },
    {
      type: 'packages',
      packages: [
        { id: 'p1', name: 'Cơ bản', amount: 4500000, unit: 'gate', features: ['Khung 2,4m'] },
        {
          id: 'p2',
          name: 'Cao cấp',
          amount: 9500000,
          unit: 'gate',
          features: ['A', 'B'],
          highlighted: true,
        },
      ],
    },
  ]

  it.each(cases.map((c) => [c.type, c]))(
    '%s: chuyển sang form rồi chuyển lại vẫn y nguyên',
    (_type, price) => {
      expect(toPriceOption(toPriceForm(price))).toEqual(price)
    },
  )

  it('gói nổi bật chỉ là gói có id trùng highlightedId', () => {
    const option = toPriceOption({
      ...EMPTY_PRICE_FORM,
      type: 'packages',
      packages: [pkg('a', 'A', '1'), pkg('b', 'B', '2')],
      highlightedId: 'b',
    })
    expect(
      option.type === 'packages' && option.packages.map((p) => p.highlighted ?? false),
    ).toEqual([false, true])
  })
})

describe('createServiceFormSchema', () => {
  const schema = createServiceFormSchema({ takenSlugs: ['cong-hoa-tuoi'] })
  const valid = {
    ...EMPTY_SERVICE_FORM,
    title: 'Cổng hoa lụa trắng',
    slug: 'cong-hoa-lua-trang',
    categoryId: 'cat-flower-gate',
    shortDescription: 'Ngắn gọn',
    description: 'Đầy đủ',
    images: [{ url: 'data:image/webp;base64,AAAA', alt: 'Cổng hoa' }],
    price: { ...EMPTY_PRICE_FORM, amount: '2.500.000' },
  }
  const errorPaths = (input: unknown) => {
    const result = schema.safeParse(input)
    return result.success ? [] : result.error.issues.map((i) => i.path.join('.'))
  }

  it('dữ liệu đầy đủ là hợp lệ', () => {
    expect(errorPaths(valid)).toEqual([])
  })

  it('slug trùng hoặc sai định dạng bị chặn', () => {
    expect(errorPaths({ ...valid, slug: 'cong-hoa-tuoi' })).toEqual(['slug'])
    expect(errorPaths({ ...valid, slug: 'Cổng Hoa' })).toEqual(['slug'])
  })

  it('cần ít nhất 1 ảnh, tối đa 8 ảnh, ảnh phải có mô tả', () => {
    expect(errorPaths({ ...valid, images: [] })).toEqual(['images'])
    const nine = Array.from({ length: 9 }, () => ({ url: 'x', alt: 'a' }))
    expect(errorPaths({ ...valid, images: nine })).toEqual(['images'])
    expect(errorPaths({ ...valid, images: [{ url: 'x', alt: ' ' }] })).toEqual(['images.0.alt'])
  })
})
