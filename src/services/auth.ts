/**
 * Xác thực quản trị GIẢ LẬP (chưa có backend) – KHÔNG AN TOÀN, chỉ để demo:
 *  - Mật khẩu so sánh ngay trong trình duyệt (xem src/data/adminAccount.ts).
 *  - "Phiên đăng nhập" chỉ là một đoạn JSON trong localStorage – ai cũng tự tạo được bằng DevTools.
 * Khi có backend: server kiểm tra mật khẩu, trả về cookie phiên (HttpOnly) và kiểm tra lại
 * phiên đó ở MỌI API quản trị. Phía frontend chỉ còn dùng phiên để quyết định hiện trang nào.
 */
import type { AdminSession } from '../types'
import { readJson, removeKey, STORAGE_KEYS, writeJson } from './storage'

/** Phiên đăng nhập hết hạn sau 7 ngày */
export const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000

interface Credentials {
  email: string
  password: string
}

/** Email không phân biệt hoa/thường và bỏ khoảng trắng thừa; mật khẩu phải khớp tuyệt đối */
export function verifyCredentials(input: Credentials, account: Credentials): boolean {
  const email = input.email.trim().toLowerCase()
  return (
    email !== '' && email === account.email.toLowerCase() && input.password === account.password
  )
}

export function createSession(
  account: { email: string; name: string },
  now: Date = new Date(),
): AdminSession {
  return {
    email: account.email,
    name: account.name,
    loggedInAt: now.toISOString(),
    expiresAt: new Date(now.getTime() + SESSION_DURATION_MS).toISOString(),
  }
}

/** Phiên có đủ thông tin và chưa hết hạn */
export function isSessionValid(session: unknown, now: Date = new Date()): session is AdminSession {
  if (!session || typeof session !== 'object') return false
  const { email, expiresAt } = session as Partial<AdminSession>
  return (
    typeof email === 'string' &&
    typeof expiresAt === 'string' &&
    Date.parse(expiresAt) > now.getTime()
  )
}

/** Đọc phiên đã lưu (đồng bộ – để F5 không bị đá ra trang đăng nhập trong tích tắc) */
export function readSession(): AdminSession | null {
  const session = readJson<unknown>(STORAGE_KEYS.adminSession)
  if (isSessionValid(session)) return session
  if (session) removeKey(STORAGE_KEYS.adminSession) // phiên hết hạn/hỏng → dọn đi
  return null
}

export function saveSession(session: AdminSession): void {
  writeJson(STORAGE_KEYS.adminSession, session)
}

export function clearSession(): void {
  removeKey(STORAGE_KEYS.adminSession)
}
