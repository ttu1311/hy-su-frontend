import { HandCoins, Headset, Images, ShieldCheck, type LucideIcon } from 'lucide-react'

export interface WhyUsItem {
  icon: LucideIcon
  title: string
  description: string
}

export const WHY_US: WhyUsItem[] = [
  {
    icon: HandCoins,
    title: 'Giá minh bạch',
    description: 'Giá ghi rõ theo gói và đơn vị tính, dễ so sánh giữa nhiều nhà cung cấp.',
  },
  {
    icon: ShieldCheck,
    title: 'Nhà cung cấp xác minh',
    description: 'Hồ sơ được kiểm tra thông tin liên hệ và địa chỉ trước khi gắn huy hiệu.',
  },
  {
    icon: Images,
    title: 'Ảnh thật, đánh giá thật',
    description: 'Xem album thực tế và nhận xét từ các cặp đôi đã dùng dịch vụ.',
  },
  {
    icon: Headset,
    title: 'Tư vấn miễn phí',
    description: 'Gửi yêu cầu một lần, nhà cung cấp phù hợp sẽ liên hệ lại với bạn.',
  },
]
