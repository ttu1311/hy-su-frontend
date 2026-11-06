/**
 * Các thao tác quản trị viết thành hàm "thuần": nhận danh sách cũ, trả danh sách MỚI,
 * không đọc/ghi localStorage → dễ test. Lớp api lo phần đọc/ghi.
 */
import type { Inquiry, InquiryStatus, Service } from '../types'
import { ApiError } from './mockUtils'

export const INQUIRY_STATUSES: InquiryStatus[] = ['new', 'contacted', 'closed']

export function isInquiryStatus(value: unknown): value is InquiryStatus {
  return INQUIRY_STATUSES.includes(value as InquiryStatus)
}

/** Đổi trạng thái một yêu cầu tư vấn; ghi lại thời điểm cập nhật */
export function changeInquiryStatus(
  inquiries: Inquiry[],
  id: string,
  status: InquiryStatus,
  now: Date = new Date(),
): Inquiry[] {
  if (!isInquiryStatus(status)) throw new ApiError('Trạng thái không hợp lệ.')
  if (!inquiries.some((i) => i.id === id)) throw new ApiError('Không tìm thấy yêu cầu tư vấn.')
  return inquiries.map((inquiry) =>
    inquiry.id === id ? { ...inquiry, status, updatedAt: now.toISOString() } : inquiry,
  )
}

/** Đếm số yêu cầu theo từng trạng thái: { new: 2, contacted: 1, closed: 0 } */
export function countInquiriesByStatus(inquiries: Inquiry[]): Record<InquiryStatus, number> {
  const counts: Record<InquiryStatus, number> = { new: 0, contacted: 0, closed: 0 }
  for (const inquiry of inquiries) counts[inquiry.status] += 1
  return counts
}

/** Ẩn/hiện một dịch vụ */
export function setServiceVisibility(
  services: Service[],
  id: string,
  visible: boolean,
  now: Date = new Date(),
): Service[] {
  if (!services.some((s) => s.id === id)) throw new ApiError('Không tìm thấy dịch vụ.')
  return services.map((service) =>
    service.id === id ? { ...service, visible, updatedAt: now.toISOString() } : service,
  )
}

/** Đường dẫn (slug) không được trùng với dịch vụ khác (trừ chính nó khi đang sửa) */
export function assertSlugAvailable(services: Service[], slug: string, exceptId?: string): void {
  if (services.some((s) => s.slug === slug && s.id !== exceptId)) {
    throw new ApiError('Đường dẫn này đã dùng cho dịch vụ khác.', 'SLUG_TAKEN')
  }
}

export function removeService(services: Service[], id: string): Service[] {
  if (!services.some((s) => s.id === id)) throw new ApiError('Không tìm thấy dịch vụ.')
  return services.filter((service) => service.id !== id)
}
