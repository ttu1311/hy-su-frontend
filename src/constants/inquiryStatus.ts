import type { InquiryStatus } from '../types'

export interface InquiryStatusOption {
  value: InquiryStatus
  /** Tham số trên URL: /quan-tri/yeu-cau?trang-thai=moi */
  param: string
  label: string
  /** Class màu cho nhãn trạng thái */
  badgeClass: string
}

export const INQUIRY_STATUS_OPTIONS: InquiryStatusOption[] = [
  { value: 'new', param: 'moi', label: 'Mới', badgeClass: 'bg-primary text-white' },
  {
    value: 'contacted',
    param: 'da-lien-he',
    label: 'Đã liên hệ',
    badgeClass: 'bg-gold/20 text-ink',
  },
  { value: 'closed', param: 'da-dong', label: 'Đã đóng', badgeClass: 'bg-line text-muted' },
]

export function getInquiryStatusOption(status: InquiryStatus): InquiryStatusOption {
  return INQUIRY_STATUS_OPTIONS.find((o) => o.value === status) ?? INQUIRY_STATUS_OPTIONS[0]!
}
