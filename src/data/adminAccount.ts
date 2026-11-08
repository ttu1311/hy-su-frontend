/**
 * ⚠️ TÀI KHOẢN QUẢN TRỊ DEMO – CHỈ ĐỂ THỬ GIAO DIỆN, KHÔNG AN TOÀN.
 *
 * Mật khẩu nằm ngay trong mã nguồn, nên sẽ bị đóng gói vào file JavaScript gửi cho trình duyệt:
 * ai mở DevTools cũng đọc được. Đừng bao giờ dùng mật khẩu thật ở đây.
 * Khi có backend: xoá file này; việc kiểm tra mật khẩu (đã băm) phải làm trên server.
 */
export const DEMO_ADMIN_ACCOUNT = {
  email: 'admin@dinhnui.example',
  password: 'dinhnui-demo-2026',
  name: 'Chủ cửa hàng Đỉnh Núi',
} as const
