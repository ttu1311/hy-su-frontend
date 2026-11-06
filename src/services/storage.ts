/**
 * Đọc/ghi localStorage an toàn – CHỈ lớp services/ được dùng file này.
 * localStorage có thể ném lỗi (chế độ ẩn danh, bị chặn, đầy bộ nhớ ~5MB),
 * nên mọi thao tác đều bọc try/catch và báo lỗi tiếng Việt dễ hiểu.
 */
import { ApiError } from './mockUtils'

/** Tiền tố + phiên bản: đổi cấu trúc dữ liệu sau này thì tăng v1 → v2 để không đọc nhầm dữ liệu cũ */
const PREFIX = 'hysu.v1.'

export const STORAGE_KEYS = {
  inquiries: `${PREFIX}inquiries`,
  /** Bảng dịch vụ sau khi quản trị sửa (chưa sửa lần nào thì không có khoá này) */
  services: `${PREFIX}services`,
  albums: `${PREFIX}albums`,
  adminSession: `${PREFIX}adminSession`,
} as const

/** Đọc một giá trị JSON; không có hoặc hỏng → null */
export function readJson<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

export function writeJson(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    const isQuotaError = error instanceof DOMException && error.name === 'QuotaExceededError'
    throw isQuotaError
      ? new ApiError(
          'Bộ nhớ trình duyệt đã đầy, không lưu được. Vui lòng gọi hotline để được hỗ trợ.',
          'QUOTA_EXCEEDED',
        )
      : new ApiError(
          'Trình duyệt đang chặn lưu dữ liệu (có thể do chế độ ẩn danh). Vui lòng gọi hotline.',
          'STORAGE_BLOCKED',
        )
  }
}

export function removeKey(key: string): void {
  try {
    window.localStorage.removeItem(key)
  } catch {
    // Không xoá được cũng không sao – lần đọc sau vẫn kiểm tra hạn/định dạng
  }
}

/**
 * Mức tham khảo: đa số trình duyệt cho localStorage khoảng 5 triệu ký tự mỗi trang web
 * (mỗi trình duyệt một khác – có nơi cho nhiều hơn). Chỉ dùng để hiển thị, không phải giới hạn thật.
 */
export const STORAGE_QUOTA_CHARS = 5 * 1024 * 1024

/**
 * Ước lượng dung lượng localStorage trang web đang dùng (tính theo số ký tự của khoá + giá trị).
 * Ảnh lưu dạng base64 toàn ký tự ASCII nên 1 ký tự ≈ 1 byte.
 */
export function measureStorageUsage(): number {
  try {
    let total = 0
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i) ?? ''
      total += key.length + (window.localStorage.getItem(key)?.length ?? 0)
    }
    return total
  } catch {
    return 0
  }
}

export function readList<T>(key: string): T[] {
  const value = readJson<unknown>(key)
  return Array.isArray(value) ? (value as T[]) : []
}

export function writeList<T>(key: string, items: T[]): void {
  writeJson(key, items)
}
