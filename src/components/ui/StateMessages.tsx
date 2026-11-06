import clsx from 'clsx'
import { CircleAlert, RefreshCw, SearchX } from 'lucide-react'
import type { ReactNode } from 'react'

interface StateMessageProps {
  title: string
  description?: string
  action?: ReactNode
  className?: string
}

/** Khi không có dữ liệu để hiện (ví dụ: lọc không ra kết quả nào) */
export function EmptyState({ title, description, action, className }: StateMessageProps) {
  return (
    <div
      className={clsx(
        'border-line bg-cream rounded-2xl border border-dashed px-6 py-10 text-center',
        className,
      )}
    >
      <SearchX className="text-gold mx-auto size-10" aria-hidden="true" />
      <p className="mt-3 text-lg font-semibold">{title}</p>
      {description && <p className="text-muted mt-1 text-sm">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

/** Khi tải dữ liệu lỗi – có nút "Thử lại" */
export function ErrorState({
  title = 'Đã có lỗi xảy ra',
  description,
  onRetry,
  className,
}: Omit<StateMessageProps, 'action' | 'title'> & { title?: string; onRetry?: () => void }) {
  return (
    <div
      role="alert"
      className={clsx(
        'border-danger/30 rounded-2xl border bg-white/60 px-6 py-10 text-center',
        className,
      )}
    >
      <CircleAlert className="text-danger mx-auto size-10" aria-hidden="true" />
      <p className="mt-3 text-lg font-semibold">{title}</p>
      {description && <p className="text-muted mt-1 text-sm">{description}</p>}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="border-primary text-primary hover:bg-blush mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border px-5 font-semibold"
        >
          <RefreshCw className="size-4" aria-hidden="true" />
          Thử lại
        </button>
      )}
    </div>
  )
}
