import { createContext } from 'react'
import type { AdminSession } from '../types'

export interface AuthContextValue {
  /** null = chưa đăng nhập */
  session: AdminSession | null
  /** Ném lỗi (tiếng Việt) nếu sai email/mật khẩu */
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
