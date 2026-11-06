import { useFormContext } from 'react-hook-form'
import type { Category } from '../../../types'
import { Select } from '../../ui/form/controls'
import { FormField } from '../../ui/form/FormField'

/**
 * Ô chọn danh mục DÙNG CHUNG: dịch vụ bắt buộc chọn, album thì không bắt buộc.
 * Form dùng nó cần có ô `categoryId` (chuỗi; '' = chưa chọn).
 */
export function CategorySelect({
  categories,
  required = false,
  label = 'Danh mục',
  hint,
}: {
  categories: Category[]
  required?: boolean
  label?: string
  hint?: string
}) {
  const {
    register,
    formState: { errors },
  } = useFormContext<{ categoryId: string }>()

  return (
    <FormField label={label} required={required} hint={hint} error={errors.categoryId?.message}>
      {(field) => (
        <Select {...field} {...register('categoryId')}>
          <option value="">{required ? '— Chọn danh mục —' : '— Không gắn danh mục —'}</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </Select>
      )}
    </FormField>
  )
}
