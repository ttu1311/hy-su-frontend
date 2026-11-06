import { TriangleAlert } from 'lucide-react'
import { useEffect, useId, useRef, type ReactNode } from 'react'

interface ConfirmDialogProps {
  open: boolean
  title: string
  children: ReactNode
  confirmLabel: string
  /** 'danger': nút xác nhận màu đỏ (xoá…) */
  tone?: 'danger' | 'default'
  busy?: boolean
  onConfirm: () => void
  onCancel: () => void
}

/**
 * Hộp xác nhận trước thao tác khó hoàn tác (xoá…). Dùng <dialog> như Lightbox/Drawer:
 * Esc = huỷ, focus nằm trong hộp, đóng xong focus quay về nút đã mở.
 * Focus mặc định đặt vào nút "Huỷ" – lỡ bấm Enter cũng không xoá nhầm.
 */
export function ConfirmDialog({
  open,
  title,
  children,
  confirmLabel,
  tone = 'default',
  busy = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      role="alertdialog"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onCancel}
      className="bg-cream text-ink backdrop:bg-ink/50 m-auto w-[min(92vw,28rem)] rounded-2xl p-0 shadow-2xl"
    >
      {open && (
        <div className="p-6">
          <div className="flex items-start gap-3">
            {tone === 'danger' && (
              <span className="bg-danger/10 text-danger inline-flex size-10 shrink-0 items-center justify-center rounded-full">
                <TriangleAlert className="size-5" aria-hidden="true" />
              </span>
            )}
            <div>
              <h2 id={titleId} className="font-sans text-lg font-semibold">
                {title}
              </h2>
              <div id={descriptionId} className="text-muted mt-1 text-sm leading-relaxed">
                {children}
              </div>
            </div>
          </div>
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onCancel}
              autoFocus
              disabled={busy}
              className="border-line hover:bg-blush/60 min-h-11 rounded-full border bg-white px-5 font-semibold"
            >
              Huỷ
            </button>
            <button
              type="button"
              onClick={onConfirm}
              disabled={busy}
              className={
                tone === 'danger'
                  ? 'bg-danger min-h-11 rounded-full px-5 font-semibold text-white hover:opacity-90 disabled:opacity-60'
                  : 'bg-primary hover:bg-primary-dark min-h-11 rounded-full px-5 font-semibold text-white disabled:opacity-60'
              }
            >
              {busy ? 'Đang xử lý…' : confirmLabel}
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}
