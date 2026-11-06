import clsx from 'clsx'
import { useFormContext, useWatch } from 'react-hook-form'
import type { PriceOption } from '../../../types'
import {
  priceFormSchema,
  toPriceOption,
  type ServiceFormValues,
} from '../../../validation/serviceSchema'
import { PriceDisplay } from '../../service/PriceDisplay'
import { Input } from '../../ui/form/controls'
import { FormField } from '../../ui/form/FormField'
import { MoneyInput } from './MoneyInput'
import { PackageListEditor } from './PackageListEditor'
import { UnitSelect } from './UnitSelect'

const PRICE_TYPE_OPTIONS: { value: PriceOption['type']; label: string; example: string }[] = [
  { value: 'fixed', label: 'Giá cố định', example: '2.500.000 đ / cổng' },
  { value: 'from', label: 'Giá từ', example: 'Từ 45.000 đ / m²' },
  { value: 'range', label: 'Khoảng giá', example: '1.500.000 – 3.000.000 đ / giờ' },
  { value: 'packages', label: 'Theo gói', example: 'Cơ bản / Tiêu chuẩn / Cao cấp' },
  { value: 'contact', label: 'Liên hệ báo giá', example: 'Không ghi giá' },
]

/**
 * Trình chỉnh giá: chọn 1 trong 5 kiểu, chỉ hiện ô của kiểu đó.
 * Số đã gõ ở kiểu khác vẫn được giữ trong form (ẩn đi chứ không xoá) – đổi lại là thấy ngay.
 */
export function PriceEditor() {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<ServiceFormValues>()
  const price = useWatch({ control, name: 'price' })
  const priceErrors = errors.price

  // Xem trước: chỉ hiện khi phần giá đã hợp lệ (dùng chính schema của form để kiểm tra)
  const parsed = priceFormSchema.safeParse(price)

  return (
    <div className="space-y-5">
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">
          Kiểu giá
          <span className="text-danger ml-0.5" aria-hidden="true">
            *
          </span>
        </legend>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {PRICE_TYPE_OPTIONS.map((option) => (
            <label
              key={option.value}
              className={clsx(
                'flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition-colors',
                price.type === option.value
                  ? 'border-primary bg-blush/40'
                  : 'border-line hover:border-primary/50',
              )}
            >
              <input
                type="radio"
                value={option.value}
                {...register('price.type')}
                className="accent-primary mt-0.5 size-4"
              />
              <span>
                <span className="block font-semibold">{option.label}</span>
                <span className="text-muted block text-xs">{option.example}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {(price.type === 'fixed' || price.type === 'from') && (
        <div className="grid gap-4 sm:grid-cols-[1fr_12rem]">
          <FormField
            label={price.type === 'from' ? 'Giá thấp nhất ("Từ …")' : 'Giá'}
            required
            error={priceErrors?.amount?.message}
          >
            {(f) => <MoneyInput name="price.amount" field={f} />}
          </FormField>
          <FormField label="Đơn vị tính" required>
            {(f) => <UnitSelect name="price.unit" field={f} />}
          </FormField>
        </div>
      )}

      {price.type === 'range' && (
        <div className="grid gap-4 sm:grid-cols-[1fr_1fr_12rem]">
          <FormField label="Giá thấp nhất" required error={priceErrors?.min?.message}>
            {(f) => <MoneyInput name="price.min" field={f} />}
          </FormField>
          <FormField label="Giá cao nhất" required error={priceErrors?.max?.message}>
            {(f) => <MoneyInput name="price.max" field={f} />}
          </FormField>
          <FormField label="Đơn vị tính" required>
            {(f) => <UnitSelect name="price.unit" field={f} />}
          </FormField>
        </div>
      )}

      {price.type === 'packages' && <PackageListEditor />}

      {price.type === 'contact' && (
        <FormField
          label="Ghi chú cho khách"
          hint='VD: "Giá theo lộ trình và thời gian thuê"'
          error={priceErrors?.note?.message}
        >
          {(f) => <Input {...f} {...register('price.note')} maxLength={200} />}
        </FormField>
      )}

      <div className="bg-cream border-line rounded-xl border border-dashed px-4 py-3 text-sm">
        <span className="text-muted mr-2">Khách sẽ thấy:</span>
        {parsed.success ? (
          <PriceDisplay price={toPriceOption(parsed.data)} className="inline-flex" />
        ) : (
          <span className="text-muted italic">điền đủ giá để xem trước</span>
        )}
      </div>
    </div>
  )
}
