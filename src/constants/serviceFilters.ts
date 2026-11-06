import type { PriceRange, ServiceSort } from '../types'

// Mỗi lựa chọn có 2 tên: `value` (tiếng Anh, dùng trong code)
// và `param` (tiếng Việt không dấu, hiện trên URL: ?gia=2-5tr&sap-xep=gia-tang).

export const PAGE_SIZE = 12

export interface PriceRangeOption {
  value: PriceRange
  param: string
  label: string
  /** Khoảng [min, max) tính bằng đồng; không có ở "Liên hệ báo giá" */
  min?: number
  max?: number
}

export const PRICE_RANGES: PriceRangeOption[] = [
  { value: 'under-2m', param: 'duoi-2tr', label: 'Dưới 2 triệu', min: 0, max: 2_000_000 },
  { value: '2m-5m', param: '2-5tr', label: '2 – 5 triệu', min: 2_000_000, max: 5_000_000 },
  { value: '5m-10m', param: '5-10tr', label: '5 – 10 triệu', min: 5_000_000, max: 10_000_000 },
  { value: 'over-10m', param: 'tren-10tr', label: 'Trên 10 triệu', min: 10_000_000 },
  { value: 'contact', param: 'lien-he', label: 'Liên hệ báo giá' },
]

export interface SortOption {
  value: ServiceSort
  param: string
  label: string
}

export const SORT_OPTIONS: SortOption[] = [
  { value: 'featured', param: 'noi-bat', label: 'Nổi bật' },
  { value: 'newest', param: 'moi-nhat', label: 'Mới cập nhật' },
  { value: 'price-asc', param: 'gia-tang', label: 'Giá thấp đến cao' },
  { value: 'price-desc', param: 'gia-giam', label: 'Giá cao đến thấp' },
]

export const DEFAULT_SORT: ServiceSort = 'featured'

/** Tên các tham số trên URL */
export const FILTER_PARAMS = {
  query: 'q',
  price: 'gia',
  sort: 'sap-xep',
  page: 'trang',
} as const
