import { useContext } from 'react'
import { AuthContext } from '../contexts/authContext'

/** const { session, login, logout } = useAuth() */
export function useAuth() {
  const auth = useContext(AuthContext)
  if (!auth) throw new Error('useAuth phải được dùng bên trong <AuthProvider>')
  return auth
}
