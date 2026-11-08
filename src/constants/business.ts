import { picsum } from '../data/images'
import type { Business } from '../types'

/**
 * THÔNG TIN DOANH NGHIỆP – sửa ở đây là cả trang đổi theo.
 * Toàn bộ số điện thoại, địa chỉ, email, link mạng xã hội dưới đây là DỮ LIỆU GIẢ.
 */

const HOTLINE_DIGITS = '0900000000'
const ADDRESS = 'Số 88 phố Mẫu, Cầu Giấy, Hà Nội'

export const BUSINESS: Business = {
  name: 'Đỉnh Núi',
  tagline: 'Dịch vụ cưới hỏi trọn gói',
  description:
    'Đỉnh Núi lo trọn gói ngày vui của bạn: cổng hoa, trang trí gia tiên, tráp lễ, rạp cưới, xe hoa, chụp ảnh, trang điểm, MC và ban nhạc.',
  hotline: '0900 000 000',
  hotlineHref: `tel:${HOTLINE_DIGITS}`,
  zaloUrl: `https://zalo.me/${HOTLINE_DIGITS}`,
  messengerUrl: 'https://m.me/',
  email: 'lienhe@dinhnui.example',
  address: ADDRESS,
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`,
  workingHours: [{ days: 'Thứ 2 – Chủ nhật', hours: '8:00 – 21:00' }],
  foundedYear: 2016,
  intro: [
    'Đỉnh Núi là đơn vị dịch vụ cưới hỏi trọn gói tại Hà Nội. Từ lễ dạm ngõ, ăn hỏi đến tiệc cưới, chúng tôi lo từ cổng hoa, bàn thờ gia tiên, tráp lễ đến rạp, xe hoa và ê-kíp chụp ảnh – để hai gia đình chỉ việc tận hưởng ngày vui.',
    'Mỗi lễ cưới đều được khảo sát tận nơi, lên phương án và báo giá chi tiết trước khi thi công. Đội ngũ thợ hoa, kỹ thuật âm thanh, nhiếp ảnh và MC làm việc cùng nhau nhiều năm nên phối hợp nhịp nhàng, đúng giờ, đúng phong tục.',
    'Chúng tôi tin rằng một đám cưới đẹp không nhất thiết phải đắt. Vì vậy mọi gói dịch vụ đều ghi rõ giá, rõ hạng mục để bạn chủ động cân đối ngân sách.',
  ],
  stats: [
    { value: '1.200+', label: 'Lễ cưới đã thực hiện' },
    { value: '30+', label: 'Nhân sự chuyên nghiệp' },
    { value: '98%', label: 'Khách hài lòng' },
  ],
  serviceAreas: ['Hà Nội', 'Bắc Ninh', 'Hưng Yên', 'Hải Phòng', 'Phú Thọ'],
  // Ảnh demo từ picsum – thay bằng ảnh thật (đặt trong public/images/, ví dụ '/images/hero.jpg')
  images: {
    hero: picsum('hero', 1920, 1080),
    heroMobile: picsum('hero', 900, 1200),
    about: picsum('about', 900, 1100),
    story: picsum('story', 1200, 800),
  },
  social: {
    facebook: 'https://www.facebook.com/',
    tiktok: 'https://www.tiktok.com/',
  },
}

/** Số năm kinh nghiệm – tự tăng theo năm hiện tại */
export const YEARS_OF_EXPERIENCE = new Date().getFullYear() - BUSINESS.foundedYear
