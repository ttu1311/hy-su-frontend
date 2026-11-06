import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { albums as seedAlbums } from '../data/albums'
import { albumsTable, servicesTable } from './mockDb'
import { removeById, setVisibility } from './adminOps'

/** localStorage giả (Vitest chạy trong Node, không có trình duyệt) */
function createFakeStorage() {
  const data = new Map<string, string>()
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
    removeItem: (key: string) => void data.delete(key),
    key: (index: number) => [...data.keys()][index] ?? null,
    get length() {
      return data.size
    },
  }
}

beforeEach(() => {
  vi.stubGlobal('window', { localStorage: createFakeStorage() })
})
afterEach(() => {
  vi.unstubAllGlobals()
})

describe('bảng dữ liệu giả (mockDb)', () => {
  it('chưa sửa gì: đọc dữ liệu mẫu, chưa đánh dấu là đã sửa', () => {
    expect(albumsTable.read()).toHaveLength(seedAlbums.length)
    expect(albumsTable.isModified()).toBe(false)
  })

  it('sửa rồi ghi: lần đọc sau thấy thay đổi (đây là cách trang công khai "thấy ngay")', () => {
    const first = albumsTable.read()[0]!
    albumsTable.write(setVisibility(albumsTable.read(), first.id, false))
    expect(albumsTable.read().find((a) => a.id === first.id)?.visible).toBe(false)
    expect(albumsTable.isModified()).toBe(true)
  })

  it('đọc ra là bản sao – sửa trực tiếp kết quả không làm hỏng dữ liệu mẫu', () => {
    albumsTable.read()[0]!.title = 'Bị sửa nhầm'
    expect(albumsTable.read()[0]?.title).toBe(seedAlbums[0]?.title)
  })

  it('reset: quay về dữ liệu mẫu', () => {
    const first = albumsTable.read()[0]!
    albumsTable.write(removeById(albumsTable.read(), first.id))
    expect(albumsTable.read()).toHaveLength(seedAlbums.length - 1)
    albumsTable.reset()
    expect(albumsTable.read()).toHaveLength(seedAlbums.length)
    expect(albumsTable.isModified()).toBe(false)
  })

  it('bảng dịch vụ và bảng album độc lập với nhau', () => {
    albumsTable.write([])
    expect(servicesTable.isModified()).toBe(false)
    expect(servicesTable.read().length).toBeGreaterThan(0)
  })
})
