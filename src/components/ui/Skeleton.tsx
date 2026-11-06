import clsx from 'clsx'
import type { ReactNode } from 'react'

/** Khối xám nhấp nháy, giữ chỗ trong lúc tải dữ liệu để trang không bị nhảy */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={clsx('bg-line/70 animate-pulse rounded-lg motion-reduce:animate-none', className)}
    />
  )
}

/** Vùng đang tải: báo cho trình đọc màn hình biết, phần tử con là các khối Skeleton */
export function LoadingRegion({
  label = 'Đang tải…',
  className,
  children,
}: {
  label?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div role="status" aria-busy="true" className={className}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  )
}
