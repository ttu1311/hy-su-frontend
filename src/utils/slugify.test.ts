import { describe, expect, it } from 'vitest'
import { parseMoney } from './money'
import { SLUG_PATTERN, slugify } from './slugify'

describe('slugify', () => {
  it.each([
    ['Cổng hoa tươi tông hồng pastel', 'cong-hoa-tuoi-tong-hong-pastel'],
    ['Trang trí bàn thờ gia tiên', 'trang-tri-ban-tho-gia-tien'],
    ['Đội bê tráp nam nữ', 'doi-be-trap-nam-nu'],
    ['MC song ngữ Việt – Anh!!', 'mc-song-ngu-viet-anh'],
    ['  Xe 16–45 chỗ  ', 'xe-16-45-cho'],
    ['Gói "VIP" 100%', 'goi-vip-100'],
  ])('%s → %s', (input, expected) => {
    expect(slugify(input)).toBe(expected)
  })

  it('chuỗi không có chữ/số thì ra rỗng', () => {
    expect(slugify('!!! ––– ???')).toBe('')
  })

  it('cắt ngắn nhưng không để dấu gạch ở cuối', () => {
    const slug = slugify('Dịch vụ cưới hỏi trọn gói rất là dài', 12)
    expect(slug.length).toBeLessThanOrEqual(12)
    expect(slug.endsWith('-')).toBe(false)
  })

  it('kết quả luôn khớp mẫu slug hợp lệ', () => {
    expect(SLUG_PATTERN.test(slugify('Ảnh cưới — Đà Lạt 2026'))).toBe(true)
  })
})

describe('SLUG_PATTERN', () => {
  it('chặn chữ hoa, dấu, khoảng trắng, gạch đôi/đầu/cuối', () => {
    for (const bad of ['Cong-hoa', 'cổng-hoa', 'cong hoa', 'cong--hoa', '-cong', 'cong-']) {
      expect(SLUG_PATTERN.test(bad)).toBe(false)
    }
  })
})

describe('parseMoney', () => {
  it('đọc được nhiều cách gõ', () => {
    expect(parseMoney('3.500.000')).toBe(3500000)
    expect(parseMoney('3 500 000 đ')).toBe(3500000)
    expect(parseMoney('45000')).toBe(45000)
  })

  it('không có chữ số → null', () => {
    expect(parseMoney('')).toBeNull()
    expect(parseMoney('liên hệ')).toBeNull()
  })
})
