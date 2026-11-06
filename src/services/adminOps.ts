/**
 * Các thao tác quản trị viết thành hàm "thuần": nhận danh sách cũ, trả danh sách MỚI,
 * không đọc/ghi localStorage → dễ test. Lớp api lo phần đọc/ghi.
 *
 * Các hàm ẩn/hiện, xoá, kiểm tra slug dùng CHUNG cho dịch vụ và album (và loại dữ liệu sau này):
 * chỉ cần phần tử có `id` (và `visible` / `slug` tuỳ hàm) – nhờ kiểu "generic" <T extends …>.
 */
import type { Inquiry, InquiryStatus } from '../types'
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

// ---------- Dùng chung cho dịch vụ, album… ----------

function assertExists(items: { id: string }[], id: string, label: string): void {
  if (!items.some((item) => item.id === id)) throw new ApiError(`Không tìm thấy ${label}.`)
}

/** Ẩn/hiện một phần tử; ghi lại thời điểm cập nhật */
export function setVisibility<T extends { id: string; visible: boolean; updatedAt?: string }>(
  items: T[],
  id: string,
  visible: boolean,
  { label = 'mục này', now = new Date() }: { label?: string; now?: Date } = {},
): T[] {
  assertExists(items, id, label)
  return items.map((item) =>
    item.id === id ? { ...item, visible, updatedAt: now.toISOString() } : item,
  )
}

export function removeById<T extends { id: string }>(
  items: T[],
  id: string,
  label = 'mục này',
): T[] {
  assertExists(items, id, label)
  return items.filter((item) => item.id !== id)
}

/** Đường dẫn (slug) không được trùng với phần tử khác (trừ chính nó khi đang sửa) */
export function assertSlugAvailable(
  items: { id: string; slug: string }[],
  slug: string,
  exceptId?: string,
): void {
  if (items.some((item) => item.slug === slug && item.id !== exceptId)) {
    throw new ApiError('Đường dẫn này đã được dùng, hãy chọn đường dẫn khác.', 'SLUG_TAKEN')
  }
}
