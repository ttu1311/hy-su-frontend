// Thông tin chung của sàn. Số điện thoại, email, link mạng xã hội đều là DỮ LIỆU GIẢ.
// Khi có thông tin thật, chỉ cần sửa ở file này.

const HOTLINE_DIGITS = '0900000000'

export const SITE = {
  name: 'Hỷ Sự',
  tagline: 'Sàn dịch vụ cưới hỏi',
  description:
    'Kết nối cô dâu chú rể với các nhà cung cấp dịch vụ cưới uy tín: cổng hoa, trang trí tiệc, tráp lễ, xe cưới, chụp ảnh, MC và nhiều hơn nữa.',
  hotline: '0900 000 000',
  hotlineHref: `tel:${HOTLINE_DIGITS}`,
  zaloUrl: `https://zalo.me/${HOTLINE_DIGITS}`,
  messengerUrl: 'https://m.me/',
  email: 'hotro@hysu.example',
  address: 'Hà Nội, Việt Nam',
  social: {
    facebook: 'https://www.facebook.com/',
    tiktok: 'https://www.tiktok.com/',
  },
} as const

export interface NavItem {
  label: string
  to: string
}

export const MAIN_NAV: NavItem[] = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Dịch vụ', to: '/dich-vu' },
  { label: 'Nhà cung cấp', to: '/nha-cung-cap' },
  { label: 'Bảng giá', to: '/bang-gia' },
  { label: 'Tư vấn', to: '/tu-van' },
]
