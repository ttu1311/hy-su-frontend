import { CalendarCheck, HandCoins, HeartHandshake, Headset, type LucideIcon } from 'lucide-react'

export interface WhyUsItem {
  icon: LucideIcon
  title: string
  description: string
}

export const WHY_US: WhyUsItem[] = [
  {
    icon: HeartHandshake,
    title: 'Trọn gói một đầu mối',
    description:
      'Từ cổng hoa, gia tiên, tráp lễ đến rạp, xe và ê-kíp chụp ảnh – chỉ cần làm việc với một người.',
  },
  {
    icon: HandCoins,
    title: 'Giá minh bạch',
    description:
      'Mọi dịch vụ đều ghi rõ giá theo gói và đơn vị tính, báo giá chi tiết trước khi ký.',
  },
  {
    icon: CalendarCheck,
    title: 'Đúng giờ, đúng phong tục',
    description:
      'Đội ngũ làm việc cùng nhau nhiều năm, thi công sớm và am hiểu nghi lễ từng vùng miền.',
  },
  {
    icon: Headset,
    title: 'Tư vấn, khảo sát miễn phí',
    description: 'Đến tận nơi khảo sát không gian và lên phương án phù hợp ngân sách của bạn.',
  },
]
