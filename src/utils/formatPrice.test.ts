import { describe, expect, it } from 'vitest'
import type { PriceOption } from '../types'
import { formatPriceText, formatVnd, getMinPrice } from './formatPrice'

// Intl có thể chèn khoảng trắng đặc biệt; với vi-VN dấu phân cách hàng nghìn là dấu chấm.
describe('formatVnd', () => {
  it('thêm dấu chấm hàng nghìn và ký hiệu đ', () => {
    expect(formatVnd(3500000)).toBe('3.500.000 đ')
    expect(formatVnd(45000)).toBe('45.000 đ')
    expect(formatVnd(0)).toBe('0 đ')
  })
})

describe('formatPriceText – đủ 5 kiểu giá', () => {
  const cases: [string, PriceOption, string][] = [
    ['fixed', { type: 'fixed', amount: 2500000, unit: 'gate' }, '2.500.000 đ / cổng'],
    ['from', { type: 'from', amount: 45000, unit: 'sqm' }, 'Từ 45.000 đ / m²'],
    [
      'range',
      { type: 'range', min: 1500000, max: 3000000, unit: 'hour' },
      '1.500.000 – 3.000.000 đ / giờ',
    ],
    ['contact', { type: 'contact' }, 'Liên hệ báo giá'],
  ]

  it.each(cases)('%s', (_name, price, expected) => {
    expect(formatPriceText(price)).toBe(expected)
  })

  it('packages: lấy gói rẻ nhất, kèm số gói', () => {
    const price: PriceOption = {
      type: 'packages',
      packages: [
        { id: 'a', name: 'Cao cấp', amount: 9500000, unit: 'gate', features: [] },
        { id: 'b', name: 'Cơ bản', amount: 4500000, unit: 'gate', features: [] },
      ],
    }
    expect(formatPriceText(price)).toBe('Từ 4.500.000 đ / cổng · 2 gói')
  })

  it('packages chỉ có 1 gói thì không ghi "Từ"', () => {
    const price: PriceOption = {
      type: 'packages',
      packages: [{ id: 'a', name: 'Duy nhất', amount: 1000000, unit: 'event', features: [] }],
    }
    expect(formatPriceText(price)).toBe('1.000.000 đ / tiệc · 1 gói')
  })

  it('packages rỗng thì coi như liên hệ', () => {
    expect(formatPriceText({ type: 'packages', packages: [] })).toBe('Liên hệ báo giá')
  })
})

describe('getMinPrice', () => {
  it('trả về giá thấp nhất của từng kiểu', () => {
    expect(getMinPrice({ type: 'fixed', amount: 100, unit: 'set' })).toBe(100)
    expect(getMinPrice({ type: 'from', amount: 200, unit: 'set' })).toBe(200)
    expect(getMinPrice({ type: 'range', min: 300, max: 900, unit: 'set' })).toBe(300)
  })

  it('trả về null với "Liên hệ báo giá"', () => {
    expect(getMinPrice({ type: 'contact', note: 'gọi nhé' })).toBeNull()
  })
})
