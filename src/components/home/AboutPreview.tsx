import { ArrowRight, MapPin } from 'lucide-react'
import { Link } from 'react-router'
import { BUSINESS } from '../../constants/business'
import { BusinessStats } from '../business/BusinessStats'
import { ImageWithFallback } from '../ui/ImageWithFallback'

/** Mục "Về chúng tôi" ngắn trên trang chủ – bản đầy đủ ở trang /gioi-thieu */
export function AboutPreview() {
  return (
    <section aria-labelledby="about-title" className="container-page py-14 md:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <ImageWithFallback
            src={BUSINESS.images.about}
            alt={`Đội ngũ ${BUSINESS.name} chuẩn bị cho một lễ cưới`}
            width={900}
            height={1100}
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, (min-width: 480px) 448px, 100vw"
            className="aspect-[4/5] w-full rounded-3xl object-cover shadow-lg lg:aspect-square"
          />
          {/* Khung viền vàng lệch phía sau ảnh – chi tiết trang trí */}
          <div
            aria-hidden="true"
            className="border-gold/60 absolute -right-3 -bottom-3 -z-10 hidden size-full rounded-3xl border-2 sm:block"
          />
        </div>

        <div>
          <p className="text-primary mb-2 flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase">
            <span className="bg-gold h-px w-6" aria-hidden="true" />
            Về chúng tôi
          </p>
          <h2 id="about-title" className="text-3xl leading-tight font-bold md:text-4xl">
            {BUSINESS.name} – {BUSINESS.tagline.toLowerCase()}
          </h2>
          <p className="text-muted mt-4 leading-relaxed">{BUSINESS.intro[0]}</p>
          <p className="text-muted mt-3 flex items-start gap-2 text-sm">
            <MapPin className="text-primary mt-0.5 size-4 shrink-0" aria-hidden="true" />
            Phục vụ: {BUSINESS.serviceAreas.join(', ')}
          </p>

          <BusinessStats className="border-line mt-8 border-t pt-8" />

          <Link
            to="/gioi-thieu"
            className="border-primary text-primary hover:bg-primary group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full border-2 px-6 font-semibold transition-colors hover:text-white"
          >
            Tìm hiểu thêm
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}
