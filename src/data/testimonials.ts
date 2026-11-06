import type { Testimonial } from '../types'

// Cảm nhận khách hàng DEMO. `serviceId` (không bắt buộc) để hiện ở trang chi tiết dịch vụ đó.
export const testimonials: Testimonial[] = [
  {
    id: 'tm-01',
    coupleName: 'Thu Trang & Đức Anh',
    location: 'Cầu Giấy, Hà Nội',
    weddingDate: '2026-10-11',
    content:
      'Nhà mình chỉ phải gọi một đầu mối mà lo được từ cổng hoa, bàn thờ gia tiên đến tráp và xe hoa. Ngày ăn hỏi mọi thứ đúng giờ, các cụ hai bên đều khen.',
    rating: 5,
    serviceId: 'svc-004',
  },
  {
    id: 'tm-02',
    coupleName: 'Khánh Linh & Tuấn Kiệt',
    location: 'Long Biên, Hà Nội',
    weddingDate: '2026-09-27',
    content:
      'Tiệc sân vườn đẹp hơn cả bản vẽ. Ê-kíp dựng từ chiều hôm trước, sáng hôm sau chỉ việc thay đồ và đón khách.',
    rating: 5,
    serviceId: 'svc-007',
  },
  {
    id: 'tm-03',
    coupleName: 'Hồng Nhung & Văn Hùng',
    location: 'Văn Giang, Hưng Yên',
    weddingDate: '2026-09-14',
    content:
      'Rạp cưới chắc chắn, hôm đó mưa to mà khách vẫn ngồi khô ráo. Bàn ghế, âm thanh đều đồng bộ, không phải thuê lẻ từng nơi.',
    rating: 5,
    serviceId: 'svc-013',
  },
  {
    id: 'tm-04',
    coupleName: 'Thảo Vy & Quốc Bảo',
    location: 'Hoàn Kiếm, Hà Nội',
    weddingDate: '2026-08-30',
    content:
      'Bảng giá ghi rõ theo gói nên tụi mình dễ cân đối ngân sách. Ảnh phóng sự giao sớm hơn hẹn, màu ảnh rất ấm.',
    rating: 5,
    serviceId: 'svc-019',
  },
  {
    id: 'tm-05',
    coupleName: 'Phương Thảo & Minh Đức',
    location: 'Ngô Quyền, Hải Phòng',
    weddingDate: '2026-08-16',
    content:
      'Đội bê tráp cao đều, tập dượt kỹ nên phần trao lễ rất trang trọng. Chỉ tiếc là hơi đông xe nên đến muộn 10 phút.',
    rating: 4,
    serviceId: 'svc-012',
  },
  {
    id: 'tm-06',
    coupleName: 'Ngọc Hà & Thành Long',
    location: 'Từ Sơn, Bắc Ninh',
    weddingDate: '2026-10-04',
    content:
      'Cổng hoa tươi tông pastel giữ đẹp từ sáng đến tối. Bạn tư vấn nhiệt tình, gợi ý cả cách phối màu với váy cưới.',
    rating: 5,
    serviceId: 'svc-001',
  },
]
