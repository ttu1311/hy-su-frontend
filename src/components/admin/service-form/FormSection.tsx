import type { ReactNode } from 'react'

/** Một khối trong form quản trị: khung trắng + tiêu đề + mô tả ngắn */
export function FormSection({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <section className="border-line rounded-2xl border bg-white p-5 md:p-6">
      <h2 className="font-sans text-lg font-semibold">{title}</h2>
      {description && <p className="text-muted mt-1 text-sm">{description}</p>}
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  )
}
