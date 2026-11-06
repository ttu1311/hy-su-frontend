import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'

export interface BreadcrumbItem {
  label: string
  /** Mục cuối (trang hiện tại) không có link */
  to?: string
}

/** Đường dẫn "Trang chủ › Dịch vụ › Cổng hoa cưới" */
export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Đường dẫn" className="text-muted text-sm">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, index) => (
          // Mũi tên nằm TRONG <li> vì <ol> chỉ được chứa trực tiếp các thẻ <li>
          <li key={item.label} className="flex items-center gap-1">
            {index > 0 && <ChevronRight className="size-4 shrink-0" aria-hidden="true" />}
            {item.to ? (
              <Link to={item.to} className="hover:text-primary hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink font-medium">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
