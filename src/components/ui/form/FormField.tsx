import clsx from 'clsx'
import { CircleAlert } from 'lucide-react'
import { useId, type ReactNode } from 'react'

/** Các thuộc tính trợ năng FormField trao cho ô nhập bên trong */
export interface FieldControlProps {
  id: string
  'aria-describedby'?: string
  'aria-invalid'?: boolean
  'aria-required'?: boolean
}

interface FormFieldProps {
  label: string
  required?: boolean
  /** Gợi ý nhỏ dưới ô, VD: "Có thể để trống nếu chưa chốt ngày" */
  hint?: string
  /** Câu báo lỗi; có giá trị thì ô chuyển sang trạng thái lỗi */
  error?: string
  className?: string
  /**
   * "Render prop": FormField tạo id, nối label ↔ ô nhập ↔ gợi ý/lỗi, rồi đưa các thuộc tính đó
   * cho ô nhập. Nhờ vậy trình đọc màn hình đọc được: tên ô, bắt buộc hay không, và lỗi.
   */
  children: (control: FieldControlProps) => ReactNode
}

export function FormField({ label, required, hint, error, className, children }: FormFieldProps) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
        {required ? (
          <span className="text-danger ml-0.5" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="text-muted ml-1.5 font-normal">(không bắt buộc)</span>
        )}
      </label>

      {children({
        id,
        'aria-describedby': describedBy,
        'aria-invalid': error ? true : undefined,
        'aria-required': required || undefined,
      })}

      {hint && (
        <p id={hintId} className="text-muted mt-1.5 text-xs">
          {hint}
        </p>
      )}
      <FieldError id={errorId} message={error} />
    </div>
  )
}

/** Dòng báo lỗi màu đỏ dưới ô – dùng chung cho FormField và Checkbox */
export function FieldError({ id, message }: { id?: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className={clsx('text-danger mt-1.5 flex items-start gap-1.5 text-sm')}>
      <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      {message}
    </p>
  )
}
