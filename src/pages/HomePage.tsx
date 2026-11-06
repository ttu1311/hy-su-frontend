import { AboutPreview } from '../components/home/AboutPreview'
import { AlbumGrid } from '../components/home/AlbumGrid'
import { CallToAction } from '../components/home/CallToAction'
import { CategoryGrid } from '../components/home/CategoryGrid'
import { HeroSearch } from '../components/home/HeroSearch'
import { ServiceCarousel } from '../components/home/ServiceCarousel'
import { TestimonialSlider } from '../components/home/TestimonialSlider'
import { WhyChooseUs } from '../components/home/WhyChooseUs'
import { BUSINESS } from '../constants/business'

/**
 * Trang chủ – 8 section. Mỗi section tự tải dữ liệu của mình,
 * nên một section lỗi không làm hỏng cả trang.
 */
export function HomePage() {
  return (
    <>
      {/* React 19 tự đưa thẻ <title> này lên <head> */}
      <title>{`${BUSINESS.name} – ${BUSINESS.tagline}`}</title>
      <meta name="description" content={BUSINESS.description} />

      <HeroSearch />
      <CategoryGrid />
      <ServiceCarousel />
      <AboutPreview />
      <AlbumGrid />
      <WhyChooseUs />
      <TestimonialSlider />
      <CallToAction />
    </>
  )
}
