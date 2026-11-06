import { MessageSquareHeart, Phone } from 'lucide-react'
import { Link } from 'react-router'
import { BUSINESS } from '../../constants/business'
import { ZaloIcon } from '../ui/SocialIcons'

/**
 * Thanh liên hệ dính ở đáy màn hình ĐIỆN THOẠI trên trang chi tiết dịch vụ:
 * Gọi | Zalo | Nhận tư vấn. Thay cho nút liên hệ nổi để không che nội dung.
 * Từ tablet trở lên ẩn đi (đã có các nút trong khung giá bên phải).
 */
export function StickyContactBar({ consultHref }: { consultHref: string }) {
  return (
    <nav
      aria-label="Liên hệ nhanh"
      className="border-line bg-cream/95 fixed inset-x-0 bottom-0 z-30 border-t pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <ul className="grid grid-cols-[1fr_1fr_1.4fr] gap-2 px-3 py-2">
        <li>
          <a
            href={BUSINESS.hotlineHref}
            className="text-primary hover:bg-blush flex min-h-12 flex-col items-center justify-center rounded-xl text-xs font-semibold"
          >
            <Phone className="size-5" aria-hidden="true" />
            Gọi
          </a>
        </li>
        <li>
          <a
            href={BUSINESS.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 flex-col items-center justify-center rounded-xl text-xs font-semibold text-[#0068ff] hover:bg-[#0068ff]/10"
          >
            <ZaloIcon className="size-6" />
            Zalo
          </a>
        </li>
        <li>
          <Link
            to={consultHref}
            className="bg-primary hover:bg-primary-dark flex h-full min-h-12 items-center justify-center gap-2 rounded-xl px-3 text-sm font-semibold text-white"
          >
            <MessageSquareHeart className="size-5" aria-hidden="true" />
            Nhận tư vấn
          </Link>
        </li>
      </ul>
    </nav>
  )
}
