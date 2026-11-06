/**
 * CỔNG DUY NHẤT để lấy dữ liệu. Component không bao giờ import thẳng từ src/data.
 *
 * Hiện tại: dịch vụ và album đọc qua mockDb (dữ liệu mẫu, hoặc bản quản trị đã sửa trong
 * localStorage); danh mục, cảm nhận đọc thẳng dữ liệu mẫu trong src/data.
 * `api` dành cho trang công khai; `adminApi` (cuối file) dành cho khu quản trị.
 * Khi có backend: chỉ thay phần thân từng hàm bằng fetch('/api/...'),
 * giữ nguyên tên hàm và kiểu trả về → không phải sửa component nào.
 */
import { categories } from '../data/categories'
import { DEMO_ADMIN_ACCOUNT } from '../data/adminAccount'
import { testimonials } from '../data/testimonials'
import type {
  AdminSession,
  Album,
  AlbumDetail,
  AlbumInput,
  CategorySummary,
  DashboardStats,
  Inquiry,
  InquiryInput,
  InquiryStatus,
  Paginated,
  PriceListSection,
  Service,
  ServiceDetail,
  ServiceInput,
  ServiceQuery,
  ServiceSummary,
  Testimonial,
} from '../types'
import {
  assertSlugAvailable,
  changeInquiryStatus,
  countInquiriesByStatus,
  removeById,
  setVisibility,
} from './adminOps'
import { clearSession, createSession, readSession, saveSession, verifyCredentials } from './auth'
import { albumsTable, servicesTable, type Table } from './mockDb'
import { ApiError, simulateRequest } from './mockUtils'
import { filterAndSortServices, groupServicesByCategory, pickRelatedServices } from './serviceQuery'
import {
  measureStorageUsage,
  readList,
  STORAGE_KEYS,
  STORAGE_QUOTA_CHARS,
  writeList,
} from './storage'

// ---------- Hàm trợ giúp nội bộ ----------

const categoryById = new Map(categories.map((c) => [c.id, c]))

/** Khách chỉ thấy dịch vụ đang bật "hiển thị". Đọc lại mỗi lần → thấy ngay thay đổi của quản trị */
function visibleServices(): Service[] {
  return servicesTable.read().filter((s) => s.visible)
}

/** Album mới tạo lên trước */
function sortAlbums(list: Album[]): Album[] {
  return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

function visibleAlbums(): Album[] {
  return sortAlbums(albumsTable.read().filter((a) => a.visible))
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

// ---------- API quản trị ----------

/**
 * Mô phỏng việc SERVER kiểm tra phiên ở mỗi API quản trị.
 * Ở đây vẫn chạy trong trình duyệt nên chỉ mang tính minh hoạ (ai sửa localStorage là qua được);
 * khi có backend, đây chính là chỗ server từ chối request không có phiên hợp lệ (HTTP 401).
 */
function requireAdmin(): AdminSession {
  const session = readSession()
  if (!session) throw new ApiError('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.')
  return session
}

/** Lưu một bảng; bộ nhớ đầy thì đổi sang lời nhắn dành cho quản trị (kèm cách xử lý) */
function saveOrExplain<T>(table: Table<T>, list: T[]): void {
  try {
    table.write(list)
  } catch (error) {
    if (error instanceof ApiError && error.code === 'QUOTA_EXCEEDED') {
      throw new ApiError(
        'Bộ nhớ trình duyệt đã đầy nên chưa lưu được (đa số trình duyệt chỉ cho khoảng 5MB mỗi trang web). Hãy bớt số ảnh, hoặc xoá ảnh/dịch vụ/album cũ không dùng rồi lưu lại.',
        'QUOTA_EXCEEDED',
      )
    }
    throw error
  }
}

/** Id ngắn có tiền tố: 'svc-3d076763', 'alb-91af02c4' */
function newId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`
}

function readInquiries(): Inquiry[] {
  return readList<Inquiry>(STORAGE_KEYS.inquiries)
}

export const adminApi = {
  /** Đăng nhập demo – xem cảnh báo trong src/services/auth.ts */
  login(email: string, password: string): Promise<AdminSession> {
    return simulateRequest(() => {
      if (!verifyCredentials({ email, password }, DEMO_ADMIN_ACCOUNT)) {
        throw new ApiError('Email hoặc mật khẩu không đúng.')
      }
      const session = createSession(DEMO_ADMIN_ACCOUNT)
      saveSession(session)
      return session
    })
  },

  logout(): void {
    clearSession()
  },

  /** Gợi ý tài khoản demo cho trang đăng nhập – chỉ trả về khi chạy `npm run dev` */
  getDemoAccountHint(): { email: string; password: string } | null {
    return import.meta.env.DEV
      ? { email: DEMO_ADMIN_ACCOUNT.email, password: DEMO_ADMIN_ACCOUNT.password }
      : null
  },

  getDashboardStats(): Promise<DashboardStats> {
    return simulateRequest(() => {
      requireAdmin()
      const services = servicesTable.read()
      const albums = albumsTable.read()
      const inquiries = readInquiries()
      const visible = services.filter((s) => s.visible).length
      const visibleAlbumCount = albums.filter((a) => a.visible).length
      return {
        visibleServices: visible,
        hiddenServices: services.length - visible,
        visibleAlbums: visibleAlbumCount,
        hiddenAlbums: albums.length - visibleAlbumCount,
        inquiriesByStatus: countInquiriesByStatus(inquiries),
        totalInquiries: inquiries.length,
        latestNewInquiries: inquiries.filter((i) => i.status === 'new').slice(0, 5),
        demoDataModified: servicesTable.isModified() || albumsTable.isModified(),
      }
    })
  },

  /** Tất cả dịch vụ, KỂ CẢ đang ẩn; xếp theo danh mục rồi tên */
  listServices(): Promise<ServiceSummary[]> {
    return simulateRequest(() => {
      requireAdmin()
      const order = (s: Service) => categoryById.get(s.categoryId)?.order ?? 999
      return servicesTable
        .read()
        .sort((a, b) => order(a) - order(b) || a.title.localeCompare(b.title, 'vi'))
        .map(toServiceSummary)
    })
  },

  setServiceVisibility(id: string, visible: boolean): Promise<void> {
    return simulateRequest(() => {
      requireAdmin()
      servicesTable.write(setVisibility(servicesTable.read(), id, visible, { label: 'dịch vụ' }))
    })
  },

  deleteService(id: string): Promise<void> {
    return simulateRequest(() => {
      requireAdmin()
      servicesTable.write(removeById(servicesTable.read(), id, 'dịch vụ'))
    })
  },

  /** Một dịch vụ (kể cả đang ẩn) để nạp vào form sửa; null nếu không có */
  getService(id: string): Promise<Service | null> {
    return simulateRequest(() => {
      requireAdmin()
      return servicesTable.read().find((s) => s.id === id) ?? null
    })
  },

  /** Thêm dịch vụ mới. Trả về dịch vụ đã lưu (có id, ngày tạo) */
  createService(input: ServiceInput): Promise<Service> {
    return simulateRequest(() => {
      requireAdmin()
      const services = servicesTable.read()
      assertSlugAvailable(services, input.slug)
      const now = new Date().toISOString()
      const service: Service = { ...input, id: newId('svc'), createdAt: now, updatedAt: now }
      saveOrExplain(servicesTable, [service, ...services])
      return service
    })
  },

  /** Sửa dịch vụ: thay toàn bộ nội dung, giữ id và ngày tạo */
  updateService(id: string, input: ServiceInput): Promise<Service> {
    return simulateRequest(() => {
      requireAdmin()
      const services = servicesTable.read()
      const existing = services.find((s) => s.id === id)
      if (!existing) throw new ApiError('Không tìm thấy dịch vụ (có thể đã bị xoá).')
      assertSlugAvailable(services, input.slug, id)
      const updated: Service = { ...existing, ...input, updatedAt: new Date().toISOString() }
      saveOrExplain(
        servicesTable,
        services.map((s) => (s.id === id ? updated : s)),
      )
      return updated
    })
  },

  /** Dung lượng localStorage đã dùng (ước tính) – để quản trị biết còn chỗ lưu ảnh không */
  getStorageUsage(): { usedChars: number; quotaChars: number } {
    return { usedChars: measureStorageUsage(), quotaChars: STORAGE_QUOTA_CHARS }
  },

  // ----- Album -----

  /** Tất cả album, KỂ CẢ đang ẩn; mới tạo lên trước */
  listAlbums(): Promise<Album[]> {
    return simulateRequest(() => {
      requireAdmin()
      return sortAlbums(albumsTable.read())
    })
  },

  getAlbum(id: string): Promise<Album | null> {
    return simulateRequest(() => {
      requireAdmin()
      return albumsTable.read().find((a) => a.id === id) ?? null
    })
  },

  createAlbum(input: AlbumInput): Promise<Album> {
    return simulateRequest(() => {
      requireAdmin()
      const albums = albumsTable.read()
      assertSlugAvailable(albums, input.slug)
      const now = new Date().toISOString()
      const album: Album = {
        ...input,
        coverImage: input.images[0]?.url ?? '', // ảnh bìa = ảnh đầu tiên
        id: newId('alb'),
        createdAt: now,
        updatedAt: now,
      }
      saveOrExplain(albumsTable, [album, ...albums])
      return album
    })
  },

  updateAlbum(id: string, input: AlbumInput): Promise<Album> {
    return simulateRequest(() => {
      requireAdmin()
      const albums = albumsTable.read()
      const existing = albums.find((a) => a.id === id)
      if (!existing) throw new ApiError('Không tìm thấy album (có thể đã bị xoá).')
      assertSlugAvailable(albums, input.slug, id)
      const updated: Album = {
        ...existing,
        ...input,
        coverImage: input.images[0]?.url ?? existing.coverImage,
        updatedAt: new Date().toISOString(),
      }
      saveOrExplain(
        albumsTable,
        albums.map((a) => (a.id === id ? updated : a)),
      )
      return updated
    })
  },

  setAlbumVisibility(id: string, visible: boolean): Promise<void> {
    return simulateRequest(() => {
      requireAdmin()
      albumsTable.write(setVisibility(albumsTable.read(), id, visible, { label: 'album' }))
    })
  },

  deleteAlbum(id: string): Promise<void> {
    return simulateRequest(() => {
      requireAdmin()
      albumsTable.write(removeById(albumsTable.read(), id, 'album'))
    })
  },

  /** Xoá mọi thay đổi dịch vụ + album của quản trị, quay về dữ liệu mẫu trong src/data */
  resetDemoData(): Promise<void> {
    return simulateRequest(() => {
      requireAdmin()
      servicesTable.reset()
      albumsTable.reset()
    })
  },

  /** Yêu cầu tư vấn, mới gửi lên đầu; `status` để lọc */
  listInquiries(status?: InquiryStatus): Promise<Inquiry[]> {
    return simulateRequest(() => {
      requireAdmin()
      return readInquiries()
        .filter((i) => !status || i.status === status)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    })
  },

  getInquiry(id: string): Promise<Inquiry | null> {
    return simulateRequest(() => {
      requireAdmin()
      return readInquiries().find((i) => i.id === id) ?? null
    })
  },

  updateInquiryStatus(id: string, status: InquiryStatus): Promise<Inquiry> {
    return simulateRequest(() => {
      requireAdmin()
      const next = changeInquiryStatus(readInquiries(), id, status)
      writeList(STORAGE_KEYS.inquiries, next)
      const updated = next.find((i) => i.id === id)
      if (!updated) throw new ApiError('Không tìm thấy yêu cầu tư vấn.')
      return updated
    })
  },
}
