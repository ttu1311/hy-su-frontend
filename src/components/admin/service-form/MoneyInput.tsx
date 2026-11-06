import { useFormContext, type FieldPath } from 'react-hook-form'
import { formatVnd } from '../../../utils/formatPrice'
import { parseMoney } from '../../../utils/money'
import type { ServiceFormValues } from '../../../validation/serviceSchema'
import { Input } from '../../ui/form/controls'
import type { FieldControlProps } from '../../ui/form/FormField'

/**
 * Ô nhập số tiền: gõ tự do ("3500000", "3.500.000"), rời ô thì tự định dạng lại "3.500.000".
 * Dùng ô chữ (inputMode="numeric" để điện thoại hiện bàn phím số) thay vì type="number"
 * vì type="number" không cho hiện dấu chấm phân cách hàng nghìn.
 */
export function MoneyInput({
  name,
  field,
}: {
  name: FieldPath<ServiceFormValues>
  field: FieldControlProps
}) {
  const { register, setValue, watch } = useFormContext<ServiceFormValues>()
  const value = watch(name)
  const amount = typeof value === 'string' ? parseMoney(value) : null

  return (
    <div className="relative">
      <Input
        {...field}
        {...register(name, {
          onBlur: (event: { target: HTMLInputElement }) => {
            const parsed = parseMoney(event.target.value)
            const formatted = parsed?.toLocaleString('vi-VN')
            // shouldValidate: đổi chữ trong ô lúc rời ô khiến react-hook-form bỏ qua lần kiểm tra
            // của chính nó (giá trị đã khác) → yêu cầu kiểm tra lại để lỗi vẫn hiện đúng.
            if (formatted && formatted !== event.target.value) {
              setValue(name, formatted, { shouldValidate: true })
            }
          },
        })}
        inputMode="numeric"
        autoComplete="off"
        placeholder="VD: 3.500.000"
        className="pr-10"
      />
      <span className="text-muted pointer-events-none absolute top-3 right-4" aria-hidden="true">
        đ
      </span>
      {amount !== null && amount > 0 && (
        <span className="text-muted mt-1 block text-xs">= {formatVnd(amount)}</span>
      )}
    </div>
  )
}
