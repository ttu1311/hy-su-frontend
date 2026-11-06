import { Navigation } from 'lucide-react'
import { BusinessStats } from '../components/business/BusinessStats'
import { ContactInfo } from '../components/business/ContactInfo'
import { CallToAction } from '../components/home/CallToAction'
import { TestimonialSlider } from '../components/home/TestimonialSlider'
import { WhyChooseUs } from '../components/home/WhyChooseUs'
import { ImageWithFallback } from '../components/ui/ImageWithFallback'
import { PageHeader } from '../components/ui/PageHeader'
import { BUSINESS, YEARS_OF_EXPERIENCE } from '../constants/business'

/**
 * /gioi-thieu – mọi nội dung lấy từ constants/business.ts, không cần gọi api.
 * Các mục "Vì sao chọn", "Cảm nhận", lời mời cuối trang dùng lại y nguyên từ trang chủ.
 */
export function AboutPage() {
  const [firstParagraph, ...otherParagraphs] = BUSINESS.intro

  return (
    <>
      <title>{`Giới thiệu – ${BUSINESS.name}`}</title>
      <meta name="description" content={BUSINESS.intro[0] ?? BUSINESS.description} />

      <PageHeader
        breadcrumb={[{ label: 'Trang chủ', to: '/' }, { label: 'Giới thiệu' }]}
        title={`Về ${BUSINESS.name}`}
        description={`${BUSINESS.tagline} – ${YEARS_OF_EXPERIENCE} năm đồng hành cùng các cặp đôi từ năm ${BUSINESS.foundedYear}.`}
      />

      {/* Câu chuyện thương hiệu */}
      <section aria-labelledby="story-title" className="container-page py-14 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-primary mb-2 flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase">
              <span className="bg-gold h-px w-6" aria-hidden="true" />
              Câu chuyện của chúng tôi
            </p>
            <h2 id="story-title" className="text-3xl leading-tight font-bold md:text-4xl">
              Để hai gia đình chỉ việc tận hưởng ngày vui
            </h2>
            {firstParagraph && <p className="mt-5 text-lg leading-relaxed">{firstParagraph}</p>}
            {otherParagraphs.map((paragraph) => (
              <p key={paragraph} className="text-muted mt-4 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
          <ImageWithFallback
            src={BUSINESS.images.story}
            alt={`Một lễ cưới do ${BUSINESS.name} thực hiện`}
            width={1200}
            height={800}
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
            className="aspect-[3/2] w-full rounded-3xl object-cover shadow-lg"
          />
        </div>

        <BusinessStats className="border-line mt-14 border-t pt-10" />
      </section>

      <div className="bg-blush/40">
        <WhyChooseUs />
      </div>

      {/* Liên hệ + bản đồ */}
      <section aria-labelledby="contact-title" className="container-page py-14 md:py-20">
        <div className="border-line grid gap-8 rounded-3xl border bg-white p-6 shadow-sm md:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 id="contact-title" className="text-2xl font-bold md:text-3xl">
              Ghé thăm hoặc liên hệ với chúng tôi
            </h2>
            <p className="text-muted mt-2">
              Tư vấn trực tiếp tại văn phòng hoặc qua điện thoại, Zalo – hoàn toàn miễn phí.
            </p>
            <ContactInfo showServiceAreas className="mt-6 text-base" />
          </div>
          <a
            href={BUSINESS.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary hover:bg-primary-dark inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full px-6 font-semibold text-white lg:self-center"
          >
            <Navigation className="size-4" aria-hidden="true" />
            Chỉ đường trên Google Maps
          </a>
        </div>
      </section>

      <TestimonialSlider />
      <CallToAction />
    </>
  )
}
