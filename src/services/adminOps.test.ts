import { describe, expect, it } from 'vitest'
import type { Album, Inquiry, InquiryStatus, Service } from '../types'
import {
  assertSlugAvailable,
  changeInquiryStatus,
  countInquiriesByStatus,
  removeById,
  setVisibility,
} from './adminOps'

function makeInquiry(id: string, status: InquiryStatus = 'new'): Inquiry {
  return {
    id,
    customerName: `Khách ${id}`,
    phone: '0912345678',
    note: '',
    consent: true,
    status,
    createdAt: '2026-11-01T00:00:00Z',
  }
}

const now = new Date('2026-11-06T10:00:00Z')

describe('changeInquiryStatus', () => {
  const list = [makeInquiry('a'), makeInquiry('b')]

  it('chỉ đổi đúng yêu cầu được chọn và ghi thời điểm cập nhật', () => {
    const next = changeInquiryStatus(list, 'b', 'contacted', now)
    expect(next.map((i) => i.status)).toEqual(['new', 'contacted'])
    expect(next[1]?.updatedAt).toBe('2026-11-06T10:00:00.000Z')
    expect(next[0]?.updatedAt).toBeUndefined()
  })

  it('không sửa danh sách gốc', () => {
    changeInquiryStatus(list, 'a', 'closed', now)
    expect(list.map((i) => i.status)).toEqual(['new', 'new'])
  })

  it('báo lỗi khi không tìm thấy hoặc trạng thái lạ', () => {
    expect(() => changeInquiryStatus(list, 'zzz', 'closed', now)).toThrow('Không tìm thấy')
    expect(() => changeInquiryStatus(list, 'a', 'deleted' as InquiryStatus, now)).toThrow(
      'Trạng thái không hợp lệ',
    )
  })

  it('đổi qua lại giữa các trạng thái được', () => {
    const closed = changeInquiryStatus(list, 'a', 'closed', now)
    expect(changeInquiryStatus(closed, 'a', 'new', now)[0]?.status).toBe('new')
  })
})

describe('countInquiriesByStatus', () => {
  it('đếm đủ 3 trạng thái, kể cả trạng thái không có yêu cầu nào', () => {
    expect(countInquiriesByStatus([makeInquiry('a'), makeInquiry('b', 'closed')])).toEqual({
      new: 1,
      contacted: 0,
      closed: 1,
    })
  })
})

describe('ẩn/hiện, xoá dịch vụ', () => {
  const services = [
    { id: 's1', visible: true, updatedAt: '2026-01-01T00:00:00Z' },
    { id: 's2', visible: true, updatedAt: '2026-01-01T00:00:00Z' },
  ] as Service[]

  it('ẩn một dịch vụ', () => {
    const next = setVisibility(services, 's1', false, { now })
    expect(next.map((s) => s.visible)).toEqual([false, true])
    expect(next[0]?.updatedAt).toBe(now.toISOString())
  })

  it('xoá một dịch vụ', () => {
    expect(removeById(services, 's2').map((s) => s.id)).toEqual(['s1'])
  })

  it('báo lỗi khi id không tồn tại', () => {
    expect(() => setVisibility(services, 'x', false, { label: 'dịch vụ' })).toThrow(
      'Không tìm thấy dịch vụ.',
    )
    expect(() => removeById(services, 'x')).toThrow()
  })
})

describe('assertSlugAvailable', () => {
  const services = [
    { id: 's1', slug: 'cong-hoa' },
    { id: 's2', slug: 'trap-le' },
  ] as Service[]

  it('slug trùng dịch vụ khác → lỗi', () => {
    expect(() => assertSlugAvailable(services, 'trap-le')).toThrow('đã được dùng')
    expect(() => assertSlugAvailable(services, 'trap-le', 's1')).toThrow('đã được dùng')
  })

  it('slug mới, hoặc giữ nguyên slug của chính nó khi sửa → được', () => {
    expect(() => assertSlugAvailable(services, 'xe-cuoi')).not.toThrow()
    expect(() => assertSlugAvailable(services, 'cong-hoa', 's1')).not.toThrow()
  })
})

describe('cùng các hàm đó dùng cho album', () => {
  const albums = [
    { id: 'a1', slug: 'le-an-hoi', visible: true },
    { id: 'a2', slug: 'tiec-cuoi', visible: true },
  ] as Album[]

  it('ẩn album, xoá album, kiểm tra slug album', () => {
    expect(setVisibility(albums, 'a2', false, { now }).map((a) => a.visible)).toEqual([true, false])
    expect(removeById(albums, 'a1', 'album').map((a) => a.id)).toEqual(['a2'])
    expect(() => removeById(albums, 'zz', 'album')).toThrow('Không tìm thấy album.')
    expect(() => assertSlugAvailable(albums, 'tiec-cuoi', 'a1')).toThrow('đã được dùng')
  })
})
