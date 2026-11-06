import { AlbumGrid } from '../components/home/AlbumGrid'
import { CallToAction } from '../components/home/CallToAction'
import { CategoryGrid } from '../components/home/CategoryGrid'
import { FeaturedProviders } from '../components/home/FeaturedProviders'
import { HeroSearch } from '../components/home/HeroSearch'
import { ServiceCarousel } from '../components/home/ServiceCarousel'
import { TestimonialSlider } from '../components/home/TestimonialSlider'
import { WhyChooseUs } from '../components/home/WhyChooseUs'
import { SITE } from '../constants/site'

/**
 * Trang chủ – 8 section. Mỗi section tự tải dữ liệu của mình,
 * nên một section lỗi không làm hỏng cả trang.
 */
export function HomePage() {
  return (
    <>
      {/* React 19 tự đưa thẻ <title> này lên <head> */}
      <title>{`${SITE.name} – ${SITE.tagline}`}</title>

      <HeroSearch />
      <CategoryGrid />
      <ServiceCarousel />
      <FeaturedProviders />
      <AlbumGrid />
      <WhyChooseUs />
      <TestimonialSlider />
      <CallToAction />
    </>
  )
}
