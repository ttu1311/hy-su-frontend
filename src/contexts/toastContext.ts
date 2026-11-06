import { createContext } from 'react'

export type ToastType = 'success' | 'error' | 'info'

export interface ToastOptions {
  type?: ToastType
  title: string
  message?: string
}

/** Hàm hiện thông báo nhỏ ("toast"); ToastProvider cung cấp, useToast() lấy ra dùng */
export const ToastContext = createContext<((options: ToastOptions) => void) | null>(null)
