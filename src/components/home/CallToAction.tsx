import { CalendarHeart, Phone } from 'lucide-react'
import { Link } from 'react-router'
import { BUSINESS } from '../../constants/business'
import { CONSULT_LINK } from '../../constants/navigation'
import { ZaloIcon } from '../ui/SocialIcons'

/** Lời mời cuối trang: nhận tư vấn, gọi hotline hoặc chat Zalo */
export function CallToAction() {
  return (
    <section aria-labelledby="cta-title" className="container-page py-14 md:py-20">
      <div className="bg-primary surface-dark relative overflow-hidden rounded-3xl p-8 text-white md:p-12">
        <CalendarHeart
          className="text-gold-light/15 absolute -right-6 -bottom-6 size-48 md:size-64"
          aria-hidden="true"
        />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 id="cta-title" className="text-3xl leading-tight font-bold md:text-4xl">
              Chưa biết bắt đầu từ đâu?
            </h2>
            <p className="text-cream/90 mt-3 max-w-xl leading-relaxed">
              Để lại ngày cưới và nơi tổ chức, {BUSINESS.name} sẽ khảo sát, lên phương án và báo giá
              chi tiết theo ngân sách của bạn – hoàn toàn miễn phí.
            </p>
            <Link
              to="/bang-gia"
              className="text-gold-light mt-4 inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline"
            >
              Xem bảng giá tham khảo →
            </Link>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              to={CONSULT_LINK.to}
              className="bg-cream text-primary hover:bg-blush inline-flex min-h-12 flex-1 items-center justify-center rounded-full px-6 font-semibold"
            >
              Nhận tư vấn miễn phí
            </Link>
            <a
              href={BUSINESS.hotlineHref}
              className="border-cream/50 hover:bg-cream/10 inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border px-6 font-semibold"
            >
              <Phone className="size-4" aria-hidden="true" />
              {BUSINESS.hotline}
            </a>
            <a
              href={BUSINESS.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-cream/50 hover:bg-cream/10 inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border px-6 font-semibold"
            >
              <ZaloIcon className="size-5" />
              Chat Zalo
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
