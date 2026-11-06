import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../../hooks/useAuth'

export const LOGIN_PATH = '/quan-tri/dang-nhap'

/** Trang đăng nhập đọc state này để biết đăng nhập xong thì quay lại đâu */
export interface LoginRedirectState {
  from?: string
}

/**
 * "Người gác cổng" cho khu quản trị (bản đơn giản của RequireRole trong kế hoạch ban đầu –
 * giờ chỉ còn MỘT vai trò là chủ doanh nghiệp, nên chỉ cần kiểm tra đã đăng nhập hay chưa).
 *
 * Chưa đăng nhập → chuyển sang trang đăng nhập, nhớ trang đang định vào trong `state.from`.
 * ⚠️ Đây chỉ là che giao diện ở trình duyệt, KHÔNG phải bảo mật – xem giải thích trong README.
 */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { session } = useAuth()
  const location = useLocation()

  if (!session) {
    const state: LoginRedirectState = { from: location.pathname + location.search }
    // replace: không để trang bị chặn nằm trong lịch sử (bấm Back không quay lại vòng lặp)
    return <Navigate to={LOGIN_PATH} replace state={state} />
  }
  return children
}
