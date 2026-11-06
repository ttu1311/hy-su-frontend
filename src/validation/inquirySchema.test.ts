import { describe, expect, it } from 'vitest'
import {
  EMPTY_INQUIRY_FORM,
  inquirySchema,
  isDateNotInPast,
  isValidVietnamesePhone,
  normalizePhone,
  todayIsoDate,
} from './inquirySchema'

describe('normalizePhone', () => {
  it('bỏ khoảng trắng, dấu chấm, gạch ngang', () => {
    expect(normalizePhone(' 0912 345.678 ')).toBe('0912345678')
    expect(normalizePhone('091-234-5678')).toBe('0912345678')
  })

  it('đổi +84 và 84 ở đầu thành 0', () => {
    expect(normalizePhone('+84 912 345 678')).toBe('0912345678')
    expect(normalizePhone('84912345678')).toBe('0912345678')
  })
})

describe('isValidVietnamesePhone', () => {
  it.each([
    '0912345678',
    '0912 345 678',
    '0387654321',
    '0567891234',
    '0708123456',
    '0861234567',
    '+84912345678',
    '02438251234',
  ])('hợp lệ: %s', (phone) => expect(isValidVietnamesePhone(phone)).toBe(true))

  it.each([
    ['thiếu số', '091234567'],
    ['thừa số', '09123456789'],
    ['đầu số cũ 01x', '01234567890'],
    ['đầu số không tồn tại 04', '0412345678'],
    ['có chữ', '09123abc78'],
    ['rỗng', ''],
  ])('không hợp lệ (%s): %s', (_reason, phone) => {
    expect(isValidVietnamesePhone(phone)).toBe(false)
  })
})

describe('isDateNotInPast', () => {
  const today = '2026-11-06'

  it('hôm nay và tương lai là hợp lệ', () => {
    expect(isDateNotInPast('2026-11-06', today)).toBe(true)
    expect(isDateNotInPast('2027-01-15', today)).toBe(true)
  })

  it('ngày trong quá khứ không hợp lệ', () => {
    expect(isDateNotInPast('2026-11-05', today)).toBe(false)
    expect(isDateNotInPast('2025-12-31', today)).toBe(false)
  })

  it('chuỗi sai định dạng không hợp lệ', () => {
    expect(isDateNotInPast('06/11/2026', today)).toBe(false)
  })
})

describe('todayIsoDate', () => {
  it('tính theo giờ Việt Nam (UTC+7)', () => {
    // 20:00 giờ UTC ngày 5/11 = 03:00 sáng 6/11 ở Việt Nam
    expect(todayIsoDate(new Date('2026-11-05T20:00:00Z'))).toBe('2026-11-06')
  })
})

describe('inquirySchema', () => {
  const valid = {
    ...EMPTY_INQUIRY_FORM,
    customerName: 'Nguyễn Văn A',
    phone: '0912 345 678',
    consent: true,
  }

  /** Lấy danh sách tên trường bị lỗi */
  const errorFields = (input: unknown) => {
    const result = inquirySchema.safeParse(input)
    return result.success ? [] : result.error.issues.map((issue) => issue.path.join('.'))
  }

  it('form tối thiểu (tên, SĐT, đồng ý) là hợp lệ; ngày cưới, email được để trống', () => {
    expect(errorFields(valid)).toEqual([])
  })

  it('bắt buộc họ tên, SĐT và ô đồng ý', () => {
    expect(errorFields(EMPTY_INQUIRY_FORM)).toEqual(['customerName', 'phone', 'consent'])
  })

  it('báo lỗi tiếng Việt cho SĐT sai và ngày cưới trong quá khứ', () => {
    const result = inquirySchema.safeParse({ ...valid, phone: '12345', weddingDate: '2000-01-01' })
    expect(result.success).toBe(false)
    const messages = result.success ? [] : result.error.issues.map((i) => i.message)
    expect(messages).toContain('Số điện thoại chưa đúng. VD: 0912 345 678.')
    expect(messages).toContain('Ngày cưới không được ở quá khứ.')
  })

  it('email có nhập thì phải đúng định dạng', () => {
    expect(errorFields({ ...valid, email: 'abc@' })).toEqual(['email'])
    expect(errorFields({ ...valid, email: 'ten@gmail.com' })).toEqual([])
  })
})
