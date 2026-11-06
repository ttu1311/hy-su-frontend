import clsx from 'clsx'

export interface FilterTab {
  /** Giá trị trên URL; null = "Tất cả" (không có tham số) */
  value: string | null
  label: string
  /** undefined = chưa có số (đang tải) */
  count?: number
}

/**
 * Hàng nút lọc dạng tab (Tất cả / Đang hiển thị / Đang ẩn…). Dùng chung cho các trang danh sách
 * quản trị. aria-pressed cho trình đọc màn hình biết nút nào đang bật.
 */
export function FilterTabs({
  label,
  tabs,
  active,
  onChange,
}: {
  label: string
  tabs: FilterTab[]
  active: string | null
  onChange: (value: string | null) => void
}) {
  return (
    <div role="group" aria-label={label} className="mb-5 flex flex-wrap gap-2">
      {tabs.map((tab) => {
        const isActive = tab.value === active
        return (
          <button
            key={tab.label}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(tab.value)}
            className={clsx(
              'inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium',
              isActive
                ? 'bg-primary border-primary text-white'
                : 'border-line hover:border-primary bg-white',
            )}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span className={clsx('text-xs', isActive ? 'text-white/80' : 'text-muted')}>
                {tab.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
