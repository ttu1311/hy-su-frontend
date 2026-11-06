export interface NavItem {
  label: string
  to: string
}

/** Menu chính (header, menu điện thoại, footer) */
export const MAIN_NAV: NavItem[] = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Dịch vụ', to: '/dich-vu' },
  { label: 'Bảng giá', to: '/bang-gia' },
  { label: 'Album', to: '/album' },
  { label: 'Giới thiệu', to: '/gioi-thieu' },
]

/** Nút kêu gọi chính – hiện dạng nút nổi bật thay vì link thường */
export const CONSULT_LINK: NavItem = { label: 'Nhận tư vấn', to: '/tu-van' }
