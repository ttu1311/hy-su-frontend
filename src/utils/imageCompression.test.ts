import { describe, expect, it } from 'vitest'
import { estimateDataUrlBytes, fitWithin, formatBytes } from './imageCompression'

describe('fitWithin – tính kích thước sau khi nén', () => {
  it('ảnh ngang lớn: cạnh dài về 1200, giữ tỉ lệ', () => {
    expect(fitWithin(4000, 3000, 1200)).toEqual({ width: 1200, height: 900 })
  })

  it('ảnh dọc lớn: cạnh dài (chiều cao) về 1200', () => {
    expect(fitWithin(3024, 4032, 1200)).toEqual({ width: 900, height: 1200 })
  })

  it('ảnh vuông', () => {
    expect(fitWithin(2000, 2000, 1200)).toEqual({ width: 1200, height: 1200 })
  })

  it('ảnh đã nhỏ hơn giới hạn thì giữ nguyên, không phóng to', () => {
    expect(fitWithin(800, 600, 1200)).toEqual({ width: 800, height: 600 })
  })

  it('làm tròn và không bao giờ về 0px', () => {
    expect(fitWithin(5000, 3, 1200)).toEqual({ width: 1200, height: 1 })
  })

  it('kích thước không hợp lệ thì báo lỗi', () => {
    expect(() => fitWithin(0, 100)).toThrow()
  })
})

describe('estimateDataUrlBytes', () => {
  it('base64 4 ký tự = 3 byte, trừ ký tự đệm "="', () => {
    expect(estimateDataUrlBytes('data:image/webp;base64,AAAA')).toBe(3)
    expect(estimateDataUrlBytes('data:image/webp;base64,AAA=')).toBe(2)
    expect(estimateDataUrlBytes('data:image/webp;base64,AA==')).toBe(1)
  })

  it('không phải data URL (ảnh trên mạng) → 0', () => {
    expect(estimateDataUrlBytes('https://picsum.photos/1200/900')).toBe(0)
  })
})

describe('formatBytes', () => {
  it('KB và MB kiểu Việt Nam', () => {
    expect(formatBytes(150 * 1024)).toBe('150 KB')
    expect(formatBytes(2.5 * 1024 * 1024)).toBe('2,5 MB')
  })
})
