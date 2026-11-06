import clsx from 'clsx'
import { ChevronDown } from 'lucide-react'
import type { ComponentProps } from 'react'

/*
 * Ô nhập dùng chung: Input, Select, Textarea – cùng một kiểu viền, bo góc, viền đỏ khi lỗi.
 * React 19 cho truyền `ref` như prop thường, nên `{...register('ten')}` của react-hook-form
 * gắn thẳng vào được, không cần forwardRef.
 * Trạng thái lỗi đọc từ thuộc tính aria-invalid (FormField đã đặt) → class `aria-invalid:`.
 */
const BASE =
  'border-line focus:border-primary focus:ring-primary focus:ring-1 aria-invalid:border-danger aria-invalid:bg-danger/5 w-full rounded-xl border bg-white px-4 text-base outline-none transition-colors placeholder:text-muted disabled:opacity-60'

export function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input {...props} className={clsx(BASE, 'min-h-12', className)} />
}

export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return <textarea {...props} className={clsx(BASE, 'min-h-28 py-3', className)} />
}

export function Select({ className, children, ...props }: ComponentProps<'select'>) {
  return (
    <div className="relative">
      <select
        {...props}
        className={clsx(BASE, 'min-h-12 cursor-pointer appearance-none pr-10', className)}
      >
        {children}
      </select>
      <ChevronDown
        className="text-muted pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2"
        aria-hidden="true"
      />
    </div>
  )
}
