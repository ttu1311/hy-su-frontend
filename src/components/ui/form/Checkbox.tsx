import { useId, type ComponentProps, type ReactNode } from 'react'
import { FieldError } from './FormField'

type CheckboxProps = Omit<ComponentProps<'input'>, 'type' | 'children'> & {
  children: ReactNode
  error?: string
}

/** Ô tick kèm nhãn bên cạnh (bấm vào chữ cũng tick được) và dòng lỗi bên dưới */
export function Checkbox({ children, error, ...props }: CheckboxProps) {
  const id = useId()
  const errorId = error ? `${id}-error` : undefined

  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
        <input
          {...props}
          id={id}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          className="accent-primary mt-0.5 size-5 shrink-0 cursor-pointer"
        />
        <span>{children}</span>
      </label>
      <FieldError id={errorId} message={error} />
    </div>
  )
}
