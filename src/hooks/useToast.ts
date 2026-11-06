import { useContext } from 'react'
import { ToastContext } from '../contexts/toastContext'

/**
 * Lấy hàm hiện toast. VD:
 *   const toast = useToast()
 *   toast({ type: 'success', title: 'Đã gửi yêu cầu' })
 */
export function useToast() {
  const toast = useContext(ToastContext)
  if (!toast) throw new Error('useToast phải được dùng bên trong <ToastProvider>')
  return toast
}
