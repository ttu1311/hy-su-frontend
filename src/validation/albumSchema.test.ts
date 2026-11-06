import { describe, expect, it } from 'vitest'
import type { Album } from '../types'
import {
  createAlbumFormSchema,
  EMPTY_ALBUM_FORM,
  isMonthNotInFuture,
  toAlbumForm,
  toAlbumInput,
} from './albumSchema'

describe('isMonthNotInFuture', () => {
  const today = '2026-11-06'

  it('tháng này và quá khứ là hợp lệ', () => {
    expect(isMonthNotInFuture('2026-11', today)).toBe(true)
    expect(isMonthNotInFuture('2025-12', today)).toBe(true)
  })

  it('tháng sau là không hợp lệ', () => {
    expect(isMonthNotInFuture('2026-12', today)).toBe(false)
    expect(isMonthNotInFuture('2027-01', today)).toBe(false)
  })

  it('sai định dạng là không hợp lệ', () => {
    expect(isMonthNotInFuture('2026-13', today)).toBe(false)
    expect(isMonthNotInFuture('11/2026', today)).toBe(false)
  })
})

describe('createAlbumFormSchema', () => {
  const schema = createAlbumFormSchema({ takenSlugs: ['le-an-hoi-tong-do'] })
  const valid = {
    ...EMPTY_ALBUM_FORM,
    title: 'Tiệc cưới sân vườn',
    slug: 'tiec-cuoi-san-vuon',
    images: [{ url: 'data:image/webp;base64,AAAA', alt: 'Bàn tiệc' }],
  }
  const errors = (input: unknown) => {
    const result = schema.safeParse(input)
    return result.success
      ? {}
      : Object.fromEntries(result.error.issues.map((i) => [i.path.join('.'), i.message]))
  }

  it('chỉ cần tên, slug, ít nhất 1 ảnh – danh mục, địa điểm, tháng, mô tả không bắt buộc', () => {
    expect(errors(valid)).toEqual({})
  })

  it('dùng chung quy tắc với dịch vụ: slug trùng, thiếu ảnh, ảnh thiếu mô tả', () => {
    expect(Object.keys(errors({ ...valid, slug: 'le-an-hoi-tong-do' }))).toEqual(['slug'])
    expect(errors({ ...valid, images: [] })).toEqual({ images: 'Thêm ít nhất 1 ảnh.' })
    expect(Object.keys(errors({ ...valid, images: [{ url: 'x', alt: '' }] }))).toEqual([
      'images.0.alt',
    ])
  })

  it('tháng diễn ra: sai định dạng hoặc ở tương lai bị chặn', () => {
    expect(errors({ ...valid, eventMonth: '2026-13' })).toEqual({
      eventMonth: 'Chọn tháng/năm hợp lệ.',
    })
    expect(errors({ ...valid, eventMonth: '2999-01' })).toEqual({
      eventMonth: 'Album là sự kiện đã diễn ra – không chọn tháng trong tương lai.',
    })
    expect(errors({ ...valid, eventMonth: '2025-06' })).toEqual({})
  })
})

describe('đổi qua lại album ↔ form', () => {
  const album: Album = {
    id: 'alb-1',
    slug: 'le-an-hoi',
    title: 'Lễ ăn hỏi',
    categoryId: 'cat-altar',
    coverImage: 'a.jpg',
    images: [
      { url: 'a.jpg', alt: 'Ảnh A' },
      { url: 'b.jpg', alt: 'Ảnh B' },
    ],
    location: 'Cầu Giấy, Hà Nội',
    eventDate: '2026-10-11', // dữ liệu mẫu cũ có cả ngày
    visible: true,
    createdAt: '2026-10-13T08:00:00Z',
  }

  it('ngày đầy đủ được rút về tháng cho ô <input type="month">', () => {
    expect(toAlbumForm(album).eventMonth).toBe('2026-10')
  })

  it('ô để trống thì bỏ hẳn khỏi dữ liệu lưu', () => {
    const input = toAlbumInput({
      ...toAlbumForm(album),
      categoryId: '',
      location: '',
      description: '',
    })
    expect(input.categoryId).toBeUndefined()
    expect(input.location).toBeUndefined()
    expect(input.description).toBeUndefined()
    expect(input.eventDate).toBe('2026-10')
    expect(input.images).toHaveLength(2)
  })
})
