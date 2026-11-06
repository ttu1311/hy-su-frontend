/**
 * Đọc/ghi localStorage an toàn – CHỈ lớp api được dùng file này.
 * localStorage có thể ném lỗi (chế độ ẩn danh, bị chặn, đầy bộ nhớ ~5MB),
 * nên mọi thao tác đều bọc try/catch và báo lỗi tiếng Việt dễ hiểu.
 */
import { ApiError } from './mockUtils'

/** Tiền tố + phiên bản: đổi cấu trúc dữ liệu sau này thì tăng v1 → v2 để không đọc nhầm dữ liệu cũ */
const PREFIX = 'hysu.v1.'

export const STORAGE_KEYS = {
  inquiries: `${PREFIX}inquiries`,
} as const

export function readList<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as T[]) : []
  } catch {
    // Dữ liệu hỏng hoặc không đọc được → coi như chưa có gì
    return []
  }
}

export function writeList<T>(key: string, items: T[]): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(items))
  } catch (error) {
    const isQuotaError = error instanceof DOMException && error.name === 'QuotaExceededError'
    throw new ApiError(
      isQuotaError
        ? 'Bộ nhớ trình duyệt đã đầy, không lưu được. Vui lòng gọi hotline để được hỗ trợ.'
        : 'Trình duyệt đang chặn lưu dữ liệu (có thể do chế độ ẩn danh). Vui lòng gọi hotline.',
    )
  }
}
