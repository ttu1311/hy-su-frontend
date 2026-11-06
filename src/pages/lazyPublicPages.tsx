import { lazy } from 'react'

/*
 * Trang công khai nào tải "lười"? Chỉ những trang kéo theo nhiều thư viện mà trang khác không cần.
 *  - /tu-van: form dùng react-hook-form + zod (~120KB chưa nén, ~35KB nén) → tách riêng.
 *    Khách vào trang chủ / dịch vụ không phải tải phần này.
 *  - Các trang còn lại chỉ 2–6KB mỗi trang: tách ra thì lợi không đáng kể mà lại thêm
 *    một lượt tải file khi vào trang (trang chi tiết dịch vụ hay được mở thẳng từ Google/Zalo),
 *    nên vẫn nằm trong file JS chính.
 */
export const InquiryPage = /* @__PURE__ */ lazy(() =>
  import('./InquiryPage').then((m) => ({ default: m.InquiryPage })),
)
