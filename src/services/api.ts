/**
 * CỔNG DUY NHẤT để lấy dữ liệu. Component không bao giờ import thẳng từ src/data.
 *
 * Hiện tại: đọc dữ liệu demo trong src/data (Phase 7 sẽ chuyển sang localStorage
 * để khu quản trị thêm/sửa được).
 * Khi có backend: chỉ thay phần thân từng hàm bằng fetch('/api/...'),
 * giữ nguyên tên hàm và kiểu trả về → không phải sửa component nào.
 */
import { albums } from '../data/albums'
import { categories } from '../data/categories'
import { services } from '../data/services'
import { testimonials } from '../data/testimonials'
import type {
  Album,
  AlbumDetail,
  Inquiry,
  InquiryInput,
  CategorySummary,
  Paginated,
  PriceListSection,
  Service,
  ServiceDetail,
  ServiceQuery,
  ServiceSummary,
  Testimonial,
} from '../types'
import { ApiError, simulateRequest } from './mockUtils'
import { filterAndSortServices, groupServicesByCategory, pickRelatedServices } from './serviceQuery'
import { readList, STORAGE_KEYS, writeList } from './storage'

// ---------- Hàm trợ giúp nội bộ ----------

const categoryById = new Map(categories.map((c) => [c.id, c]))

/** Khách chỉ thấy dịch vụ đang bật "hiển thị" */
function visibleServices(): Service[] {
  return services.filter((s) => s.visible)
}

function visibleAlbums(): Album[] {
  return albums.filter((a) => a.visible).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

function toServiceSummary(service: Service): ServiceSummary {
  const category = categoryById.get(service.categoryId)
  if (!category) {
    throw new Error(`Dữ liệu demo sai: dịch vụ ${service.id} trỏ tới danh mục không tồn tại`)
  }
  return { ...service, category: { id: category.id, slug: category.slug, name: category.name } }
}

// ---------- API công khai ----------

export const api = {
  /** Tất cả danh mục theo thứ tự hiển thị, kèm số dịch vụ đang hiển thị */
  getCategories(): Promise<CategorySummary[]> {
    return simulateRequest(() => {
      const list = visibleServices()
      return [...categories]
        .sort((a, b) => a.order - b.order)
        .map((category) => ({
          ...category,
          serviceCount: list.filter((s) => s.categoryId === category.id).length,
        }))
    })
  },

  /**
   * Danh sách dịch vụ theo điều kiện lọc/sắp xếp.
   * Trả về `limit` dịch vụ đầu tiên + tổng số khớp (để biết còn "Xem thêm" không).
   */
  getServices(query: ServiceQuery): Promise<Paginated<ServiceSummary>> {
    return simulateRequest(() => {
      const matched = filterAndSortServices(visibleServices().map(toServiceSummary), query)
      return { items: matched.slice(0, query.limit), total: matched.length }
    })
  },

  /**
   * Chi tiết một dịch vụ theo slug, kèm cảm nhận khách và dịch vụ liên quan.
   * Trả về null nếu không có (hoặc đang ẩn) → trang hiện 404.
   */
  getServiceDetail(slug: string): Promise<ServiceDetail | null> {
    return simulateRequest(() => {
      const service = visibleServices().find((s) => s.slug === slug)
      if (!service) return null
      return {
        service: toServiceSummary(service),
        testimonials: testimonials.filter((t) => t.serviceId === service.id),
        related: pickRelatedServices(visibleServices().map(toServiceSummary), service, 4),
      }
    })
  },

  /** Dịch vụ nổi bật cho trang chủ, mới cập nhật trước */
  getFeaturedServices(limit = 8): Promise<ServiceSummary[]> {
    return simulateRequest(() =>
      visibleServices()
        .filter((s) => s.featured)
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
        .slice(0, limit)
        .map(toServiceSummary),
    )
  },

  /**
   * Bảng giá: TÍNH từ chính dữ liệu dịch vụ (không nhập giá lần hai),
   * nên sửa giá một dịch vụ là bảng giá tự đổi theo.
   */
  getPriceList(): Promise<PriceListSection[]> {
    return simulateRequest(() =>
      groupServicesByCategory(visibleServices().map(toServiceSummary), categories),
    )
  },

  /** Album đang hiển thị, mới nhất trước */
  getAlbums(limit?: number): Promise<Album[]> {
    return simulateRequest(() => visibleAlbums().slice(0, limit))
  },

  /** Chi tiết album theo slug; null nếu không có (hoặc đang ẩn) → 404 */
  getAlbumDetail(slug: string): Promise<AlbumDetail | null> {
    return simulateRequest(() => {
      const list = visibleAlbums()
      const album = list.find((a) => a.slug === slug)
      if (!album) return null
      const category = album.categoryId ? categoryById.get(album.categoryId) : undefined
      return {
        album,
        category: category && { id: category.id, slug: category.slug, name: category.name },
        otherAlbums: list.filter((a) => a.id !== album.id).slice(0, 3),
      }
    })
  },

  getTestimonials(): Promise<Testimonial[]> {
    return simulateRequest(() => testimonials)
  },

  /**
   * Gửi yêu cầu tư vấn. Hiện tại: lưu vào localStorage của trình duyệt.
   * Khi có backend: thay bằng fetch('/api/inquiries', { method: 'POST', body: … }).
   */
  submitInquiry(input: InquiryInput): Promise<Inquiry> {
    return simulateRequest(() => {
      // Kiểm tra lại phía "server": dịch vụ/gói phải có thật và đang hiển thị
      const service = input.serviceId
        ? visibleServices().find((s) => s.id === input.serviceId)
        : undefined
      if (input.serviceId && !service) {
        throw new ApiError('Dịch vụ bạn chọn không còn tồn tại. Vui lòng chọn lại.')
      }
      const pkg =
        service?.price.type === 'packages'
          ? service.price.packages.find((p) => p.id === input.packageId)
          : undefined

      const inquiry: Inquiry = {
        ...input,
        serviceId: service?.id,
        serviceTitle: service?.title,
        packageId: pkg?.id,
        packageName: pkg?.name,
        id: crypto.randomUUID(),
        status: 'new',
        createdAt: new Date().toISOString(),
      }
      // Yêu cầu mới nhất lên đầu danh sách
      writeList(STORAGE_KEYS.inquiries, [inquiry, ...readList<Inquiry>(STORAGE_KEYS.inquiries)])
      return inquiry
    })
  },
}
