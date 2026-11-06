import { ArrowUpDown } from 'lucide-react'
import { SORT_OPTIONS } from '../../constants/serviceFilters'
import type { ServiceSort } from '../../types'

export function SortSelect({
  value,
  onChange,
}: {
  value: ServiceSort
  onChange: (sort: ServiceSort) => void
}) {
  return (
    <label className="border-line focus-within:border-primary focus-within:ring-primary relative flex min-h-12 items-center gap-2 rounded-full border bg-white pr-3 pl-4 focus-within:ring-1">
      <ArrowUpDown className="text-muted size-4 shrink-0" aria-hidden="true" />
      <span className="sr-only">Sắp xếp theo</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as ServiceSort)}
        className="cursor-pointer bg-transparent py-2 text-sm font-medium outline-none"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
