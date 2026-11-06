import { Phone } from 'lucide-react'
import { ZaloIcon } from '../ui/SocialIcons'

/** Nút Gọi / Zalo tới số của KHÁCH (khác FloatingContact – nút tới hotline của doanh nghiệp) */
export function CustomerContactButtons({
  name,
  phone,
  size = 'md',
}: {
  name: string
  phone: string
  size?: 'sm' | 'md'
}) {
  const base =
    size === 'sm'
      ? 'inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3 text-sm font-medium'
      : 'inline-flex min-h-11 items-center gap-2 rounded-full border px-5 font-semibold'

  return (
    <div className="flex flex-wrap gap-2">
      <a
        href={`tel:${phone}`}
        aria-label={`Gọi ${name} – ${phone}`}
        className={`${base} border-primary text-primary hover:bg-blush`}
      >
        <Phone className="size-4" aria-hidden="true" />
        Gọi
      </a>
      <a
        href={`https://zalo.me/${phone}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Nhắn Zalo cho ${name} – ${phone}`}
        className={`${base} border-[#0068ff] text-[#0068ff] hover:bg-[#0068ff]/10`}
      >
        <ZaloIcon className="size-5" />
        Zalo
      </a>
    </div>
  )
}
