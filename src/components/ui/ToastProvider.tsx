import clsx from 'clsx'
import { CircleAlert, CircleCheck, Info, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ToastContext, type ToastOptions, type ToastType } from '../../contexts/toastContext'

interface ToastItem extends Required<Pick<ToastOptions, 'title'>> {
  id: number
  type: ToastType
  message?: string
}

const AUTO_DISMISS_MS = 6000

const ICONS = { success: CircleCheck, error: CircleAlert, info: Info }
const COLORS = {
  success: 'border-success/40 [&_svg:first-child]:text-success',
  error: 'border-danger/40 [&_svg:first-child]:text-danger',
  info: 'border-line [&_svg:first-child]:text-primary',
}

/**
 * Bọc quanh toàn app (main.tsx). Giữ danh sách toast và hiện chúng ở góc trên.
 * Vùng hiển thị luôn có sẵn trong trang với aria-live, nên trình đọc màn hình
 * đọc ngay nội dung mỗi khi có toast mới.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const nextId = useRef(1)

  const dismiss = useCallback((id: number) => {
    setToasts((list) => list.filter((t) => t.id !== id))
  }, [])

  const show = useCallback((options: ToastOptions) => {
    const id = nextId.current++
    // Giữ tối đa 3 toast cùng lúc
    setToasts((list) => [...list.slice(-2), { ...options, id, type: options.type ?? 'info' }])
  }, [])

  return (
    <ToastContext value={show}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 top-3 z-50 flex flex-col items-center gap-2 px-4 md:top-6"
      >
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext>
  )
}

function Toast({ toast, onDismiss }: { toast: ToastItem; onDismiss: (id: number) => void }) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), AUTO_DISMISS_MS)
    return () => clearTimeout(timer)
  }, [toast.id, onDismiss])

  const Icon = ICONS[toast.type]
  return (
    <div
      role={toast.type === 'error' ? 'alert' : 'status'}
      className={clsx(
        'pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-2xl border bg-white p-4 shadow-xl',
        COLORS[toast.type],
      )}
    >
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <div className="flex-1">
        <p className="font-semibold">{toast.title}</p>
        {toast.message && <p className="text-muted mt-0.5 text-sm">{toast.message}</p>}
      </div>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        className="text-muted hover:text-ink -m-1 inline-flex size-8 items-center justify-center rounded-full"
        aria-label="Đóng thông báo"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}
