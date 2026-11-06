// Kiểu dữ liệu dùng chung cho toàn bộ ứng dụng.
// Khi có backend, các kiểu này chính là "hợp đồng" giữa frontend và API.

// ---------- Giá ----------

/** Đơn vị tính giá. Nhãn tiếng Việt nằm ở constants/priceUnits.ts */
export type PriceUnit =
  'event' | 'gate' | 'hour' | 'session' | 'table' | 'set' | 'tray_set' | 'day' | 'trip' | 'person'

export interface PricePackage {
  id: string
  name: string
  amount: number
  unit: PriceUnit
  features: string[]
  /** Gói được làm nổi bật ("Phổ biến nhất") */
  highlighted?: boolean
}

/**
 * "Discriminated union": trường `type` cho TypeScript biết đang là kiểu giá nào.
 * Khi `switch (price.type)`, quên xử lý một kiểu là TypeScript báo lỗi ngay.
 */
export type PriceOption =
  | { type: 'fixed'; amount: number; unit: PriceUnit }
  | { type: 'from'; amount: number; unit: PriceUnit }
  | { type: 'range'; min: number; max: number; unit: PriceUnit }
  | { type: 'packages'; packages: PricePackage[] }
  | { type: 'contact'; note?: string }

// ---------- Danh mục, khu vực ----------

export interface ImageAsset {
  url: string
  alt: string
}

/** Tên icon cho danh mục – component CategoryIcon đổi tên này thành icon thật */
export type CategoryIconName =
  'flower' | 'sparkles' | 'gift' | 'car' | 'camera' | 'mic' | 'dress' | 'palette'

export interface Category {
  id: string
  slug: string
  name: string
  description: string
  icon: CategoryIconName
  image: string
  order: number
  featured: boolean
}

/** Tỉnh/thành (34 tỉnh/thành sau sáp nhập 2025; mock chỉ có một phần) */
export interface Region {
  code: string
  name: string
}

// ---------- Nhà cung cấp, dịch vụ ----------

export interface Provider {
  id: string
  slug: string
  name: string
  /** Không có logo thì hiện chữ cái đầu tên */
  logo?: string
  coverImage: string
  description: string
  phone: string
  zalo: string
  messenger?: string
  address: string
  regionCodes: string[]
  categoryIds: string[]
  yearsOfExperience: number
  verified: boolean
  joinedAt: string
  ownerUserId: string
}

export type ServiceStatus = 'draft' | 'pending' | 'approved' | 'rejected'

export interface Service {
  id: string
  slug: string
  title: string
  categoryId: string
  providerId: string
  shortDescription: string
  description: string
  images: ImageAsset[]
  price: PriceOption
  regionCodes: string[]
  tags: string[]
  featured: boolean
  status: ServiceStatus
  rejectReason?: string
  createdAt: string
  updatedAt: string
}

export interface Review {
  id: string
  serviceId: string
  providerId: string
  authorName: string
  rating: 1 | 2 | 3 | 4 | 5
  comment: string
  eventDate?: string
  createdAt: string
}

// ---------- Nội dung trang chủ ----------

export interface Album {
  id: string
  title: string
  providerId: string
  coverImage: string
  imageCount: number
  location: string
}

export interface Testimonial {
  id: string
  coupleName: string
  regionCode: string
  weddingDate: string
  content: string
  rating: 1 | 2 | 3 | 4 | 5
}

// ---------- Tư vấn, tài khoản (dùng từ Phase 4–5) ----------

export interface Inquiry {
  id: string
  providerId?: string
  serviceId?: string
  customerName: string
  phone: string
  weddingDate: string
  regionCode?: string
  note: string
  status: 'new' | 'contacted' | 'closed'
  createdAt: string
}

export interface User {
  id: string
  email: string
  name: string
  phone: string
  role: 'customer' | 'provider' | 'admin'
  providerId?: string
}

// ---------- Dữ liệu đã "ghép" mà lớp api trả về ----------

/** Điểm đánh giá được TÍNH từ danh sách Review, không lưu cứng */
export interface RatingSummary {
  average: number
  count: number
}

/** Một dịch vụ kèm sẵn thông tin để hiện lên thẻ (ServiceCard) */
export interface ServiceSummary extends Service {
  provider: Pick<Provider, 'id' | 'slug' | 'name' | 'verified'>
  category: Pick<Category, 'id' | 'slug' | 'name'>
  regions: Region[]
  rating: RatingSummary
}

/** Một nhà cung cấp kèm số liệu tổng hợp (ProviderCard) */
export interface ProviderSummary extends Provider {
  categories: Pick<Category, 'id' | 'slug' | 'name'>[]
  regions: Region[]
  serviceCount: number
  rating: RatingSummary
}

/** Album kèm tên nhà cung cấp */
export interface AlbumSummary extends Album {
  provider: Pick<Provider, 'slug' | 'name'>
}

export interface TestimonialWithRegion extends Testimonial {
  regionName: string
}
