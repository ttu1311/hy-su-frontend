import type { ReactNode } from 'react'
import { Breadcrumb, type BreadcrumbItem } from './Breadcrumb'

interface PageHeaderProps {
  breadcrumb: BreadcrumbItem[]
  title: string
  description?: ReactNode
  /** Nội dung thêm dưới mô tả (ví dụ: lối tắt tới các danh mục) */
  children?: ReactNode
}

/** Dải đầu trang dùng chung: breadcrumb + tiêu đề h1 + mô tả, nền hồng phấn */
export function PageHeader({ breadcrumb, title, description, children }: PageHeaderProps) {
  return (
    <div className="bg-blush/40 border-line border-b">
      <div className="container-page py-8 md:py-10">
        <Breadcrumb items={breadcrumb} />
        <h1 className="mt-3 text-3xl font-bold md:text-4xl">{title}</h1>
        {description && (
          <div className="text-muted mt-2 max-w-2xl leading-relaxed">{description}</div>
        )}
        {children}
      </div>
    </div>
  )
}
