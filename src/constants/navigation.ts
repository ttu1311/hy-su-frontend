export interface NavItem {
  label: string
  to: string
  /** Các đường dẫn khác cũng tính là "đang ở mục này" (vd. /danh-muc/... thuộc "Dịch vụ") */
  activePrefixes?: string[]
}

/** Mục menu có đang được chọn không, dựa trên đường dẫn hiện tại */
export function isNavItemActive(item: NavItem, pathname: string): boolean {
  if (item.to === '/') return pathname === '/'
  return [item.to, ...(item.activePrefixes ?? [])].some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  )
}

/** Menu chính (header, menu điện thoại, footer) */
export const MAIN_NAV: NavItem[] = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Dịch vụ', to: '/dich-vu', activePrefixes: ['/danh-muc'] },
  { label: 'Bảng giá', to: '/bang-gia' },
  { label: 'Album', to: '/album' },
  { label: 'Giới thiệu', to: '/gioi-thieu' },
]

/** Nút kêu gọi chính – hiện dạng nút nổi bật thay vì link thường */
export const CONSULT_LINK: NavItem = { label: 'Nhận tư vấn', to: '/tu-van' }
