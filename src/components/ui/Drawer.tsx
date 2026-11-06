import { X } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'

interface DrawerProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  /** Phần cố định dưới đáy (ví dụ nút "Xem 12 kết quả") */
  footer?: ReactNode
}

/**
 * Ngăn kéo trượt từ phải, dùng thẻ <dialog> có sẵn của trình duyệt:
 * tự giữ focus bên trong, Esc để đóng, bấm vùng tối bên ngoài cũng đóng.
 */
export function Drawer({ open, onClose, title, children, footer }: DrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  // Đồng bộ state `open` của React với trạng thái mở/đóng của <dialog>
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="drawer-right bg-cream text-ink backdrop:bg-ink/50 fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[88vw] max-w-sm p-0 shadow-2xl"
    >
      <div className="flex h-full flex-col">
        <div className="border-line flex items-center justify-between border-b px-4 py-3">
          <h2 className="font-sans text-lg font-semibold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="hover:bg-blush inline-flex size-11 items-center justify-center rounded-full"
            aria-label="Đóng"
          >
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-5">{children}</div>
        {footer && <div className="border-line border-t p-4">{footer}</div>}
      </div>
    </dialog>
  )
}
