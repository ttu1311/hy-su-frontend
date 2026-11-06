/**
 * CỔNG DUY NHẤT để lấy dữ liệu. Component không bao giờ import thẳng từ src/data.
 *
 * Hiện tại: đọc dữ liệu mẫu trong src/data (Phase 4–6 sẽ thêm ghi vào localStorage).
 * Khi có backend: chỉ thay phần thân từng hàm bằng fetch('/api/...'),
 * giữ nguyên tên hàm và kiểu trả về → không phải sửa component nào.
 */
import { albums } from '../data/albums'
import { categories } from '../data/categories'
import { providers } from '../data/providers'
import { regions } from '../data/regions'
import { reviews } from '../data/reviews'
import { services } from '../data/services'
import { testimonials } from '../data/testimonials'
import type {
  AlbumSummary,
  Category,
  Provider,
  ProviderSummary,
  RatingSummary,
  Region,
  Review,
  Service,
  ServiceSummary,
  TestimonialWithRegion,
} from '../types'
import { simulateRequest } from './mockUtils'

// ---------- Hàm trợ giúp nội bộ ----------

const regionByCode = new Map(regions.map((r) => [r.code, r]))
const categoryById = new Map(categories.map((c) => [c.id, c]))
const providerById = new Map(providers.map((p) => [p.id, p]))

function toRegions(codes: string[]): Region[] {
  return codes.flatMap((code) => regionByCode.get(code) ?? [])
}

/** Tính điểm trung bình từ danh sách đánh giá (làm tròn 1 chữ số thập phân) */
function summarizeRatings(list: Review[]): RatingSummary {
  if (list.length === 0) return { average: 0, count: 0 }
  const total = list.reduce((sum, review) => sum + review.rating, 0)
  return { average: Math.round((total / list.length) * 10) / 10, count: list.length }
}

/** Khách chỉ thấy dịch vụ đã duyệt */
function publicServices(): Service[] {
  return services.filter((s) => s.status === 'approved')
}

function toServiceSummary(service: Service): ServiceSummary {
  const provider = providerById.get(service.providerId)
  const category = categoryById.get(service.categoryId)
  if (!provider || !category) {
    throw new Error(`Dữ liệu mẫu sai: dịch vụ ${service.id} trỏ tới NCC/danh mục không tồn tại`)
  }
  return {
    ...service,
    provider: {
      id: provider.id,
      slug: provider.slug,
      name: provider.name,
      verified: provider.verified,
    },
    category: { id: category.id, slug: category.slug, name: category.name },
    regions: toRegions(service.regionCodes),
    rating: summarizeRatings(reviews.filter((r) => r.serviceId === service.id)),
  }
}

function toProviderSummary(provider: Provider): ProviderSummary {
  return {
    ...provider,
    categories: provider.categoryIds.flatMap((id) => {
      const category = categoryById.get(id)
      return category ? [{ id: category.id, slug: category.slug, name: category.name }] : []
    }),
    regions: toRegions(provider.regionCodes),
    serviceCount: publicServices().filter((s) => s.providerId === provider.id).length,
    rating: summarizeRatings(reviews.filter((r) => r.providerId === provider.id)),
  }
}

// ---------- API công khai ----------

export const api = {
  /** Tất cả danh mục, theo thứ tự hiển thị */
  getCategories(): Promise<Category[]> {
    return simulateRequest(() => [...categories].sort((a, b) => a.order - b.order))
  },

  getRegions(): Promise<Region[]> {
    return simulateRequest(() => regions)
  },

  /** Dịch vụ nổi bật cho trang chủ, mới cập nhật trước */
  getFeaturedServices(limit = 8): Promise<ServiceSummary[]> {
    return simulateRequest(() =>
      publicServices()
        .filter((s) => s.featured)
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
        .slice(0, limit)
        .map(toServiceSummary),
    )
  },

  /** NCC nổi bật: ưu tiên đã xác minh, rồi điểm đánh giá cao */
  getFeaturedProviders(limit = 6): Promise<ProviderSummary[]> {
    return simulateRequest(() =>
      providers
        .map(toProviderSummary)
        .sort(
          (a, b) =>
            Number(b.verified) - Number(a.verified) ||
            b.rating.average - a.rating.average ||
            b.rating.count - a.rating.count,
        )
        .slice(0, limit),
    )
  },

  getAlbums(limit = 6): Promise<AlbumSummary[]> {
    return simulateRequest(() =>
      albums.slice(0, limit).flatMap((album) => {
        const provider = providerById.get(album.providerId)
        return provider
          ? [{ ...album, provider: { slug: provider.slug, name: provider.name } }]
          : []
      }),
    )
  },

  getTestimonials(): Promise<TestimonialWithRegion[]> {
    return simulateRequest(() =>
      testimonials.map((t) => ({
        ...t,
        regionName: regionByCode.get(t.regionCode)?.name ?? '',
      })),
    )
  },
}
