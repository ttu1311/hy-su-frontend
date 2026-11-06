/**
 * "Cơ sở dữ liệu giả" cho dịch vụ.
 *
 * - Chưa sửa lần nào: đọc thẳng dữ liệu mẫu trong src/data/services.ts.
 * - Quản trị ẩn/hiện/xoá: ghi CẢ bảng vào localStorage; từ đó mọi lần đọc lấy từ localStorage.
 * Lớp api đọc bảng này mỗi lần gọi, nên trang công khai thấy thay đổi ngay ở lần tải sau.
 * Khi có backend, file này biến mất – thay bằng bảng `services` trong database thật.
 */
import { services as seedServices } from '../data/services'
import type { Service } from '../types'
import { readJson, removeKey, STORAGE_KEYS, writeJson } from './storage'

export function readServices(): Service[] {
  const stored = readJson<Service[]>(STORAGE_KEYS.services)
  return Array.isArray(stored) ? stored : structuredClone(seedServices)
}

export function writeServices(list: Service[]): void {
  writeJson(STORAGE_KEYS.services, list)
}

/** Xoá bản đã sửa → quay về dữ liệu mẫu trong src/data */
export function resetServices(): void {
  removeKey(STORAGE_KEYS.services)
}
