import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { AuthContext } from '../../contexts/authContext'
import { adminApi } from '../../services/api'
import { readSession } from '../../services/auth'
import type { AdminSession } from '../../types'

/**
 * Giữ trạng thái đăng nhập quản trị cho cả app (GIẢ LẬP – xem src/services/auth.ts).
 * Đọc phiên từ localStorage NGAY lúc khởi tạo (không chờ effect), nên F5 ở trang quản trị
 * không bị chuyển nhầm sang trang đăng nhập.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AdminSession | null>(readSession)

  // Đăng nhập/đăng xuất ở tab khác → tab này cập nhật theo (sự kiện `storage` của trình duyệt)
  useEffect(() => {
    const sync = () => setSession(readSession())
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    setSession(await adminApi.login(email, password))
  }, [])

  const logout = useCallback(() => {
    adminApi.logout()
    setSession(null)
  }, [])

  const value = useMemo(() => ({ session, login, logout }), [session, login, logout])
  return <AuthContext value={value}>{children}</AuthContext>
}
