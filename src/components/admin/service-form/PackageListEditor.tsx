import clsx from 'clsx'
import { ArrowDown, ArrowUp, Plus, Star, Trash2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { useFieldArray, useFormContext, useWatch } from 'react-hook-form'
import {
  MAX_PACKAGES,
  newPackageId,
  type ServiceFormValues,
} from '../../../validation/serviceSchema'
import { Input, Textarea } from '../../ui/form/controls'
import { FieldError, FormField } from '../../ui/form/FormField'
import { MoneyInput } from './MoneyInput'
import { UnitSelect } from './UnitSelect'

/**
 * Danh sách gói giá có thể thêm / xoá / đổi thứ tự.
 *
 * useFieldArray quản lý MẢNG trong form: append (thêm), remove (xoá), move (đổi chỗ).
 * Mỗi phần tử có `field.id` do react-hook-form tạo – dùng làm `key` để React không nhầm
 * ô nhập của gói này với gói kia khi xoá/đổi chỗ (dùng index làm key sẽ bị lẫn dữ liệu).
 */
export function PackageListEditor() {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<ServiceFormValues>()
  const { fields, append, remove, move } = useFieldArray({ control, name: 'price.packages' })
  const highlightedId = useWatch({ control, name: 'price.highlightedId' })
  const defaultUnit = useWatch({ control, name: 'price.unit' })

  const packageErrors = errors.price?.packages
  // Lỗi của cả danh sách (VD "Thêm ít nhất 1 gói") nằm ở .root khi danh sách đã có phần tử
  const listError = packageErrors?.root?.message ?? packageErrors?.message

  return (
    <div
      className="space-y-4"
      data-invalid-group={listError ? 'true' : undefined}
      tabIndex={listError ? -1 : undefined}
    >
      {fields.length === 0 && (
        <p className="text-muted border-line rounded-xl border border-dashed p-4 text-sm">
          Chưa có gói nào. Bấm “Thêm gói” để bắt đầu.
        </p>
      )}

      <ol className="space-y-4">
        {fields.map((field, index) => {
          const pkgId = field.pkgId
          const isHighlighted = pkgId === highlightedId
          const itemErrors = packageErrors?.[index]
          return (
            <li
              key={field.id}
              className={clsx(
                'rounded-2xl border p-4',
                isHighlighted ? 'border-primary bg-blush/30' : 'border-line bg-cream/50',
              )}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold">Gói {index + 1}</p>
                <div className="flex flex-wrap gap-1.5">
                  <IconButton
                    label={`Đưa gói ${index + 1} lên trên`}
                    disabled={index === 0}
                    onClick={() => move(index, index - 1)}
                  >
                    <ArrowUp className="size-4" aria-hidden="true" />
                  </IconButton>
                  <IconButton
                    label={`Đưa gói ${index + 1} xuống dưới`}
                    disabled={index === fields.length - 1}
                    onClick={() => move(index, index + 1)}
                  >
                    <ArrowDown className="size-4" aria-hidden="true" />
                  </IconButton>
                  <IconButton label={`Xoá gói ${index + 1}`} danger onClick={() => remove(index)}>
                    <Trash2 className="size-4" aria-hidden="true" />
                  </IconButton>
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <FormField label="Tên gói" required error={itemErrors?.name?.message}>
                  {(f) => (
                    <Input
                      {...f}
                      {...register(`price.packages.${index}.name`)}
                      placeholder="VD: Tiêu chuẩn"
                    />
                  )}
                </FormField>
                <div className="grid gap-3 sm:grid-cols-[1fr_9rem]">
                  <FormField label="Giá gói" required error={itemErrors?.amount?.message}>
                    {(f) => <MoneyInput name={`price.packages.${index}.amount`} field={f} />}
                  </FormField>
                  <FormField label="Đơn vị" required>
                    {(f) => <UnitSelect name={`price.packages.${index}.unit`} field={f} />}
                  </FormField>
                </div>
              </div>

              <FormField
                label="Hạng mục trong gói"
                hint="Mỗi dòng một hạng mục, VD: Khung 2,8m"
                error={itemErrors?.featuresText?.message}
                className="mt-4"
              >
                {(f) => (
                  <Textarea {...f} {...register(`price.packages.${index}.featuresText`)} rows={3} />
                )}
              </FormField>

              {/* Mọi gói dùng CHUNG một nhóm radio (name="price.highlightedId") → chỉ chọn được 1 */}
              <label className="mt-3 inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm">
                <input
                  type="radio"
                  value={pkgId}
                  {...register('price.highlightedId')}
                  className="accent-primary size-4"
                />
                <Star
                  className={clsx('size-4', isHighlighted ? 'fill-gold text-gold' : 'text-muted')}
                  aria-hidden="true"
                />
                Gói nổi bật (“Được chọn nhiều nhất”)
              </label>
            </li>
          )
        })}
      </ol>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() =>
            append({
              pkgId: newPackageId(),
              name: '',
              amount: '',
              unit: defaultUnit,
              featuresText: '',
            })
          }
          disabled={fields.length >= MAX_PACKAGES}
          className="border-primary text-primary hover:bg-blush inline-flex min-h-11 items-center gap-2 rounded-full border px-5 font-semibold disabled:opacity-50"
        >
          <Plus className="size-4" aria-hidden="true" />
          Thêm gói
        </button>
        {highlightedId && fields.length > 0 && (
          <label className="text-muted inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm">
            <input
              type="radio"
              value=""
              {...register('price.highlightedId')}
              className="accent-primary size-4"
            />
            Bỏ chọn gói nổi bật
          </label>
        )}
        <span className="text-muted text-xs">
          {fields.length}/{MAX_PACKAGES} gói
        </span>
      </div>
      <FieldError message={listError} />
    </div>
  )
}

function IconButton({
  label,
  disabled,
  danger,
  onClick,
  children,
}: {
  label: string
  disabled?: boolean
  danger?: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={clsx(
        'inline-flex size-10 items-center justify-center rounded-full border bg-white disabled:opacity-40',
        danger
          ? 'border-danger/40 text-danger hover:bg-danger/5'
          : 'border-line hover:border-primary',
      )}
    >
      {children}
    </button>
  )
}
