/**
 * Logic lọc + sắp xếp dịch vụ, viết thành hàm "thuần" (không đọc URL, không gọi mạng)
 * để dễ viết test. Khi có backend, phần này sẽ do server làm (SQL WHERE / ORDER BY).
 */
import { PRICE_RANGES } from '../constants/serviceFilters'
import type { Category, PriceListSection, PriceRange, ServiceSort, ServiceSummary } from '../types'
import { getMinPrice } from '../utils/formatPrice'
import { normalizeText } from '../utils/normalizeText'

export interface ServiceFilterCriteria {
  q?: string
  categorySlug?: string
  priceRange?: PriceRange
  sort: ServiceSort
}

/** Từ khoá khớp khi MỌI từ đều có trong tiêu đề, mô tả ngắn, thẻ hoặc tên danh mục */
export function matchesKeyword(service: ServiceSummary, q: string): boolean {
  const words = normalizeText(q).split(' ').filter(Boolean)
  if (words.length === 0) return true
  const haystack = normalizeText(
    [service.title, service.shortDescription, service.category.name, ...service.tags].join(' '),
  )
  return words.every((word) => haystack.includes(word))
}

/** Lọc theo khoảng giá, dựa trên mức giá thấp nhất ("Từ …") của dịch vụ */
export function matchesPriceRange(service: ServiceSummary, range: PriceRange): boolean {
  const minPrice = getMinPrice(service.price)
  if (range === 'contact') return minPrice === null
  if (minPrice === null) return false

  const option = PRICE_RANGES.find((r) => r.value === range)
  if (!option) return true
  return minPrice >= (option.min ?? 0) && minPrice < (option.max ?? Infinity)
}

/** So sánh theo giá; dịch vụ "Liên hệ báo giá" (giá null) luôn nằm cuối dù sắp tăng hay giảm */
function compareByPrice(a: ServiceSummary, b: ServiceSummary, direction: 1 | -1): number {
  const priceA = getMinPrice(a.price)
  const priceB = getMinPrice(b.price)
  if (priceA === null && priceB === null) return 0
  if (priceA === null) return 1
  if (priceB === null) return -1
  return (priceA - priceB) * direction
}

const byNewest = (a: ServiceSummary, b: ServiceSummary) => b.updatedAt.localeCompare(a.updatedAt)

const COMPARATORS: Record<ServiceSort, (a: ServiceSummary, b: ServiceSummary) => number> = {
  featured: (a, b) => Number(b.featured) - Number(a.featured) || byNewest(a, b),
  newest: byNewest,
  'price-asc': (a, b) => compareByPrice(a, b, 1) || byNewest(a, b),
  'price-desc': (a, b) => compareByPrice(a, b, -1) || byNewest(a, b),
}

/**
 * Dịch vụ liên quan: cùng danh mục, bỏ chính nó, ưu tiên nổi bật rồi mới cập nhật.
 */
export function pickRelatedServices(
  services: ServiceSummary[],
  current: Pick<ServiceSummary, 'id' | 'categoryId'>,
  limit = 4,
): ServiceSummary[] {
  return services
    .filter((s) => s.categoryId === current.categoryId && s.id !== current.id)
    .sort(COMPARATORS.featured)
    .slice(0, limit)
}

/**
 * Gom dịch vụ theo danh mục cho trang Bảng giá: danh mục theo thứ tự hiển thị,
 * trong mỗi danh mục giá thấp lên trước ("Liên hệ báo giá" cuối). Bỏ danh mục rỗng.
 */
export function groupServicesByCategory(
  services: ServiceSummary[],
  categories: Category[],
): PriceListSection[] {
  return [...categories]
    .sort((a, b) => a.order - b.order)
    .map((category) => ({
      category,
      services: services.filter((s) => s.categoryId === category.id).sort(COMPARATORS['price-asc']),
    }))
    .filter((section) => section.services.length > 0)
}

/** Lọc rồi sắp xếp. Trả về mảng MỚI, không đụng vào mảng gốc. */
export function filterAndSortServices(
  services: ServiceSummary[],
  criteria: ServiceFilterCriteria,
): ServiceSummary[] {
  const { q, categorySlug, priceRange, sort } = criteria
  return services
    .filter((s) => !categorySlug || s.category.slug === categorySlug)
    .filter((s) => !priceRange || matchesPriceRange(s, priceRange))
    .filter((s) => !q || matchesKeyword(s, q))
    .sort(COMPARATORS[sort])
}
