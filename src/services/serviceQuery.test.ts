import { describe, expect, it } from 'vitest'
import type { Category, PriceOption, ServiceSummary } from '../types'
import { normalizeText } from '../utils/normalizeText'
import { filterAndSortServices, groupServicesByCategory, pickRelatedServices } from './serviceQuery'

/** Tạo nhanh một dịch vụ giả cho test – chỉ điền những trường cần thiết */
function makeService(
  id: string,
  overrides: Partial<ServiceSummary> & { price: PriceOption },
): ServiceSummary {
  return {
    id,
    slug: id,
    title: `Dịch vụ ${id}`,
    categoryId: 'cat-a',
    category: { id: 'cat-a', slug: 'danh-muc-a', name: 'Danh mục A' },
    shortDescription: '',
    description: '',
    images: [],
    tags: [],
    featured: false,
    visible: true,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
    ...overrides,
  }
}

const services = [
  makeService('cheap', { price: { type: 'fixed', amount: 1_500_000, unit: 'set' } }),
  makeService('mid', {
    price: { type: 'range', min: 3_000_000, max: 6_000_000, unit: 'set' },
    title: 'Cổng hoa tươi',
    category: { id: 'cat-b', slug: 'cong-hoa-cuoi', name: 'Cổng hoa cưới' },
  }),
  makeService('contact', { price: { type: 'contact' }, featured: true }),
  makeService('pricey', {
    price: { type: 'from', amount: 12_000_000, unit: 'event' },
    updatedAt: '2026-06-01T00:00:00Z',
  }),
]

const ids = (list: ServiceSummary[]) => list.map((s) => s.id)

describe('normalizeText', () => {
  it('bỏ dấu, đổi đ thành d, viết thường', () => {
    expect(normalizeText('  Cổng Hoa  ĐẸP ')).toBe('cong hoa dep')
  })
})

describe('filterAndSortServices', () => {
  it('sắp giá tăng dần, "Liên hệ báo giá" nằm cuối', () => {
    expect(ids(filterAndSortServices(services, { sort: 'price-asc' }))).toEqual([
      'cheap',
      'mid',
      'pricey',
      'contact',
    ])
  })

  it('sắp giá giảm dần, "Liên hệ báo giá" vẫn nằm cuối', () => {
    expect(ids(filterAndSortServices(services, { sort: 'price-desc' }))).toEqual([
      'pricey',
      'mid',
      'cheap',
      'contact',
    ])
  })

  it('"Nổi bật" đưa dịch vụ featured lên đầu', () => {
    expect(ids(filterAndSortServices(services, { sort: 'featured' }))[0]).toBe('contact')
  })

  it('lọc theo khoảng giá dựa trên giá thấp nhất', () => {
    expect(
      ids(filterAndSortServices(services, { sort: 'price-asc', priceRange: '2m-5m' })),
    ).toEqual(['mid'])
    expect(
      ids(filterAndSortServices(services, { sort: 'price-asc', priceRange: 'contact' })),
    ).toEqual(['contact'])
  })

  it('lọc theo danh mục', () => {
    expect(
      ids(filterAndSortServices(services, { sort: 'featured', categorySlug: 'cong-hoa-cuoi' })),
    ).toEqual(['mid'])
  })

  it('tìm kiếm không phân biệt dấu, khớp cả tên danh mục', () => {
    expect(ids(filterAndSortServices(services, { sort: 'featured', q: 'cong hoa' }))).toEqual([
      'mid',
    ])
    expect(ids(filterAndSortServices(services, { sort: 'featured', q: 'không có' }))).toEqual([])
  })

  it('không làm thay đổi mảng gốc', () => {
    const before = ids(services)
    filterAndSortServices(services, { sort: 'price-desc' })
    expect(ids(services)).toEqual(before)
  })
})

describe('pickRelatedServices', () => {
  const list = [
    makeService('a1', { price: { type: 'contact' }, categoryId: 'cat-a' }),
    makeService('a2', { price: { type: 'contact' }, categoryId: 'cat-a', featured: true }),
    makeService('a3', { price: { type: 'contact' }, categoryId: 'cat-a' }),
    makeService('b1', { price: { type: 'contact' }, categoryId: 'cat-b' }),
  ]

  it('chỉ lấy cùng danh mục, bỏ chính nó, nổi bật lên trước', () => {
    expect(ids(pickRelatedServices(list, { id: 'a1', categoryId: 'cat-a' }))).toEqual(['a2', 'a3'])
  })

  it('giới hạn số lượng', () => {
    expect(pickRelatedServices(list, { id: 'a1', categoryId: 'cat-a' }, 1)).toHaveLength(1)
  })
})

describe('groupServicesByCategory', () => {
  const category = (id: string, order: number): Category => ({
    id,
    slug: id,
    name: id,
    description: '',
    icon: 'flower',
    image: '',
    order,
  })
  const cats = [category('cat-b', 2), category('cat-a', 1), category('cat-empty', 3)]
  const list = [
    makeService('b-contact', { price: { type: 'contact' }, categoryId: 'cat-b' }),
    makeService('b-cheap', {
      price: { type: 'fixed', amount: 100, unit: 'set' },
      categoryId: 'cat-b',
    }),
    makeService('a1', { price: { type: 'fixed', amount: 500, unit: 'set' }, categoryId: 'cat-a' }),
  ]
  const sections = groupServicesByCategory(list, cats)

  it('danh mục theo thứ tự, bỏ danh mục không có dịch vụ', () => {
    expect(sections.map((s) => s.category.id)).toEqual(['cat-a', 'cat-b'])
  })

  it('trong danh mục: giá thấp trước, "Liên hệ báo giá" cuối', () => {
    expect(ids(sections[1]?.services ?? [])).toEqual(['b-cheap', 'b-contact'])
  })
})
