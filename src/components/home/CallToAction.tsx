import { CalendarHeart, Phone, Store } from 'lucide-react'
import { Link } from 'react-router'
import { SITE } from '../../constants/site'

/** Hai lời mời cuối trang: khách → gửi tư vấn; nhà cung cấp → đăng ký bán dịch vụ */
export function CallToAction() {
  return (
    <section aria-label={`Bắt đầu cùng ${SITE.name}`} className="container-page py-14 md:py-20">
      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="bg-primary relative overflow-hidden rounded-3xl p-8 text-white md:p-12">
          <CalendarHeart
            className="text-gold-light/15 absolute -right-6 -bottom-6 size-48"
            aria-hidden="true"
          />
          <h2 className="relative max-w-md text-3xl leading-tight font-bold md:text-4xl">
            Chưa biết bắt đầu từ đâu?
          </h2>
          <p className="text-cream/90 relative mt-3 max-w-md leading-relaxed">
            Để lại ngày cưới và khu vực, chúng tôi gợi ý nhà cung cấp phù hợp với ngân sách của bạn
            – hoàn toàn miễn phí.
          </p>
          <div className="relative mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/tu-van"
              className="bg-cream text-primary hover:bg-blush inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold"
            >
              Nhận tư vấn miễn phí
            </Link>
            <a
              href={SITE.hotlineHref}
              className="border-cream/50 hover:bg-cream/10 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 font-semibold"
            >
              <Phone className="size-4" aria-hidden="true" />
              {SITE.hotline}
            </a>
          </div>
        </div>

        <div className="border-gold/40 bg-cream relative flex flex-col justify-center rounded-3xl border-2 border-dashed p-8 md:p-10">
          <Store className="text-gold size-10" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-bold md:text-3xl">Bạn là nhà cung cấp?</h2>
          <p className="text-muted mt-2 leading-relaxed">
            Đăng dịch vụ miễn phí, tiếp cận các cặp đôi đang tìm đúng dịch vụ của bạn.
          </p>
          <Link
            to="/dang-ky"
            className="border-primary text-primary hover:bg-primary mt-6 inline-flex min-h-12 items-center justify-center self-start rounded-full border-2 px-6 font-semibold transition-colors hover:text-white"
          >
            Đăng ký nhà cung cấp
          </Link>
        </div>
      </div>
    </section>
  )
}
