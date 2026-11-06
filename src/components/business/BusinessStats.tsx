import clsx from 'clsx'
import { BUSINESS, YEARS_OF_EXPERIENCE } from '../../constants/business'

/** Các con số nổi bật: năm kinh nghiệm (tự tính) + số liệu trong business.ts */
export function BusinessStats({ className }: { className?: string }) {
  const stats = [
    { value: String(YEARS_OF_EXPERIENCE), label: 'Năm kinh nghiệm' },
    ...BUSINESS.stats,
  ]

  return (
    <dl className={clsx('grid grid-cols-2 gap-6 sm:grid-cols-4', className)}>
      {stats.map((stat) => (
        // flex-col + order-first: con số hiện TRÊN nhãn, nhưng trong HTML nhãn (dt) vẫn đứng trước
        <div key={stat.label} className="flex flex-col">
          <dt className="text-muted text-sm">{stat.label}</dt>
          <dd className="font-heading text-primary order-first text-3xl font-bold">{stat.value}</dd>
        </div>
      ))}
    </dl>
  )
}
