import type { Album, ImageAsset } from '../types'
import { picsum } from './images'

function photos(id: string, title: string, count: number): ImageAsset[] {
  return Array.from({ length: count }, (_, i) => ({
    url: picsum(`${id}-${i + 1}`, 1200, 900),
    alt: `${title} – ảnh ${i + 1}`,
  }))
}

// Album DEMO – ảnh picsum là ảnh ngẫu nhiên, thay bằng ảnh thật các lễ cưới bạn đã làm.
export const albums: Album[] = [
  {
    id: 'alb-01',
    slug: 'le-an-hoi-tong-do-truyen-thong',
    title: 'Lễ ăn hỏi tông đỏ truyền thống',
    categoryId: 'cat-altar',
    coverImage: picsum('alb-01', 1200, 900),
    images: photos('alb-01', 'Lễ ăn hỏi tông đỏ truyền thống', 12),
    location: 'Cầu Giấy, Hà Nội',
    eventDate: '2026-10-11',
    visible: true,
    createdAt: '2026-10-13T08:00:00Z',
  },
  {
    id: 'alb-02',
    slug: 'cong-hoa-pastel-ngay-vu-quy',
    title: 'Cổng hoa pastel ngày vu quy',
    categoryId: 'cat-flower-gate',
    coverImage: picsum('alb-02', 1200, 900),
    images: photos('alb-02', 'Cổng hoa pastel ngày vu quy', 8),
    location: 'Từ Sơn, Bắc Ninh',
    eventDate: '2026-10-04',
    visible: true,
    createdAt: '2026-10-06T08:00:00Z',
  },
  {
    id: 'alb-03',
    slug: 'tiec-cuoi-san-vuon-am-cung',
    title: 'Tiệc cưới sân vườn ấm cúng',
    categoryId: 'cat-decoration',
    coverImage: picsum('alb-03', 1200, 900),
    images: photos('alb-03', 'Tiệc cưới sân vườn ấm cúng', 15),
    location: 'Long Biên, Hà Nội',
    eventDate: '2026-09-27',
    visible: true,
    createdAt: '2026-09-30T08:00:00Z',
  },
  {
    id: 'alb-04',
    slug: 'rap-cuoi-trang-xanh-tai-gia',
    title: 'Rạp cưới trắng – xanh tại gia',
    categoryId: 'cat-tent',
    coverImage: picsum('alb-04', 1200, 900),
    images: photos('alb-04', 'Rạp cưới trắng – xanh tại gia', 10),
    location: 'Văn Giang, Hưng Yên',
    eventDate: '2026-09-14',
    visible: true,
    createdAt: '2026-09-16T08:00:00Z',
  },
  {
    id: 'alb-05',
    slug: 'phong-su-cuoi-pho-co',
    title: 'Phóng sự cưới phố cổ',
    categoryId: 'cat-photo',
    coverImage: picsum('alb-05', 1200, 900),
    images: photos('alb-05', 'Phóng sự cưới phố cổ', 20),
    location: 'Hoàn Kiếm, Hà Nội',
    eventDate: '2026-08-30',
    visible: true,
    createdAt: '2026-09-05T08:00:00Z',
  },
  {
    id: 'alb-06',
    slug: 'trap-le-7-trap-hong-pastel',
    title: 'Tráp lễ 7 tráp hồng pastel',
    categoryId: 'cat-tray',
    coverImage: picsum('alb-06', 1200, 900),
    images: photos('alb-06', 'Tráp lễ 7 tráp hồng pastel', 9),
    location: 'Ngô Quyền, Hải Phòng',
    eventDate: '2026-08-16',
    visible: true,
    createdAt: '2026-08-18T08:00:00Z',
  },
]
