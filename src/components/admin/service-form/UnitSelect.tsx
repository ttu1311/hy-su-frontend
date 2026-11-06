import { useFormContext, type FieldPath } from 'react-hook-form'
import { PRICE_UNIT_LABELS } from '../../../constants/priceUnits'
import type { PriceUnit } from '../../../types'
import type { ServiceFormValues } from '../../../validation/serviceSchema'
import { Select } from '../../ui/form/controls'
import type { FieldControlProps } from '../../ui/form/FormField'

/** Chọn đơn vị tính: "/ cổng", "/ m²"… – danh sách lấy từ constants/priceUnits.ts */
export function UnitSelect({
  name,
  field,
}: {
  name: FieldPath<ServiceFormValues>
  field: FieldControlProps
}) {
  const { register } = useFormContext<ServiceFormValues>()
  return (
    <Select {...field} {...register(name)}>
      {(Object.entries(PRICE_UNIT_LABELS) as [PriceUnit, string][]).map(([unit, label]) => (
        <option key={unit} value={unit}>
          / {label}
        </option>
      ))}
    </Select>
  )
}
