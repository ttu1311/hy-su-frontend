import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'

/** Link "← Quay lại danh sách" ở đầu các trang chi tiết/form trong khu quản trị */
export function AdminBackLink({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="text-muted hover:text-primary mb-4 inline-flex min-h-10 items-center gap-1.5 text-sm"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      {label}
    </Link>
  )
}
