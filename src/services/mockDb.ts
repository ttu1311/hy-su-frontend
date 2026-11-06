/**
 * "Cơ sở dữ liệu giả" – mỗi loại dữ liệu quản trị sửa được là một BẢNG:
 * - Chưa sửa lần nào: đọc thẳng dữ liệu mẫu trong src/data.
 * - Quản trị thêm/sửa/ẩn/xoá: ghi CẢ bảng vào localStorage; từ đó mọi lần đọc lấy từ localStorage.
 * Lớp api đọc bảng mỗi lần gọi, nên trang công khai thấy thay đổi ngay ở lần tải sau.
 * Khi có backend, file này biến mất – thay bằng các bảng trong database thật.
 */
import { albums as seedAlbums } from '../data/albums'
import { services as seedServices } from '../data/services'
import type { Album, Service } from '../types'
import { readJson, removeKey, STORAGE_KEYS, writeJson } from './storage'

export interface Table<T> {
  read: () => T[]
  write: (list: T[]) => void
  /** Xoá bản đã sửa → quay về dữ liệu mẫu */
  reset: () => void
  /** true = đã có bản sửa trong localStorage (khác dữ liệu mẫu) */
  isModified: () => boolean
}

/** Tạo một bảng lưu trong localStorage với khoá `key`, dữ liệu mẫu ban đầu là `seed` */
function createTable<T>(key: string, seed: T[]): Table<T> {
  return {
    read: () => {
      const stored = readJson<T[]>(key)
      // structuredClone: trả bản sao để không ai lỡ tay sửa vào dữ liệu mẫu gốc
      return Array.isArray(stored) ? stored : structuredClone(seed)
    },
    write: (list) => writeJson(key, list),
    reset: () => removeKey(key),
    isModified: () => readJson(key) !== null,
  }
}

export const servicesTable = createTable<Service>(STORAGE_KEYS.services, seedServices)
export const albumsTable = createTable<Album>(STORAGE_KEYS.albums, seedAlbums)
