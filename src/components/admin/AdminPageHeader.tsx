import { Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

/** Tiêu đề trang trong khu quản trị: h1 + mô tả ngắn + chỗ đặt nút bên phải */
export function AdminPageHeader({
  title,
  description,
  actions,
}: {
  title: string
  description?: string
  actions?: ReactNode
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">{title}</h1>
        {description && <p className="text-muted mt-1 text-sm">{description}</p>}
      </div>
      {actions}
    </div>
  )
}

/** Nút "+ Thêm …" ở góc tiêu đề trang danh sách */
export function AddButton({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="bg-primary hover:bg-primary-dark inline-flex min-h-11 items-center gap-2 rounded-full px-5 font-semibold text-white"
    >
      <Plus className="size-4" aria-hidden="true" />
      {label}
    </Link>
  )
}
