import clsx from 'clsx'

/** "Hoa Mai Wedding" → "HM" */
function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('')
}

/** Ô tròn chứa chữ cái đầu – dùng khi NCC chưa có logo hoặc cho tên khách hàng */
export function Monogram({ name, className }: { name: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={clsx(
        'bg-primary font-heading text-cream inline-flex shrink-0 items-center justify-center rounded-full font-bold',
        className,
      )}
    >
      {getInitials(name)}
    </span>
  )
}
