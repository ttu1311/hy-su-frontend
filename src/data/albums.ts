import type { Album } from '../types'
import { picsum } from './images'

export const albums: Album[] = [
  {
    id: 'alb-01',
    title: 'Lễ ăn hỏi tông đỏ truyền thống',
    providerId: 'prv-hoa-mai',
    coverImage: picsum('alb-01', 900, 1200),
    imageCount: 24,
    location: 'Hà Nội',
  },
  {
    id: 'alb-02',
    title: 'Hoàng hôn biển Mỹ Khê',
    providerId: 'prv-nang-mai',
    coverImage: picsum('alb-02', 1200, 900),
    imageCount: 36,
    location: 'Đà Nẵng',
  },
  {
    id: 'alb-03',
    title: 'Phố cổ Hội An lên đèn',
    providerId: 'prv-nang-mai',
    coverImage: picsum('alb-03', 1200, 900),
    imageCount: 28,
    location: 'Đà Nẵng',
  },
  {
    id: 'alb-04',
    title: 'Tiệc cưới sân vườn ấm cúng',
    providerId: 'prv-minh-quan',
    coverImage: picsum('alb-04', 900, 1200),
    imageCount: 18,
    location: 'Hải Phòng',
  },
  {
    id: 'alb-05',
    title: 'Cổng hoa pastel ngày vu quy',
    providerId: 'prv-hoa-mai',
    coverImage: picsum('alb-05', 1200, 900),
    imageCount: 15,
    location: 'Bắc Ninh',
  },
  {
    id: 'alb-06',
    title: 'Váy cưới đồi thông Đà Lạt',
    providerId: 'prv-thien-huong',
    coverImage: picsum('alb-06', 1200, 900),
    imageCount: 22,
    location: 'Lâm Đồng',
  },
]
