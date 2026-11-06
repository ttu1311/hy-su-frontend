// Kiểu dữ liệu dùng chung cho toàn bộ ứng dụng.
// Khi có backend, các kiểu này chính là "hợp đồng" giữa frontend và API.

// ---------- Giá ----------

/** Đơn vị tính giá. Nhãn tiếng Việt nằm ở constants/priceUnits.ts */
export type PriceUnit =
  | 'event'
  | 'ceremony'
  | 'gate'
  | 'hour'
  | 'session'
  | 'table'
  | 'set'
  | 'tray_set'
  | 'day'
  | 'trip'
  | 'person'
  | 'sqm'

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

// ---------- Danh mục, dịch vụ ----------

export interface ImageAsset {
  url: string
  alt: string
}

/** Tên icon cho danh mục – component CategoryIcon đổi tên này thành icon thật */
export type CategoryIconName =
  'flower' | 'altar' | 'sparkles' | 'gift' | 'tent' | 'car' | 'camera' | 'palette' | 'mic' | 'music'

export interface Category {
  id: string
  slug: string
  name: string
  description: string
  icon: CategoryIconName
  image: string
  order: number
}

export interface Service {
  id: string
  slug: string
  title: string
  categoryId: string
  shortDescription: string
  description: string
  /** Ảnh đầu tiên là ảnh bìa */
  images: ImageAsset[]
  price: PriceOption
  tags: string[]
  /** Hiện ở mục "Dịch vụ được yêu thích" trên trang chủ */
  featured: boolean
  /** false = ẩn khỏi trang công khai (chỉ quản trị thấy) */
  visible: boolean
  createdAt: string
  updatedAt: string
}

/** Dữ liệu gửi cho api khi thêm/sửa dịch vụ (id, ngày tạo/sửa do api tự thêm) */
export type ServiceInput = Omit<Service, 'id' | 'createdAt' | 'updatedAt'>

// ---------- Album, cảm nhận ----------

export interface Album {
  id: string
  slug: string
  title: string
  /** Danh mục dịch vụ liên quan (để gợi ý "Xem dịch vụ …") */
  categoryId?: string
  /** Ảnh bìa – luôn là ảnh đầu tiên trong `images` (api tự đặt khi lưu) */
  coverImage: string
  images: ImageAsset[]
  /** "Cầu Giấy, Hà Nội" */
  location?: string
  /** Thời gian diễn ra: 'YYYY-MM' (dữ liệu mẫu cũ có thể là 'YYYY-MM-DD') */
  eventDate?: string
  description?: string
  visible: boolean
  createdAt: string
  updatedAt?: string
}

/** Dữ liệu gửi cho api khi thêm/sửa album (id, ngày tạo/sửa, ảnh bìa do api tự đặt) */
export type AlbumInput = Omit<Album, 'id' | 'createdAt' | 'updatedAt' | 'coverImage'>

/** Cảm nhận của khách – do chủ doanh nghiệp chọn lọc; có thể gắn với một dịch vụ */
export interface Testimonial {
  id: string
  coupleName: string
  location: string
  weddingDate: string
  content: string
  rating: 1 | 2 | 3 | 4 | 5
  serviceId?: string
}

// ---------- Yêu cầu tư vấn ----------

/** Dữ liệu khách gửi lên từ form tư vấn */
export interface InquiryInput {
  customerName: string
  /** Đã chuẩn hoá, VD: 0912345678 */
  phone: string
  email?: string
  /** 'YYYY-MM-DD'; không có = chưa chốt ngày */
  weddingDate?: string
  serviceId?: string
  packageId?: string
  note: string
  /** Khách đã tick "đồng ý cho phép liên hệ lại" */
  consent: true
}

/** Một yêu cầu tư vấn đã lưu (thêm mã, thời gian, trạng thái xử lý) */
export interface Inquiry extends InquiryInput {
  id: string
  /** Lưu kèm tên dịch vụ/gói lúc gửi – dịch vụ có đổi tên sau này vẫn đọc được */
  serviceTitle?: string
  packageName?: string
  status: InquiryStatus
  createdAt: string
  /** Lần cuối quản trị đổi trạng thái */
  updatedAt?: string
}

/** Trạng thái xử lý yêu cầu: mới → đã liên hệ → đã đóng */
export type InquiryStatus = 'new' | 'contacted' | 'closed'

// ---------- Thông tin doanh nghiệp ----------

export interface WorkingHours {
  days: string
  hours: string
}

export interface Business {
  name: string
  tagline: string
  description: string
  /** Đường dẫn ảnh logo; để trống thì dùng biểu tượng vẽ sẵn */
  logo?: string
  hotline: string
  hotlineHref: string
  zaloUrl: string
  messengerUrl?: string
  email: string
  address: string
  mapUrl: string
  workingHours: WorkingHours[]
  foundedYear: number
  /** Các đoạn giới thiệu – đoạn đầu hiện ở trang chủ */
  intro: string[]
  stats: { value: string; label: string }[]
  /** Khu vực phục vụ chung cho cả doanh nghiệp */
  serviceAreas: string[]
  /** Ảnh trang trí của giao diện (đầu trang chủ, mục giới thiệu) */
  images: { hero: string; heroMobile: string; about: string; story: string }
  social: { facebook?: string; tiktok?: string; youtube?: string }
}

// ---------- Dữ liệu đã "ghép" mà lớp api trả về ----------

export interface CategorySummary extends Category {
  /** Số dịch vụ đang hiển thị trong danh mục */
  serviceCount: number
}

/** Một dịch vụ kèm sẵn thông tin để hiện lên thẻ (ServiceCard) */
export interface ServiceSummary extends Service {
  category: Pick<Category, 'id' | 'slug' | 'name'>
}

// ---------- Tìm kiếm, lọc, sắp xếp dịch vụ ----------

/** Khoảng giá để lọc – so với mức giá thấp nhất của dịch vụ */
export type PriceRange = 'under-2m' | '2m-5m' | '5m-10m' | 'over-10m' | 'contact'

export type ServiceSort = 'featured' | 'newest' | 'price-asc' | 'price-desc'

/** Điều kiện gửi cho lớp api khi lấy danh sách dịch vụ */
export interface ServiceQuery {
  q?: string
  categorySlug?: string
  priceRange?: PriceRange
  sort: ServiceSort
  /** Số dịch vụ tối đa trả về ("Xem thêm" = tăng limit) */
  limit: number
}

/** Một trang kết quả: `items` là phần đã lấy, `total` là tổng số khớp điều kiện */
export interface Paginated<T> {
  items: T[]
  total: number
}

/** Dữ liệu cho trang chi tiết dịch vụ – lấy trong MỘT lần gọi api */
export interface ServiceDetail {
  service: ServiceSummary
  /** Cảm nhận khách gắn với dịch vụ này (có thể rỗng) */
  testimonials: Testimonial[]
  /** Dịch vụ khác trong cùng danh mục */
  related: ServiceSummary[]
}

/** Một nhóm trong trang Bảng giá: một danh mục và các dịch vụ của nó */
export interface PriceListSection {
  category: Category
  services: ServiceSummary[]
}

/** Dữ liệu cho trang chi tiết album */
export interface AlbumDetail {
  album: Album
  category?: Pick<Category, 'id' | 'slug' | 'name'>
  /** Vài album khác để xem tiếp */
  otherAlbums: Album[]
}

// ---------- Quản trị ----------

/** Phiên đăng nhập quản trị (GIẢ LẬP – lưu ở localStorage, không an toàn) */
export interface AdminSession {
  email: string
  name: string
  loggedInAt: string
  expiresAt: string
}

export interface DashboardStats {
  visibleServices: number
  hiddenServices: number
  inquiriesByStatus: Record<InquiryStatus, number>
  totalInquiries: number
  /** Vài yêu cầu "mới" gần nhất */
  latestNewInquiries: Inquiry[]
  visibleAlbums: number
  hiddenAlbums: number
  /** true = dịch vụ hoặc album đã bị quản trị sửa (khác dữ liệu mẫu) */
  demoDataModified: boolean
}
