import { describe, expect, it } from 'vitest'
import { buildSrcSet } from './responsiveImage'

describe('buildSrcSet', () => {
  it('ảnh picsum: tạo các cỡ nhỏ hơn, giữ đúng tỉ lệ, dùng WebP', () => {
    expect(buildSrcSet('https://picsum.photos/seed/hysu-a/1200/900')).toBe(
      'https://picsum.photos/seed/hysu-a/400/300.webp 400w, ' +
        'https://picsum.photos/seed/hysu-a/600/450.webp 600w, ' +
        'https://picsum.photos/seed/hysu-a/700/525.webp 700w, ' +
        'https://picsum.photos/seed/hysu-a/800/600.webp 800w, ' +
        'https://picsum.photos/seed/hysu-a/1200/900.webp 1200w',
    )
  })

  it('không tạo cỡ lớn hơn ảnh gốc', () => {
    expect(buildSrcSet('https://picsum.photos/seed/x/900/1200', [480, 720, 900, 1200])).toBe(
      'https://picsum.photos/seed/x/480/640.webp 480w, ' +
        'https://picsum.photos/seed/x/720/960.webp 720w, ' +
        'https://picsum.photos/seed/x/900/1200.webp 900w',
    )
  })

  it('ảnh khác (data URL do quản trị tải lên, ảnh trong public/) → không có srcset', () => {
    expect(buildSrcSet('data:image/webp;base64,AAAA')).toBeUndefined()
    expect(buildSrcSet('/images/hero.jpg')).toBeUndefined()
  })
})
